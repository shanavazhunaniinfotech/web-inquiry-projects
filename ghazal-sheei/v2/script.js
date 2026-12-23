(() => {
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const usd=n=>(n<0?'-':'')+'$'+Math.abs(Math.round(n)).toLocaleString('en-US');
const store={get(){try{return JSON.parse(localStorage.getItem('gs-list'))||[]}catch{return[]}},set(v){try{localStorage.setItem('gs-list',JSON.stringify(v))}catch{}}};

/* sample homes: replace with Ghazal's real listings */
const HOMES=[
 {id:'h1',n:'White house with a pool',a:'Brentwood',p:3895000,d:'4 beds, 4 baths, 3,250 sq ft',t:'house',alt:'White two-storey house with a balcony beside a swimming pool'},
 {id:'h2',n:'Cottage under the palms',a:'Hollywood',p:1745000,d:'3 beds, 2 baths, 1,680 sq ft',t:'house',alt:'Pale cottage with a covered porch and palm trees behind'},
 {id:'h3',n:'Bright loft',a:'West Hollywood',p:1195000,d:'2 beds, 2 baths, 1,240 sq ft',t:'condo',alt:'Sunny loft living room with tall windows, leather sofa and plants'},
 {id:'h4',n:'Glass house by the old tree',a:'Silver Lake',p:2650000,d:'3 beds, 3 baths, 2,310 sq ft',t:'house',alt:'Modern two-storey house at dusk built around a large tree'},
 {id:'h5',n:'Courtyard modern',a:'Beverly Hills',p:4950000,d:'5 beds, 5 baths, 4,020 sq ft',t:'house',alt:'White modern house with glass walls and a pool'}];
const STEPS={buy:[['Day 1','We talk','Fifteen minutes about your plans, your budget and your worries.'],['Week 1','You get a real budget','I introduce lenders to compare, so you know the number before you fall for a house.'],['Next','We go and look','Short lists only. I tell you what I would check, and what I would skip.'],['Then','Offer to keys','I write the offer, follow every deadline and stay with you through escrow.']],
sell:[['Day 1','We talk','Fifteen minutes about your home, your timing and what comes next for you.'],['Week 1','You get a price range','I visit, look at nearby sales and show you what you would keep at each price.'],['Next','We get it ready','Only the fixes that matter, then photos, a clear listing and a launch date.'],['Then','Offers to closing','I compare every offer side by side and handle the steps until you are paid.']]};
const NOTES=[
 ['#tour','Walk in through the front door','The page opens at a house, and scrolling takes the visitor through the door, across the living room and out to the city. People remember it, and it says "homes" without a word. The search bar is there from the first second, so a visitor in a hurry never has to scroll.'],
 ['#about','Your promises, next to your face','People choose an agent they trust. Your portrait and three plain promises come before any listing.'],
 ['#route','Step into each neighborhood','One full-screen photo sets the mood, and tapping a stop slides it open like glass doors to the next place. Every stop has one clear button, already filled in with that area. The text describes homes, never who lives there, which keeps the wording in line with fair housing rules.'],
 ['#homes','One home at a time','The home in front gets all the attention, and the next one slides in by itself. The shortlist turns three saved homes into one tour request.'],
 ['#sell','A pool that shows what you keep','Sellers want one number. The water rises and falls as they move the price, so the result is felt before it is read. It includes the LA mansion tax, and the button offers the exact figure.'],
 ['#how','One line from the call to the keys','Not knowing what comes next stops people from calling. Here a single line travels past every step and turns into a key at the end, right above the button. Buyers and sellers each get their own version.'],
 ['#reviews','One happy client at a time','The coral color wakes people up right before they decide. Each quote comes with a photo of the home, because a story with a place in it is easier to believe.'],
 ['#questions','Real questions, direct answers','These are written the way people type them into Google or ChatGPT. The answer comes first, and the code behind it helps search and AI tools read it.'],
 ['#talk','Four easy ways to start','The page ends in the pool, calm and simple. One tap says what they need, and the form then asks only what fits that choice.']];

/* dialogs */
let lastFocus;
const open=id=>{const d=$('#'+id);$$('dialog[open]').forEach(o=>o!==d&&o.close());if(!d.open){lastFocus=document.activeElement;d.showModal();document.documentElement.style.overflow='hidden';window.lenis&&lenis.stop()}};
$$('dialog').forEach(d=>{d.addEventListener('close',()=>{if(!$('dialog[open]')){document.documentElement.style.overflow='';window.lenis&&lenis.start();}});d.addEventListener('click',e=>{if(e.target===d)d.close();if(e.target.closest('[data-close]'))d.close()})});
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o)open(o.dataset.open);const b=e.target.closest('[data-book]');if(b)book(b.dataset.book,{area:b.dataset.area,home:b.dataset.home,from:b.dataset.from})});

