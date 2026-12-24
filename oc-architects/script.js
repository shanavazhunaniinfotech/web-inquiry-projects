const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const DATA=JSON.parse($('#data').textContent),root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:820px)');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
const clock=h=>{const m=Math.round(h*60/5)*5;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h12v17l-6-4.6-6 4.6z"/></svg>';
const CLOSE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';

/* ---- The day: scroll stage and sun drive the model and the sky ---- */
const day=$('.day'),stage=$('.stage'),h1=$('h1'),intro=$('.intro'),sunBox=$('.sun'),sun=$('#sun'),steps=$$('.steps li'),ticks=$('.ticks'),tick=$$('.ticks i');
const SKY=[[6,[246,190,150]],[7.3,[244,208,176]],[8.6,[160,207,233]],[15.5,[150,201,231]],[18.2,[248,196,120]],[19.4,[238,150,96]],[20.2,[62,74,104]],[21.5,[16,24,30]]];
const sky=h=>{let i=0;while(i<SKY.length-2&&h>SKY[i+1][0])i++;const[a,A]=SKY[i],[b,B]=SKY[i+1],t=clamp((h-a)/(b-a));return A.map((v,k)=>Math.round(mix(v,B[k],t)))};
let scene=null,S=0,sNow=0,hour=calm?9:6.4,user=9,touched=false,px=0,py=0,pxT=0,pyT=0,introT=calm?1:0,lastKey='',seen=true,prev=performance.now();
/* hours for each scroll stage; stage 0 is whatever the visitor sets */
const HOURS=[null,12.2,13.4,14.6,15.4,21.3];
sun.oninput=()=>{user=+sun.value;touched=true;const t=clock(user);sun.setAttribute('aria-valuetext',t);$('.sun output').textContent=t};
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){pxT=e.clientX/innerWidth*2-1;pyT=e.clientY/innerHeight*2-1}},{passive:true});
new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(day);
let slow=0;
function dayFrame(dt,raw){
  if(!seen)return;
  const span=day.offsetHeight-innerHeight,p=clamp(-day.getBoundingClientRect().top/span);
  S=clamp((p-.03)/.9)*5;                       // a short hold at both ends
  if(calm)S=Math.round(S);
  const k=1-Math.exp(-dt*7);sNow+=(S-sNow)*(calm?1:k);if(Math.abs(S-sNow)<.0005)sNow=S;
  const i=Math.min(4,Math.floor(sNow)),f=sNow-i,A=i?HOURS[i]:user,B=HOURS[i+1],target=mix(A,B,f*f*(3-2*f));
  hour+=(target-hour)*(calm?1:1-Math.exp(-dt*(touched||sNow>.02?9:2.2)));if(Math.abs(hour-target)<.002)hour=target;
  px+=(pxT-px)*k;py+=(pyT-py)*k;if(scene&&introT<1)introT=Math.min(1,introT+raw/2.6);
  if(Math.abs(px-pxT)<.0005)px=pxT;if(Math.abs(py-pyT)<.0005)py=pyT;
  const key=[sNow,hour,px,py,introT,innerWidth,innerHeight,!!scene].join();
  if(key===lastKey)return;lastKey=key;
  const c=sky(hour),dark=c[0]*.3+c[1]*.59+c[2]*.11<125;
  stage.style.setProperty('--bg',`rgb(${c})`);stage.classList.toggle('lt',dark);
  const out=clamp(sNow/.45);h1.style.transform=`translateY(${-out*70}vh)`;
  intro.classList.toggle('gone',sNow>.12);sunBox.classList.toggle('gone',sNow>.12);
  const on=Math.round(sNow)-1,near=Math.abs(sNow-Math.round(sNow))<.4;
  steps.forEach((l,n)=>l.classList.toggle('on',n===on&&near));tick.forEach((l,n)=>l.classList.toggle('on',n<=on));ticks.classList.toggle('on',sNow>.5);
  if(scene&&raw>.045&&++slow===12){scene.lighter();slow=0}        // struggling device: fewer pixels
  if(scene)scene.draw({s:sNow,hour,px:calm?0:px,py:calm?0:py,intro:1-Math.pow(1-introT,3)});
}
import('./scene.js').then(m=>{scene=m.createScene($('#gl'));root.classList.add('gl');lastKey=''}).catch(()=>root.classList.add('nogl'));

/* ---- Everything else that moves with scroll ---- */
const real=$('.real'),frame=$('.frame'),street=$('.street'),track=$('.track'),lots=$$('.lot'),figs=$$('.tcol figure'),mid=$('.tmid'),tree=$('.tree');
const top_=$('#top'),bar=$('.bar'),enq=$('#enquiry'),dial=$('.dial circle'),dialT=$('.dial time'),datum=$('.datum');
let trackW=0,tx=0;
function measure(){if(small.matches||calm){street.style.height='';track.style.transform='';trackW=0;if(calm&&!small.matches){track.style.width='auto';track.style.overflowX='auto'}return}
  trackW=track.scrollWidth-innerWidth;street.style.height=trackW+innerHeight+'px'}
addEventListener('resize',measure);addEventListener('load',measure);document.fonts?.ready.then(measure);measure();
if(calm||small.matches)track.addEventListener('scroll',()=>datum.style.setProperty('--p',track.scrollLeft/(track.scrollWidth-track.clientWidth)),{passive:true});
let lastY=-1,still=0;
function pageFrame(dt){
  const y=scrollY,vh=innerHeight;if(y===lastY&&still>40)return;still=y===lastY?still+1:0;lastY=y;
  let r=real.getBoundingClientRect();
  if(r.top<vh&&r.bottom>0){const p=calm?1:clamp(-r.top/(r.height-vh)*1.25),e=1-Math.pow(1-p,2);frame.style.setProperty('--cy',30*(1-e)+'%');frame.style.setProperty('--cx',36*(1-e)+'%');frame.style.setProperty('--z',1.3-.3*e)}
  if(trackW){r=street.getBoundingClientRect();if(r.top<vh&&r.bottom>0){const t=clamp(-r.top,0,trackW);tx+=(t-tx)*(1-Math.exp(-dt*10));if(Math.abs(t-tx)<.2)tx=t;
    track.style.transform=`translate3d(${-tx}px,0,0)`;datum.style.setProperty('--p',tx/trackW);
    lots.forEach(l=>{const q=(l.offsetLeft-tx+l.offsetWidth/2)/innerWidth-.5;if(Math.abs(q)<.9)l.style.setProperty('--px',-q*9+'%')})}}
  r=tree.getBoundingClientRect();
  if(r.top<vh&&r.bottom>0){mid.classList.toggle('lt',-r.top/(r.height-vh)>.3);
    if(!calm)figs.forEach(f=>{const b=f.getBoundingClientRect(),q=(b.top+b.height/2)/vh-.5;f.style.setProperty('--py',clamp(-7-q*7,-14,0)+'%');if(!small.matches)f.style.transform=`translateY(${clamp(q,-1.5,1.5)*f.dataset.sp*9}vh)`})}
  /* sundial: the page is one day */
  const P=clamp(y/(root.scrollHeight-vh)),h=mix(7,21.75,P);dialT.textContent=clock(h);
  const a=P,X=(1-a)*(1-a)*4+2*(1-a)*a*60+a*a*116,Y=(1-a)*(1-a)*30+2*(1-a)*a*-18+a*a*30;dial.setAttribute('cx',X);dial.setAttribute('cy',Y);
  /* header tone follows whatever is underneath */
  const el=[...document.querySelectorAll('main>section,footer')].find(s=>{const b=s.getBoundingClientRect();return b.top<=42&&b.bottom>42});
  const dark=!el?false:el===day?stage.classList.contains('lt'):el===tree?-r.top/(r.height)>.42:el.matches('.real,.desk');
  top_.classList.toggle('lt',dark||root.classList.contains('nogl')&&el===day);
  bar.classList.toggle('on',y>vh*.8&&enq.getBoundingClientRect().top>vh*.7&&(day.getBoundingClientRect().bottom<vh*.6));
}
let hy=0;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-hy)>8){top_.classList.toggle('hide',y>hy&&y>innerHeight&&!top_.matches(':focus-within'));hy=y}},{passive:true});
function loop(t){const raw=Math.min(.4,(t-prev)/1000),dt=Math.min(.1,raw);prev=t;dayFrame(dt,raw);pageFrame(dt);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});$$('[data-rise]').forEach(e=>io.observe(e));