/* booking */
const wiz=$('[data-wiz]'),f=wiz.elements;let step=0,extra='';
const T1={buy:'Where are you looking?',sell:'Tell me about your home',both:'Selling here, buying where?',question:'What would you like to ask?'};
const goal=()=>f.goal.value;
function show(n){step=n;$$('[data-step]',wiz).forEach((s,i)=>s.hidden=i!==n);
 $('[data-dots]').innerHTML=[0,1,2].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('');
 $('[data-back]').style.visibility=n>0&&n<3?'':'hidden';$('[data-next]').textContent=['Continue','Continue','Book my free call','Done'][n];
 if(n===1){$('[data-t1]').textContent=T1[goal()];$$('[data-for]').forEach(x=>x.hidden=!x.dataset.for.split(' ').includes(goal()));const a=$('[data-attached]');a.hidden=!extra;a.textContent=extra}
 if(n===3)$('[data-done]').focus()}
function book(g,o={}){extra='';
 if(o.area)f.area.value=o.area; if(o.budget!==undefined)f.budget.value=o.budget; if(o.address)f.address.value=o.address; if(o.when!==undefined)f.when.value=o.when;
 if(o.home){const h=HOMES.find(x=>x.id===o.home);f.area.value=h.a;extra='Tour request: '+h.n+', '+h.a}
 if(o.from==='list'){const s=saved();extra=(s.length?'Your shortlist: '+s.map(h=>h.n).join(', ')+'. ':'')+($$('[data-adds] input:checked').map(i=>i.value).join(', ')?'Also: '+$$('[data-adds] input:checked').map(i=>i.value).join(', ')+'.':'')}
 if(o.from==='calc')extra='Your estimate: sale at '+usd(calc.price)+', about '+usd(calc.net)+' to you.';
 $$('[name=goal]',wiz).forEach(r=>r.checked=r.value===g);$('[data-err]').textContent='';open('book');show(g?(o.skip?2:1):0)}
$$('[name=goal]',wiz).forEach(r=>r.addEventListener('click',e=>{if(e.detail)setTimeout(()=>show(1),220)}));
$('[data-back]').onclick=()=>show(step-1);
function next(){if(step===0){if(!goal())return;show(1)}else if(step===1)show(2);else if(step===2){
  const n=f.name.value.trim(),c=f.contact.value.trim(),ok=/^\S+@\S+\.\S+$/.test(c)||c.replace(/\D/g,'').length>=10,er=$('[data-err]');
  if(!n){er.textContent='Please add your name.';return f.name.focus()} if(!ok){er.textContent='Please add a phone number with area code, or an email.';return f.contact.focus()}
  er.textContent='';$('[data-done]').textContent='Thank you, '+n.split(' ')[0]+'.';$('[data-sum]').textContent=`Ghazal will contact you at ${c} on ${f.day.value}, in the ${f.time.value}.`;show(3)}
 else $('#book').close()}
$('[data-next]').onclick=next;wiz.addEventListener('input',()=>$('[data-err]').textContent='');wiz.addEventListener('submit',e=>{e.preventDefault();next()});
wiz.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();next()}});
{let d=new Date(),h='',n=0;while(n<5){d.setDate(d.getDate()+1);if(d.getDay()===0||(d.getMonth()===11&&d.getDate()===25)||(d.getMonth()===0&&d.getDate()===1))continue;const v=d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'}),s=d.toLocaleDateString('en-US',{weekday:'short',day:'numeric',month:'short'});h+=`<label><input type="radio" name="day" value="${v}" ${n?'':'checked'}><span>${s}</span></label>`;n++}$('[data-days]').innerHTML=h}

/* hero search */
const ask=$('[data-ask]'),ae=ask.elements,LAB={buy:'Start my home search',sell:'Get my home value',both:'Plan my move'};
$$('[name=goal]',ask).forEach(r=>r.onchange=()=>{const g=ae.goal.value;$$('[data-g]',ask).forEach(x=>x.hidden=x.dataset.g!==g);$('[data-go-label]').textContent=LAB[g]});
ask.addEventListener('submit',e=>{e.preventDefault();const g=ae.goal.value,small=innerWidth<=700;
 book(g,g==='buy'?{area:ae.area.value,budget:ae.budget.value,skip:!small}:g==='sell'?{address:ae.address.value,when:ae.when.value,skip:!!ae.address.value}:{address:ae.address2.value,area:ae.area2.value,skip:!!ae.address2.value})});
/* sky + clock */
$$('[data-set]').forEach(b=>b.onclick=()=>{$$('[data-set]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-sky]').forEach(i=>i.classList.toggle('on',i.dataset.sky===b.dataset.set))});
const clock=()=>$('[data-clock]').textContent="It's "+new Date().toLocaleTimeString('en-US',{timeZone:'America/Los_Angeles',hour:'numeric',minute:'2-digit'})+' in Los Angeles. See it your way.';clock();setInterval(clock,20000);
/* walk through the house: each opening is x,y,w,h as a share of its photo */
const tour=$('.tour'),scene=$('.scene'),lay=$$('[data-lay]'),uis=$$('[data-ui]');
const SH=[{r:1.5,o:[.305,.472,.163,.168],f:[.44,.57],m:[.385,.5]},{r:1.4706,o:[.172,.318,.158,.245],f:[.5,.5],m:[.3,.5]},{r:1.6,f:[.5,.5],m:[.3,.5]}];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sm=t=>t*t*(3-2*t),seg=(p,a,b)=>cl((p-a)/(b-a));
let W,H,G,lastP=-1;
function measure(){W=scene.clientWidth;H=scene.clientHeight;const small=W<=700;
 G=SH.map((s,i)=>{const w=Math.max(W,H*s.r),h=w/s.r,[fx,fy]=small?s.m:s.f,x=cl(W/2-fx*w,W-w,0),y=cl(H/2-fy*h,H-h,0);
  $$('img',lay[i]).forEach(m=>Object.assign(m.style,{width:w+'px',height:h+'px',left:(small&&m.dataset.sky==='day'?cl(W/2-.72*w,W-w,0):x)+'px',top:y+'px'}));
  if(!s.o)return{};const[ox,oy,ow,oh]=s.o,rw=ow*w,rh=oh*h;return{cx:x+ox*w+rw/2,cy:y+oy*h+rh/2,rw,rh,max:Math.max(W/rw,H/rh)*1.03}});lastP=-1;draw()}
function zoom(i,t){ /* moves layer i toward its opening and opens layer i+1 inside it */
 const g=G[i],nx=lay[i+1],s=Math.exp(Math.log(g.max)*t),e=sm(cl(t*1.15)),X=g.cx+(W/2-g.cx)*e,Y=g.cy+(H/2-g.cy)*e;
 lay[i].style.setProperty('--z',`translate(${X-g.cx}px,${Y-g.cy}px) scale(${s})`);lay[i].style.setProperty('--o',`${g.cx}px ${g.cy}px`);
 lay[i].style.visibility=t>=1?'hidden':'';
 if(t<=0){nx.style.visibility='hidden';return} nx.style.visibility='';
 const hw=g.rw*s/2,hh=g.rh*s/2,fit=cl(Math.max(g.rw*s/W,g.rh*s/H)),k=fit+(1-fit)*.3;
 nx.style.clipPath=t>=1?'none':`inset(${Y-hh}px ${W-X-hw}px ${H-Y-hh}px ${X-hw}px)`;nx.style.opacity=seg(t,0,.16);
 if(t<1||i===1){nx.style.setProperty('--z',`translate(${X-W/2}px,${Y-H/2}px) scale(${k})`);nx.style.setProperty('--o','50% 50%')}}
const show_=(u,v,y)=>{u.style.opacity=v;u.style.transform=`translateY(${y}px)`;u.inert=v<.5;u.style.visibility=v<=0?'hidden':'visible'};
function draw(){const r=tour.getBoundingClientRect(),p=cl(-r.top/(r.height-H));if(p===lastP)return;lastP=p;
 zoom(0,seg(p,.03,.38));if(p>=.38)zoom(1,seg(p,.56,.88));else lay[2].style.visibility='hidden';
 const a=seg(p,.02,.12);show_(uis[0],1-a,-60*a);const b=seg(p,.34,.42),c=seg(p,.55,.62);show_(uis[1],b*(1-c),50*(1-b)-50*c);const d=seg(p,.84,.92);show_(uis[2],d,50*(1-d));
 document.body.classList.toggle('touring',p>.02&&p<1)}
if(calm){tour.classList.add('still')}else{measure();addEventListener('resize',measure);addEventListener('scroll',draw,{passive:true})}
$('[data-walk]').onclick=()=>{const y=tour.offsetTop+(tour.offsetHeight-innerHeight)*.47;window.lenis?lenis.scrollTo(y,{duration:3.2}):scrollTo({top:y,behavior:calm?'auto':'smooth'})};

/* homes + shortlist */
let ids=store.get().filter(i=>HOMES.some(h=>h.id===i));const saved=()=>HOMES.filter(h=>ids.includes(h.id));let filt='all';
function grid(){const L=HOMES.filter(h=>filt==='all'||h.t===filt||(filt==='u2'&&h.p<2e6));
 $('[data-grid]').innerHTML=L.map(h=>`<article class="home"><div class="ph"><img src="../img/${h.id.replace(/h([2-5])/,'w$1')}.webp" alt="${h.alt}" draggable="false"></div><div class="hi"><div><h3>${h.n}</h3><p>${h.a}. ${h.d}</p></div><p class="pr">${usd(h.p)}</p><div class="ha"><button class="save" type="button" data-save="${h.id}" aria-pressed="${ids.includes(h.id)}" aria-label="Save ${h.n}">${ids.includes(h.id)?'Saved':'Save'}</button><button class="btn" type="button" data-book="buy" data-home="${h.id}" aria-label="Ask to see ${h.n}">Ask to see it</button></div></div></article>`).join('');document.dispatchEvent(new Event('homes'));
 $('[data-none]').hidden=L.length>0;window.ScrollTrigger&&ScrollTrigger.refresh()}
function list(){const s=saved(),n=s.length;$('[data-count]').textContent=n;$('.saved').classList.toggle('has',n>0);
 $('[data-goal]').textContent=n===0?'Save three homes and see them all in one afternoon.':n<3?`Save ${3-n} more and see them all in one afternoon.`:'That is enough for one good afternoon of tours.';
 $('[data-goalbar]').style.width=Math.min(100,n/3*100)+'%';
 const rest=HOMES.filter(h=>!ids.includes(h.id)).slice(0,2);
 $('[data-saved]').innerHTML=s.map(h=>row(h,'Remove')).join('')+(n<3?`<div class="adds"><h3>${n?'You may also like':'Good ones to start with'}</h3>${rest.map(h=>row(h,'Save')).join('')}</div>`:'');
 $('[data-total]').textContent=n?`${n} home${n>1?'s':''}, from ${usd(Math.min(...s.map(h=>h.p)))} to ${usd(Math.max(...s.map(h=>h.p)))}`:'No homes saved yet';
 $$('[data-save]').forEach(b=>{if(b.closest('.home')){const on=ids.includes(b.dataset.save);b.setAttribute('aria-pressed',on);b.textContent=on?'Saved':'Save'}});store.set(ids)}
const row=(h,l)=>`<div class="it"><img src="../img/${h.id}.webp" alt=""><div><h3>${h.n}</h3><p>${h.a}, ${usd(h.p)}</p></div><button class="link" type="button" data-save="${h.id}" aria-label="${l} ${h.n}">${l}</button></div>`;
$('[data-adds]').innerHTML=[['Loan introduction','Compare lenders before you tour'],['Street notes','Parking, noise and light at each address'],['Value of my current home','See what you could spend after selling']].map(a=>`<label><input type="checkbox" value="${a[0]}"><span>${a[0]}<small>${a[1]}</small></span></label>`).join('');
document.addEventListener('click',e=>{const b=e.target.closest('[data-save]');if(!b)return;const i=b.dataset.save,add=!ids.includes(i),inSide=b.closest('#list');ids=add?[...ids,i]:ids.filter(x=>x!==i);list();if(inSide)$('#list .x').focus();else if(add&&ids.length===1)open('list')});
$$('[data-f]').forEach(b=>b.onclick=()=>{filt=b.dataset.f;$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));grid()});
grid();list();