/* keyboard users: bring a focused house into view on the pinned street */
lots.forEach(l=>l.addEventListener('focusin',e=>{if(!trackW||!e.target.matches(':focus-visible'))return;$('.street-in').scrollLeft=0;scrollTo({top:street.offsetTop+clamp(l.offsetLeft-innerWidth*.3,0,trackW)})}));

/* ---- Menu ---- */
const mnav=$('#mnav'),menu=o=>{mnav.classList.toggle('on',o);document.body.classList.toggle('lock',o);(o?$('.x',mnav):$('.menu-btn')).focus()};
$('.menu-btn').onclick=()=>menu(true);$('.x',mnav).onclick=()=>menu(false);
$$('a',mnav).forEach(a=>a.addEventListener('click',()=>{mnav.classList.remove('on');document.body.classList.remove('lock')}));

/* ---- Planning panels ---- */
const panels=$$('.panel'),pick=i=>panels.forEach((p,k)=>{p.classList.toggle('on',k===i);$('button',p).setAttribute('aria-expanded',k===i)});
panels.forEach((p,i)=>{$('button',p).onclick=()=>pick(i);p.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!small.matches)pick(i)})});

/* ---- Desk: lamp and draggable prints ---- */
const desk=$('.desk');let z=5;
desk.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const b=desk.getBoundingClientRect();desk.style.setProperty('--lx',e.clientX-b.left+'px');desk.style.setProperty('--ly',e.clientY-b.top+'px')});
$$('.print').forEach(p=>{let ox=0,oy=0,sx,sy;
  p.addEventListener('pointerdown',e=>{if(small.matches)return;sx=e.clientX-ox;sy=e.clientY-oy;p.setPointerCapture(e.pointerId);p.classList.add('up');p.style.zIndex=++z});
  p.addEventListener('pointermove',e=>{if(!p.classList.contains('up'))return;ox=e.clientX-sx;oy=e.clientY-sy;p.style.setProperty('--dx',ox+'px');p.style.setProperty('--dy',oy+'px')});
  ['pointerup','pointercancel'].forEach(n=>p.addEventListener(n,()=>p.classList.remove('up')))});

/* ---- Shortlist drawer ---- */
const KEY='oc-shortlist';let list=[];
try{list=(JSON.parse(localStorage.getItem(KEY))||[]).filter(i=>DATA[i])}catch(e){}
const drawer=$('.drawer'),veil=$('.veil'),body=$('.d-body');let last;
const like=()=>{const kinds=list.map(i=>DATA[i].f);return Object.keys(DATA).filter(i=>!list.includes(i)).sort((a,b)=>kinds.includes(DATA[b].f)-kinds.includes(DATA[a].f)).slice(0,4)};
function paint(){
  $$('.count').forEach(c=>{c.textContent=list.length;c.dataset.n=list.length});
  lots.forEach(c=>$('.save',c).setAttribute('aria-pressed',list.includes(c.dataset.id)));
  body.innerHTML=(list.length?list.map(i=>`<div class="item"><img src="images/${i}-1.webp" alt=""><div><b>${DATA[i].n}</b><span>${DATA[i].k}</span></div><button type="button" data-rm="${i}" aria-label="Remove ${DATA[i].n}">Remove</button></div>`).join(''):'<p>Nothing saved yet. Save the projects you like and we will use them as a starting point for your brief.</p>')
   +`<h3>${list.length?'You may also like':'Good places to start'}</h3><div class="sugs">${like().map(i=>`<div class="sug"><div><img src="images/${i}-2.webp" alt=""><button class="save" type="button" data-add="${i}" aria-label="Save ${DATA[i].n}">${ICON}</button></div><b>${DATA[i].n}</b><span>${DATA[i].k}</span></div>`).join('')}</div>`;
  $('.d-foot .btn span').textContent=list.length?'Send with my enquiry':'Start your project';
  const w=$('.with');w.hidden=!list.length;w.textContent='Homes I like: '+list.map(i=>DATA[i].n).join(', ');
  const ps=$('#pd [data-save]');if(ps)ps.textContent=list.includes(ps.dataset.save)?'Saved to your shortlist':'Save to shortlist';
  try{localStorage.setItem(KEY,JSON.stringify(list))}catch(e){}
}
const toggle=i=>{list=list.includes(i)?list.filter(x=>x!==i):[...list,i];paint()};
function draw(o){if(o)last=document.activeElement;drawer.classList.toggle('on',o);veil.classList.toggle('on',o);document.body.classList.toggle('lock',o);
  if(o)setTimeout(()=>$('.x',drawer).focus(),60);else if(last)last.focus({preventScroll:true})}