/* seller calculator */
const cf=$('[data-calc]').elements;let calc={};
const ula=p=>p>10.9e6?.055:p>5.4e6?.04:0;
function sums(p,loan,fee,la){const x={loan,fee:p*fee/100,tax:p*.0011+(la?p*.0045+p*ula(p):0),other:p*.01};return{...x,net:p-x.loan-x.fee-x.tax-x.other}}
function run(){const p=+cf.price.value,loan=+cf.loan.value,fee=+cf.fee.value,la=cf.city.value==='la',s=sums(p,loan,fee,la);calc={price:p,net:s.net};
 $('[data-o=price]').textContent=usd(p);$('[data-o=loan]').textContent=usd(loan);$('[data-o=fee]').textContent=fee+'%';
 ['price','loan','fee'].forEach(k=>{const e=cf[k];e.style.setProperty('--v',(e.value-e.min)/(e.max-e.min)*100+'%')});
 $('[data-net]').textContent=usd(s.net);
 window.poolShare=Math.max(0,s.net/p);
 $('[data-lines]').innerHTML=[['loan','Mortgage payoff'],['fee','Agent fees'],['tax',la&&ula(p)?'Transfer tax with Measure ULA':'Transfer tax'],['other','Escrow and title']].map(([k,l])=>`<li><i data-k="${k}"></i>${l}<b>${usd(s[k])}</b></li>`).join('');
 const u=$('[data-ula]');let m='';
 if(s.net<0)m='At this price the sale would not cover the mortgage and costs. Let\'s talk before you list.';
 else if(la&&ula(p)){const cut=p>10.9e6?10.9e6:5.4e6,alt=sums(cut,loan,fee,true).net;m=`Measure ULA adds ${usd(p*ula(p))} here.`+(alt>s.net?` Selling at ${usd(cut)} would leave you with ${usd(alt-s.net)} more, so the asking price really matters.`:'')}
 else if(!la&&p>5.4e6)m=`No Measure ULA here. The same sale inside the City of Los Angeles would cost ${usd(p*ula(p))} more.`;
 u.hidden=!m;u.textContent=m}
$('[data-calc]').addEventListener('input',run);$('[data-calc]').addEventListener('submit',e=>e.preventDefault());run();

/* steps + notes */
const SIMG={buy:['c-talk','c-kitchen','c-look','c-keys'],sell:['c-talk','c-price','c-ready','c-keys']};
const steps=w=>{$('[data-steps]').innerHTML=STEPS[w].map((s,i)=>`<li><figure><img src="../img/${SIMG[w][i]}.webp" alt=""></figure><div class="ct"><span>${s[0]}</span><h3>${s[1]}</h3><p>${s[2]}</p></div></li>`).join('');$('[data-start]').dataset.book=w;$$('[data-way]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.way===w));document.dispatchEvent(new Event('steps'))};
$$('[data-way]').forEach(b=>b.onclick=()=>steps(b.dataset.way));steps('buy');
$('[data-notes]').innerHTML=NOTES.map(n=>`<li><button type="button" data-to="${n[0]}"><strong>${n[1]}</strong><span>${n[2]}</span></button></li>`).join('');
$('[data-notes]').onclick=e=>{const b=e.target.closest('[data-to]');if(!b)return;$('#notes').close();requestAnimationFrame(()=>$(b.dataset.to).scrollIntoView())};
if(new URLSearchParams(location.search).get('notes')==='1')open('notes');

/* gentle auto play: runs only while the section is on screen, stops for buttons, keyboard, dialogs and the Pause button */
function auto(k,ms,next,tick){const sec=$('#'+k),b=$(`[data-pp=${k}]`),o={t:0,off:calm,see:false,reset(){o.t=0;tick&&tick(0)}};
 const lab=()=>{b.textContent=o.off?'Play':'Pause';b.setAttribute('aria-label',(o.off?'Play':'Pause')+' automatic slides')};b.removeAttribute('aria-pressed');b.onclick=()=>{o.off=!o.off;lab()};lab();
 let last=0,run=false;const busy=()=>o.off||document.hidden||o.hold||$('dialog[open]')||$(':focus-visible',sec)||$('button:hover:not(.pp),select:hover',sec);
 const f=t=>{if(!o.see){run=false;return}const d=Math.min(60,t-last);last=t;if(!busy()){o.t+=d;if(o.t>=ms){o.t=0;next()}tick&&tick(o.t/ms)}requestAnimationFrame(f)};
 new IntersectionObserver(x=>{o.see=x[0].isIntersecting;if(o.see&&!run){run=true;last=performance.now();requestAnimationFrame(f)}},{threshold:.45}).observe(sec);return o}
/* neighborhoods: the photo slides open like glass doors, the sun drives along the boulevard */
{const sec=$('#route'),box=$('[data-shots]'),im=$$('img',box),st=$$('[data-stops] li'),bt=$$('[data-area-i]'),dr=$('[data-drive]'),sun=$('[data-sun]'),pa=$('path',dr);let cur=0,sx=0,raf=0,au;
 const tab=[],len=pa.getTotalLength();for(let i=0;i<=240;i++)tab.push(pa.getPointAtLength(len*i/240));
 const yAt=x=>{let k=tab.findIndex(p=>p.x>=x);if(k<1)k=1;const a=tab[k-1],b=tab[k];return a.y+(b.y-a.y)*(x-a.x)/(b.x-a.x||1)},X=i=>parseFloat(bt[i].style.left)*10;
 const put=x=>{sx=x;sun.style.left=x/10+'%';sun.style.top=yAt(x)/1.2+'%';dr.style.setProperty('--lit',x/10+'%')};put(X(0));
 const doors=old=>{$$('.leaf',box).forEach(l=>l.remove());[0,1].forEach(s=>{const l=document.createElement('div');l.className='leaf';l.style.clipPath=s?'inset(0 0 0 50%)':'inset(0 50% 0 0)';l.append(old.cloneNode());l.firstChild.className='on';box.append(l);
  l.animate([{transform:'none'},{transform:`translateX(${s?51:-51}%)`}],{duration:1150,easing:'cubic-bezier(.76,0,.18,1)',fill:'forwards'}).onfinish=()=>l.remove()})};
 const go=n=>{n=(n+st.length)%st.length;if(n===cur)return;au&&au.reset();const old=im[cur];cur=n;im.forEach((x,k)=>x.classList.toggle('on',k===n));st.forEach((x,k)=>{x.classList.toggle('on',k===n);x.inert=k!==n});bt.forEach((x,k)=>x.setAttribute('aria-pressed',k===n));
  if(calm)return put(X(n));doors(old);im[n].animate([{transform:'scale(1.28)'},{transform:'none'}],{duration:1700,easing:'cubic-bezier(.2,.7,.1,1)'});
  cancelAnimationFrame(raf);const a=sx,b=X(n),t0=performance.now(),f=t=>{const q=sm(cl((t-t0)/1150));put(a+(b-a)*q);if(q<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
 bt.forEach((b,i)=>b.onclick=()=>go(i));$$('[data-stop]').forEach(a=>a.addEventListener('click',()=>go(+a.dataset.stop)));$$('[data-go]').forEach(b=>b.onclick=()=>go(cur+ +b.dataset.go));
 au=auto('route',6000,()=>go(cur+1));
 let x0=null;sec.addEventListener('pointerdown',e=>{x0=e.target.closest('button')?null:e.clientX});sec.addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>50)go(cur+(d<0?1:-1))});
 if(!calm)sec.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=sec.getBoundingClientRect();box.style.transform=`translate(${(.5-(e.clientX-r.left)/r.width)*22}px,${(.5-(e.clientY-r.top)/r.height)*16}px)`})}
/* homes in depth: an endless loop of cards */
const ringEl=$('[data-grid]');let cards=[],pos=0,to=0,live=false,grab=null,moved=0,aH;
const mod=(v,n)=>((v%n)+n)%n,loop=()=>cards.length>2;
const place=()=>{const n=cards.length,w=n?cards[0].offsetWidth:0,small=innerWidth<=700;cards.forEach((c,i)=>{const d=loop()?mod(i-pos+n/2,n)-n/2:i-pos,a=Math.min(Math.abs(d),3),s=Math.sign(d);
  c.style.transform=`translateX(calc(-50% + ${s*(Math.min(a,1)*w*(small?.9:.84)+Math.max(0,a-1)*w*.42)}px)) translateZ(${-a*(small?90:260)}px) rotateY(${-s*Math.min(a,1)*(small?14:38)}deg)`;c.style.opacity=cl((n/2-a)*3+(loop()?0:9));c.style.zIndex=10-Math.round(a*2);c.style.setProperty('--dim',Math.min(a,1.6)*.42)})};