$$('[data-drawer]').forEach(b=>b.onclick=()=>draw(true));
$('.x',drawer).onclick=veil.onclick=()=>draw(false);
body.onclick=e=>{const b=e.target.closest('[data-rm],[data-add]');if(!b)return;toggle(b.dataset.rm||b.dataset.add);$('.x',drawer).focus()};
$('.d-foot .btn').onclick=()=>{last=null;draw(false)};
drawer.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=$$('button,a',drawer),a=f[0],n=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();n.focus()}else if(!e.shiftKey&&document.activeElement===n){e.preventDefault();a.focus()}});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(drawer.classList.contains('on'))draw(false);else if(mnav.classList.contains('on'))menu(false)});
lots.forEach(l=>$('.save',l).onclick=()=>{const id=l.dataset.id,add=!list.includes(id);toggle(id);if(add&&list.length===1)draw(true)});

/* ---- Project dialog ---- */
const pd=$('#pd');
lots.forEach(l=>$('.open',l).onclick=()=>{const id=l.dataset.id,d=DATA[id];
  pd.innerHTML=`<div class="pd"><div class="pd-g" tabindex="0" role="group" aria-label="Photographs">${Array.from({length:d.c},(_,i)=>`<img src="images/${id}-${i+1}.webp" alt="${d.n}, view ${i+1}">`).join('')}</div>
  <div class="pd-t"><button class="x" type="button" aria-label="Close project">${CLOSE}</button><h2 id="pdh">${d.n}</h2><p class="where">${d.k}, ${d.p}</p><p class="desc">${d.d}</p><p class="credit">${d.cr}</p>
  <div class="pd-a"><a class="btn" href="#enquiry">Plan something similar</a><button class="btn ghost" type="button" data-save="${id}"></button></div></div></div>`;
  $('.x',pd).onclick=()=>pd.close();$('[data-save]',pd).onclick=()=>toggle(id);
  $('a.btn',pd).onclick=()=>{if(!list.includes(id))toggle(id);pd.close()};
  paint();document.body.classList.add('lock');pd.showModal()});
pd.addEventListener('close',()=>document.body.classList.remove('lock'));
pd.addEventListener('click',e=>{if(e.target===pd)pd.close()});

/* ---- Enquiry: opens the visitor's email with the sentence filled in ---- */
const form=$('#form'),err=$('.err'),F=form.elements;
form.oninput=e=>{err.textContent='';e.target.removeAttribute('aria-invalid')};
$$('[data-type]').forEach(a=>a.addEventListener('click',()=>{F.type.value=a.dataset.type}));
form.onsubmit=e=>{e.preventDefault();const bn=!F.name.value.trim(),be=!/^\S+@\S+\.\S+$/.test(F.email.value.trim());
  F.name.setAttribute('aria-invalid',bn);F.email.setAttribute('aria-invalid',be);
  if(bn||be){err.textContent=bn?'Add your name so we know who to ask for.':'Check your email address so we can reply.';(bn?F.name:F.email).focus();return}
  const t=`Hello, I'm ${F.name.value.trim()}.\n\nProject: ${F.type.value}\nLocation: ${F.where.value}\nStage: ${F.stage.value}\n${list.length?'Homes I like: '+list.map(i=>DATA[i].n).join(', ')+'\n':''}\nReply to: ${F.email.value.trim()}`;
  err.textContent='Your email app should open with this filled in. If it does not, write to info@ocarchitects.ie.';
  location.href=`mailto:info@ocarchitects.ie?subject=${encodeURIComponent('New project enquiry: '+F.type.value)}&body=${encodeURIComponent(t)}`};
paint();