const go=()=>{if(calm){pos=to;return place()}if(live)return;live=true;const f=()=>{pos+=(to-pos)*(grab?.25:.085);if(Math.abs(to-pos)<.001&&!grab){pos=to;live=false;return place()}place();requestAnimationFrame(f)};f()};
const mark=()=>{const n=cards.length;to=Math.round(to);if(!loop())to=cl(to,0,Math.max(0,n-1));const k=mod(to,n||1);cards.forEach((c,i)=>{c.classList.toggle('act',i===k);$('.hi',c).inert=i!==k});$('[data-slide="-1"]').disabled=!loop()&&to<=0;$('[data-slide="1"]').disabled=!loop()&&to>=n-1;aH&&aH.reset();go()};
const deal=()=>{cards=$$('.home',ringEl);to=Math.min(1,cards.length-1);pos=to;mark();place()};document.addEventListener('homes',deal);addEventListener('resize',place);
$$('[data-slide]').forEach(b=>b.onclick=()=>{to+=+b.dataset.slide;mark()});
ringEl.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;grab={x:e.clientX,p:to};moved=0;aH.hold=true});
addEventListener('pointermove',e=>{if(!grab)return;moved=e.clientX-grab.x;to=grab.p-moved/(cards[0].offsetWidth*.7);if(!loop())to=cl(to,-.3,cards.length-.7);go()});
const drop=()=>{if(!grab)return;const g=grab;grab=null;aH.hold=false;to=Math.abs(moved)>45?g.p-Math.sign(moved)*Math.max(1,Math.round(Math.abs(moved)/(cards[0].offsetWidth*.7))):g.p;mark()};addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
ringEl.addEventListener('click',e=>{const c=e.target.closest('.home');if(c&&Math.abs(moved)<6&&!c.classList.contains('act')){const n=cards.length,d=cards.indexOf(c)-mod(to,n);to+=loop()?mod(d+n/2,n)-n/2:d;to=Math.round(to);mark()}});deal();
aH=auto('homes',3800,()=>{if(cards.length<2)return;if(loop())to+=1;else to=to>=cards.length-1?0:to+1;mark()});
/* reviews: the front photo slides to the back of the deck while the words arrive */
const qs=$$('.qs blockquote'),dk=$$('[data-deck] figure'),bars=$$('[data-bars] i');let qi=0;
qs.forEach(q=>{const p=$('p',q),s=p.textContent;p.setAttribute('aria-label',s);p.innerHTML=s.split(' ').map((w,i)=>`<span aria-hidden="true" style="--n:${i}">${w}</span>`).join(' ')});
const POSE=['translate(0,0) rotate(-3deg)','translate(13%,-4%) rotate(5deg) scale(.95)','translate(25%,-7%) rotate(12deg) scale(.9)'];
const stack=()=>dk.forEach((f,i)=>{const d=mod(i-qi,3);f.style.transform=POSE[d];f.style.zIndex=3-d});stack();
const turn=s=>{const old=dk[qi];qi=mod(qi+s,qs.length);qs.forEach((q,i)=>q.classList.toggle('on',i===qi));stack();
 if(!calm){const lead=s>0?old:dk[qi];lead.animate(s>0?[{transform:POSE[0],zIndex:5},{transform:'translate(-62%,6%) rotate(-19deg)',zIndex:5,offset:.45},{transform:'translate(-50%,2%) rotate(-10deg) scale(.93)',zIndex:0,offset:.46},{transform:POSE[2],zIndex:0}]:[{transform:'translate(-62%,6%) rotate(-19deg)',zIndex:5},{transform:POSE[0],zIndex:5}],{duration:s>0?1100:700,easing:'cubic-bezier(.4,0,.15,1)'})}aR&&aR.reset()};
let aR;aR=auto('reviews',6500,()=>turn(1),p=>bars.forEach((b,i)=>b.style.setProperty('--p',i<qi?1:i===qi?(calm?1:p):0)));aR.reset();
$$('[data-q]').forEach(b=>b.onclick=()=>turn(+b.dataset.q));$('[data-deck]').onclick=()=>turn(1);
/* steps: one line is drawn from the first call to the keys while the road moves sideways */
{const sec=$('#how'),pin=$('.pin',sec),road=$('[data-road]'),tr=$('[data-track]'),ln=$('[data-line]'),tip=$('[data-tip]'),N=700,D=ln.getAttribute('d'),lp=x=>`C${x+440} 175 ${x+505} 170 ${x+500} 130C${x+495} 92 ${x+435} 92 ${x+440} 130C${x+445} 172 ${x+505} 150 ${x+540} 100`;
 /* phones get their own shorter road: photo above, words below, one step per screen */
 const PH='M-80 60C100 40 300 150 400 170'+[0,500,1000].map(x=>lp(x)+`C${x+640} 30 ${x+780} 150 ${x+900} 170`).join('')+'C1960 182 1960 130 2000 130A55 55 0 1 1 2110 130A55 55 0 1 1 2000 130A55 55 0 1 1 2110 130L2285 130L2285 180L2285 130L2238 130L2238 168';
 let phone=null,len=0,tb=[],W=4330,gap=960,u=1,max=0,want=0,cur=0,run=false;
 const lay=()=>{const f=innerWidth<=700;if(f===phone)return;phone=f;W=f?2320:4330;gap=f?500:960;ln.setAttribute('d',f?PH:D);ln.ownerSVGElement.setAttribute('viewBox',`0 0 ${W} 560`);len=ln.getTotalLength();ln.style.strokeDasharray=len+' '+len;tb=[];cur=0;let mx=-1e9;for(let i=0;i<=N;i++){const q=ln.getPointAtLength(len*i/N);mx=Math.max(mx,q.x);tb.push({m:mx})}};
 const C=[[230,244,246],[201,233,241],[255,226,212],[255,212,193]];
 const paint=()=>{ln.style.strokeDashoffset=len-cur;const q=ln.getPointAtLength(cur);tip.style.left=q.x*u+'px';tip.style.top=q.y*u+'px'};
 const chase=()=>{cur+=(want-cur)*.09;if(Math.abs(want-cur)<.6){cur=want;run=false;return paint()}paint();requestAnimationFrame(chase)};
 const move=()=>{const r=sec.getBoundingClientRect();if(r.top>innerHeight||r.bottom<0)return;const p=cl((48-r.top)/max);tr.style.transform=`translate3d(${-p*max}px,0,0)`;$$('figure img',tr).forEach((m,i)=>m.style.transform=`translateX(${cl((i*gap*u+200*u-p*max)/innerWidth,-.4,1.4)*-9+4}%)`);
  const X=(p*max+innerWidth*(.5+.45*p))/u,k=p>.985?N:tb.findIndex(q=>q.m>=X);want=len*(k<0?N:k)/N;if(!run){run=true;requestAnimationFrame(chase)}
  const c=p*3,a=Math.min(2,Math.floor(c));sec.style.backgroundColor=`rgb(${C[a].map((v,j)=>Math.round(v+(C[a+1][j]-v)*(c-a)))})`};
 const size=()=>{lay();u=phone?innerWidth/430:Math.min(road.clientHeight/560,innerWidth/640);sec.style.setProperty('--u',u+'px');if(calm){ln.style.strokeDashoffset=0;cur=len;return paint()}max=W*u-innerWidth;sec.style.height=pin.offsetHeight+max+parseFloat(getComputedStyle(sec).paddingBottom)+'px';move();paint()};
 if(calm)sec.classList.add('flat');new ResizeObserver(size).observe(road);size();if(!calm)addEventListener('scroll',move,{passive:true});document.addEventListener('steps',()=>{calm||move()});
 $('[data-start]').addEventListener('focus',()=>{if(calm)return;const y=sec.offsetTop+max-46;if(scrollY<y-60)window.lenis?lenis.scrollTo(y,{immediate:true}):scrollTo(0,y)})}
/* pool water: one shader, used behind the seller number and at the end */
const FS=`precision highp float;uniform vec2 R;uniform float T,L,S;uniform vec4 P[6];
float ca(vec2 u){vec2 p=mod(u*6.2832,6.2832)-250.,i=p;float c=1.;for(int n=0;n<4;n++){float t=T*.55*(1.-3.5/float(n+1));i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x));c+=1./length(vec2(p.x/(sin(i.x+t)/.005),p.y/(cos(i.y+t)/.005)));}c=1.17-pow(c/4.,1.4);return pow(abs(c),8.);}
float ln(vec2 u,float w){vec2 g=abs(fract(u)-.5);return smoothstep(.5-w,.5,max(g.x,g.y));}
void main(){vec2 f=gl_FragCoord.xy/S,q=f/620.;vec2 d=vec2(0.);
for(int k=0;k<6;k++){float a=T-P[k].z;if(P[k].w>0.&&a<2.6){vec2 v=f-P[k].xy;float r=length(v),w=r-a*230.;d+=v/(r+1.)*sin(w*.09)*exp(-w*w*.0011)*exp(-a*1.5)*.02;}}
float y=f.y/(R.y/S),wv=L+(sin(f.x*.011+T*1.1)*.0065+sin(f.x*.023-T*1.7)*.0035)*step(L,.99);
vec3 col;if(y>wv){vec3 t=mix(vec3(.80,.92,.94),vec3(.93,.98,.985),y);col=mix(t,vec3(1.),ln(f/62.,.035)*.9);col=mix(col,vec3(.10,.55,.70),smoothstep(.004,.0,y-wv)*.6);}
else{vec2 u=q+d+vec2(sin(q.y*9.+T*.8),cos(q.x*8.+T*.7))*.006;float dp=L>.99?.45:clamp((wv-y)*1.5,0.,1.);
vec3 b=mix(vec3(.10,.68,.80),vec3(.01,.30,.46),dp);b=mix(b,b*1.22+.03,ln(u*8.,.03)*.55);float c=ca(u*.95)+ca(u*.55+.3)*.45;b+=vec3(.75,.95,.95)*min(c,1.)*mix(.55,.25,dp);b+=length(d)*vec3(5.,7.,7.)*.9;
b=mix(vec3(.85,1.,1.),b,smoothstep(0.,.007,L>.99?1.:wv-y));col=b;}
gl_FragColor=vec4(col,1.);}`;
$$('[data-pool]').forEach(cv=>{const full=cv.dataset.pool==='full',gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});if(!gl)return cv.remove();
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return cv.remove();gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);
 const u=n=>gl.getUniformLocation(pr,n),uR=u('R'),uT=u('T'),uL=u('L'),uS=u('S'),uP=u('P'),pts=new Float32Array(24);let k=0,lx=0,ly=0,lv=full?1:.32,on=false,q=Math.min(devicePixelRatio||1,1.25)*.8,slow=0,last=0;
 const size=()=>{cv.width=Math.max(1,cv.clientWidth*q);cv.height=Math.max(1,cv.clientHeight*q);gl.viewport(0,0,cv.width,cv.height)};size();new ResizeObserver(()=>{size();calm&&paint(4e3)}).observe(cv);
 const t0=performance.now();const now=()=>(performance.now()-t0)/1000+4;
 cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=r.height-(e.clientY-r.top);if(Math.hypot(x-lx,y-ly)<70)return;lx=x;ly=y;pts.set([x,y,now(),1],k*4);k=(k+1)%6});
 function paint(ms){const tg=full?1:.37+.36*(window.poolShare||0);lv+=(tg-lv)*(calm?1:.06);gl.uniform2f(uR,cv.width,cv.height);gl.uniform1f(uT,now());gl.uniform1f(uL,lv);gl.uniform1f(uS,q);gl.uniform4fv(uP,pts);gl.drawArrays(gl.TRIANGLES,0,3)}
 const loop=ms=>{if(!on)return;if(last&&ms-last>34&&++slow>40&&q>.4){q*=.75;slow=0;size()}last=ms;paint(ms);requestAnimationFrame(loop)};
 if(calm){paint(0);$('[data-calc]').addEventListener('input',()=>paint(0))}else new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;last=0;requestAnimationFrame(loop)}else if(!v)on=false},{rootMargin:'80px'}).observe(cv);cv.classList.add('ok')});
/* pool ring drifts away from the pointer */
{const fl=$('[data-float]'),par=fl.parentElement;let x=0,y=0,vx=0,vy=0,r=0,on=false;const f=t=>{if(!on)return;vx+=-x*.0004+Math.sin(t*.0004)*.012;vy+=-y*.0004+Math.cos(t*.0005)*.012;vx*=.975;vy*=.975;x+=vx;y+=vy;r+=.05+vx*.12;fl.style.transform=`translate(${x}px,${y}px) rotate(${r}deg)`;requestAnimationFrame(f)};
 if(!calm){par.addEventListener('pointermove',e=>{const b=fl.getBoundingClientRect(),dx=b.left+b.width/2-e.clientX,dy=b.top+b.height/2-e.clientY,d=Math.hypot(dx,dy);if(d<b.width*.9){vx+=dx/d*1.1;vy+=dy/d*1.1}});new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;requestAnimationFrame(f)}else if(!v)on=false}).observe(par)}}
{const c=()=>$('[data-clock2]').textContent=new Date().toLocaleTimeString('en-US',{timeZone:'America/Los_Angeles',hour:'numeric',minute:'2-digit'})+' in Los Angeles';c();setInterval(c,20000)}
/* phone bar + motion */
const mob=$('.mob'),onS=()=>{mob.classList.toggle('off',scrollY<innerHeight*.6);$('.head').classList.toggle('away',$('.foot').getBoundingClientRect().top<150)};addEventListener('scroll',onS,{passive:true});onS();
if(!calm&&window.Lenis){window.lenis=new Lenis({lerp:.11,anchors:true,prevent:n=>!!n.closest('dialog')});const rf=t=>{lenis.raf(t);requestAnimationFrame(rf)};requestAnimationFrame(rf)}
if(!calm&&window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);
 gsap.from('.u0 .ln>span',{yPercent:110,duration:1.2,ease:'power4.out',stagger:.1,delay:.15});gsap.from('.u0-t>p,.ask,.u0-f',{opacity:0,y:26,duration:1,delay:.55,stagger:.1,ease:'power3.out'});gsap.from('.head',{yPercent:-180,duration:1,ease:'power3.out',delay:.3,clearProps:'all'});
 $$('[data-rise]').forEach(e=>gsap.from(e,{y:46,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 88%'}}));
 [['.about figure','.about figure img']].forEach(([t,i])=>gsap.fromTo(i,{yPercent:-10},{yPercent:0,ease:'none',scrollTrigger:{trigger:t,start:'top bottom',end:'bottom top',scrub:true}}));
 gsap.fromTo('.shots',{clipPath:'inset(16% 24% round 36px)'},{clipPath:'inset(0% 0% round 0px)',ease:'none',scrollTrigger:{trigger:'.route',start:'top 85%',end:'top 15%',scrub:true}});
 gsap.fromTo('.sky-f img',{yPercent:-16},{yPercent:0,ease:'none',scrollTrigger:{trigger:'.foot',start:'top bottom',end:'bottom bottom',scrub:true}});gsap.from('.f-name span',{yPercent:115,duration:1.1,ease:'power4.out',stagger:.045,scrollTrigger:{trigger:'.f-name',start:'top 97%'}});
 gsap.from('.deck',{x:-120,rotate:-10,opacity:0,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:'.words',start:'top 65%'}})}
})();
