(() => {
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, hover=matchMedia('(hover:hover)').matches;

/* ---------- hero: line up the eyes, step back to see the whole photo ---------- */
const eyes=$('#eyes'),es=$$('.eye');let openEye=null;const LINE=.41,FACE=.46;
function place(){
  const vis=es.filter(e=>getComputedStyle(e).display!=='none'),W=eyes.clientWidth,H=eyes.clientHeight,gap=parseFloat(getComputedStyle(eyes).columnGap)||0,n=vis.length;
  const free=W-gap*(n-1),min=W<700?34:80;
  let big=0;if(vis.includes(openEye))big=Math.min(H*openEye.dataset.r,free-min*(n-1));
  vis.forEach(e=>{const d=e.dataset,r=+d.r,on=e===openEye,w=big?(on?big:(free-big)/(n-1)):free/n,ref=free/n;
    // zoom so the face fills the strip and the photo always covers it
    let z=on?1:Math.max(FACE/d.f*Math.min(1,ref/(H*.4)),LINE/d.y,(1-LINE)/(1-d.y),w/(H*r));
    let x=w/2-d.x*r*H*z,y=on?0:LINE*H-d.y*H*z;
    x=Math.min(0,Math.max(w-r*H*z,x));
    e.style.width=w+'px';$('img',e).style.transform=`translate(${x}px,${y}px) scale(${z})`;e.setAttribute('aria-pressed',on)});
}
const setEye=e=>{if(openEye!==e){openEye=e;place()}};
eyes.classList.add('noanim');place();requestAnimationFrame(()=>requestAnimationFrame(()=>eyes.classList.remove('noanim')));
new ResizeObserver(()=>place()).observe(eyes);setTimeout(()=>eyes.classList.add('awake'),1900);
es.forEach(e=>{if(hover)e.addEventListener('pointerenter',()=>setEye(e));e.addEventListener('click',()=>setEye(!hover&&openEye===e?null:e));e.addEventListener('focus',()=>{if(e.matches(':focus-visible'))setEye(e)})});
if(hover)eyes.addEventListener('pointerleave',()=>setEye(null));

/* ---------- saved session ---------- */
const KEY='darcy-rae-v2-session';let st={s:null,ph:[],add:[],z:1,w:'border-collie-river-golden-light'};
try{st=Object.assign(st,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const SES={};$$('.ses').forEach(e=>SES[e.dataset.k]={name:e.dataset.name,price:+e.dataset.price,img:e.dataset.img});if(!SES[st.s])st.s=null;
const SIZE=[{n:'16 × 24 in',s:16,l:24,p:220},{n:'24 × 36 in',s:24,l:36,p:340},{n:'40 × 60 in',s:40,l:60,p:620}];if(!SIZE[st.z])st.z=1;
const figs=$$('.pr');const fig=s=>figs.find(f=>f.dataset.slug===s);if(!fig(st.w))st.w='border-collie-river-golden-light';st.ph=st.ph.filter(fig);
const ADD=()=>({
  print:{n:'Framed wall print',p:SIZE[st.z].p,t:SIZE[st.z].n+', ready to hang',i:st.w},
  album:{n:'Fine art album',p:320,t:'The whole day in one book',i:'golden-retrievers-fall-leaves'},
  film:{n:'Short film',p:250,t:'A minute of them moving, not just posing',i:'dog-shaking-water-creek'},
  extra:{n:'Another dog or horse',p:75,t:'Bring the whole family along',i:'two-border-collies-forest',not:'pack'}});
const adds=()=>{const A=ADD();return st.add.filter(k=>A[k]&&A[k].not!==st.s).map(k=>A[k])};
const total=()=>(st.s?SES[st.s].price:0)+adds().reduce((a,x)=>a+x.p,0);
const im=s=>`<img src="../img/${s}-760.webp" alt="">`;
const drawer=$('#drawer');
function draw(){
  try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}
  const A=ADD(),n=(st.s?1:0)+adds().length+st.ph.length;
  $$('.bag-n').forEach(b=>{b.hidden=!n;b.textContent=n});
  $$('[data-open-drawer]').forEach(b=>b.setAttribute('aria-label',`Your session, ${n} item${n===1?'':'s'}`));
  figs.forEach(f=>{const on=st.ph.includes(f.dataset.slug),b=$('.pr-s',f);b.setAttribute('aria-pressed',on);$('span',b).textContent=on?'Saved':'Save'});
  $$('.ses').forEach(e=>{const on=e.dataset.k===st.s;e.classList.toggle('on',on);$('.ses-add',e).textContent=on?`${SES[e.dataset.k].name} is in your session`:`Choose ${SES[e.dataset.k].name}`});
  $('#wAdd').textContent=st.add.includes('print')?'In your session. View it':'Add this print to my session';
  let h=st.s?'':`<p class="d-em">${n?'Now pick a session to go with it.':'Nothing here yet. Pick a session to start, or save the photographs you love.'}</p>`;
  h+=`<div class="d-sw" role="group" aria-label="Session">${Object.entries(SES).map(([k,s])=>`<button type="button" data-s="${k}" aria-pressed="${k===st.s}">${im(s.img)}<span>${s.name}</span><span>$${s.price}</span></button>`).join('')}</div>`;
  if(st.ph.length)h+=`<h3>Photos you love</h3><p>I will use these to plan the look of your session.</p><div class="d-ph">${st.ph.map(p=>`<button type="button" data-un="${p}" aria-label="Remove this photo">${im(p)}<span></span></button>`).join('')}</div>`;
  h+=`<h3>Make it last</h3><div class="up">${Object.entries(A).filter(([k,a])=>a.not!==st.s).map(([k,a])=>{const on=st.add.includes(k);return `<div>${im(a.i)}<strong>${a.n}</strong><p>${a.t}</p><button type="button" data-a="${k}" aria-pressed="${on}" aria-label="${on?'Remove':'Add'} ${a.n}, $${a.p}">${on?'Added':'Add for'} $${a.p}</button></div>`}).join('')}</div>`;
  const act=document.activeElement,key=act&&drawer.contains(act)?['s','a','un'].map(k=>act.dataset[k]&&`[data-${k}="${act.dataset[k]}"]`).find(Boolean):null,y=$('#dB').scrollTop;
  $('#dB').innerHTML=h;$('#dB').scrollTop=y;if(key)($(key,drawer)||$('.x',drawer)).focus({preventScroll:true});
  $('#dF').innerHTML=total()?`<div class="d-tot"><span>Estimate</span><span>$${total()}</span></div><p>Sample prices. Nothing to pay now.</p><button type="button" class="btn" data-ask>Ask Darcy for a date</button>`:`<button type="button" class="btn" data-ses>See sessions and prices</button>`;
  const sum=$('#sum');sum.hidden=!n;sum.innerHTML=n?`<p><strong>${st.s?SES[st.s].name:'Your ideas so far'}</strong>${total()?`, about $${total()}`:''}</p>${adds().length?`<p>With ${adds().map(a=>a.n.toLowerCase()).join(', ')}</p>`:''}${st.ph.length?`<div class="sum-ph">${st.ph.slice(0,5).map(im).join('')}</div>`:''}<button type="button" data-open-drawer>Change this</button>`:'';
}
const lock=()=>document.documentElement.style.overflow=$('dialog[open]')?'hidden':'';
const openD=()=>{if(!drawer.open){drawer.showModal();lock()}};
const save=p=>{st.ph=st.ph.includes(p)?st.ph.filter(x=>x!==p):[...st.ph,p];draw()};
const go=id=>{$$('dialog[open]').forEach(d=>d.close());lock();$(id).scrollIntoView()};
$$('dialog').forEach(d=>{d.addEventListener('close',lock);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()})});
document.addEventListener('click',e=>{if(e.target.closest('[data-open-drawer]'))openD();const t=e.target.closest('#drawer button');if(!t)return;const d=t.dataset;
  if(d.s){st.s=st.s===d.s?null:d.s;draw()}if(d.a){st.add=st.add.includes(d.a)?st.add.filter(x=>x!==d.a):[...st.add,d.a];draw()}if(d.un)save(d.un);if('ask' in d)go('#contact');if('ses' in d)go('#sessions')});
$$('.ses').forEach(e=>$('.ses-add',e).addEventListener('click',()=>{st.s=e.dataset.k;draw();openD()}));

/* ---------- the exhibition ---------- */
const ex=$('#ex');let f='all',moved=0;
const shown=()=>figs.filter(x=>f==='all'||x.dataset.tags.split(' ').includes(f));
const prog=()=>{const m=ex.scrollWidth-ex.clientWidth,p=$('#prog'),w=Math.max(8,ex.clientWidth/ex.scrollWidth*100);p.style.width=w+'%';p.style.transform=`translateX(${m>0?ex.scrollLeft/m*(100-w)/w*100:0}%)`;$('#exP').disabled=ex.scrollLeft<4;$('#exN').disabled=ex.scrollLeft>m-4};
$$('.filt button').forEach(b=>b.addEventListener('click',()=>{f=b.dataset.f;$$('.filt button').forEach(x=>x.setAttribute('aria-pressed',x===b));const v=shown();figs.forEach(x=>x.hidden=!v.includes(x));ex.scrollLeft=0;prog()}));
const slide=d=>ex.scrollBy({left:d*ex.clientWidth*.7,behavior:calm?'auto':'smooth'});
$('#exP').addEventListener('click',()=>slide(-1));$('#exN').addEventListener('click',()=>slide(1));
ex.addEventListener('scroll',prog,{passive:true});new ResizeObserver(prog).observe(ex);
let dx=null,sl;ex.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){dx=e.clientX;sl=ex.scrollLeft;moved=0}});
addEventListener('pointermove',e=>{if(dx===null)return;moved=Math.max(moved,Math.abs(e.clientX-dx));if(moved>5){ex.classList.add('drag');ex.scrollLeft=sl-(e.clientX-dx)}});
addEventListener('pointerup',()=>{dx=null;ex.classList.remove('drag');setTimeout(()=>moved=0)});ex.addEventListener('dragstart',e=>e.preventDefault());
ex.addEventListener('click',e=>{if(moved>5){e.preventDefault();e.stopPropagation()}},true);

/* ---------- lightbox ---------- */
const box=$('#lb'),bi=$('#lbI');let cur;
const view=x=>{cur=x;const m=$('img',x);bi.src=`../img/${x.dataset.slug}-1500.webp`;bi.alt=m.alt;$('#lbC').textContent=m.alt;$('#lbS').textContent=st.ph.includes(x.dataset.slug)?'Saved to your session':'I want one like this'};
const step=d=>{const a=shown();view(a[(a.indexOf(cur)+d+a.length)%a.length])};
figs.forEach(x=>{$('.pr-o',x).addEventListener('click',()=>{view(x);box.showModal();lock()});$('.pr-s',x).addEventListener('click',()=>save(x.dataset.slug));$('.pr-w',x).addEventListener('click',()=>{hang(x.dataset.slug);go('#wall')})});
$('.prev').addEventListener('click',()=>step(-1));$('.next').addEventListener('click',()=>step(1));
box.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
let tx;box.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});box.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)step(d<0?1:-1)});
$('#lbS').addEventListener('click',()=>{if(!st.ph.includes(cur.dataset.slug))save(cur.dataset.slug);box.close();openD()});

/* ---------- the wall, to scale ---------- */
const room=$('#room'),pr=$('#print');
function wall(){const x=fig(st.w),r=+x.dataset.r,z=SIZE[st.z],wide=r>1;
  // the long edge is the print size; the photo keeps its own shape
  pr.style.setProperty('--pw',wide?z.l:z.l*r);pr.style.setProperty('--pr',r);const i=$('img',pr),u=`../img/${st.w}-1500.webp`;if(!i.src.endsWith(u.slice(2)))i.src=u;
  $$('[data-w]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===st.w));$$('[data-z]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.z===st.z));
  room.setAttribute('aria-label',`${$('img',x).alt}, as a ${z.n} framed print above a six foot bench`)}
const hang=s=>{st.w=s;wall();draw()};
$$('[data-w]').forEach(b=>b.addEventListener('click',()=>hang(b.dataset.w)));
$$('[data-z]').forEach(b=>b.addEventListener('click',()=>{st.z=+b.dataset.z;wall();draw()}));
$$('[data-c]').forEach(b=>{b.style.background=b.dataset.c;b.addEventListener('click',()=>{room.style.background=b.dataset.c;$$('[data-c]').forEach(x=>x.setAttribute('aria-pressed',x===b))})});
$('#wAdd').addEventListener('click',()=>{if(!st.add.includes('print')){st.add.push('print');draw()}openD()});
new ResizeObserver(()=>room.style.setProperty('--in',Math.min(room.clientWidth/98,room.clientHeight/101)+'px')).observe(room);wall();

/* ---------- header, sticky bar ---------- */
const top=$('#top'),burger=$('.burger'),bar=$('#mbar');
/* the bar steps aside wherever the page already offers prices, prints or the form */
const inV=s=>{const b=$(s).getBoundingClientRect();return b.top<innerHeight*.8&&b.bottom>innerHeight*.2};
const onS=()=>bar.classList.toggle('show',scrollY>innerHeight*.9&&!inV('#sessions')&&!inV('#wall')&&$('#contact').getBoundingClientRect().top>innerHeight);addEventListener('scroll',onS,{passive:true});onS();
const menu=o=>{top.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.addEventListener('click',()=>menu(!top.classList.contains('open')));$$('#nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

/* ---------- form (design preview: nothing is sent) ---------- */
$('#form').addEventListener('submit',e=>{e.preventDefault();const E=e.target.elements,n=$('.form-n'),req=[E.name,E.email],bad=req.filter(i=>!i.value.trim()||!i.checkValidity());
  req.forEach(i=>{i.classList.toggle('bad',bad.includes(i));i.setAttribute('aria-invalid',bad.includes(i))});n.className='form-n '+(bad.length?'err':'ok');
  if(bad.length){n.textContent=bad[0]===E.name?'Please add your name so I know who is writing.':'Please check your email address so I can reply.';bad[0].focus();return}
  const dog=E.dog.value.trim();n.textContent=`Thank you${dog?`. I can't wait to meet ${dog}`:''}. This is a design preview, so nothing was sent.`});
draw();

/* ---------- layout notes for the client: ?notes=1 ---------- */
if(new URLSearchParams(location.search).has('notes')){
  const N=[['.hero','Seven dogs, all at eye level','People stop when something looks back at them. Every pair of eyes sits on one line, and pointing at a dog steps back to show your whole photo. The headline says what you do and where, so Google can understand the page.'],
  ['.port','Your photos hang like a gallery','Every photo is shown whole, on one center line, like prints on a wall. Visitors can filter, save the ones they love, or see any photo on a wall.'],
  ['.quote','A real client, word for word','This is the full review from your current site. The strongest part is darker, so people who only skim still read it.'],
  ['.sess','Three prices side by side','You asked for pricing. Side by side makes it easy to compare and choose. These are sample prices. Choosing one opens the session panel, where they can add more.'],
  ['.wall','This sells prints for you','Most people cannot imagine how big a print is. Here they see your photo on a wall, to scale, and add it to their session. It raises the value of each booking.'],
  ['.move','Answers the biggest worry','Many owners think their dog is too wild for photos. Your kennel and agility background is the best answer. Three short steps then show how easy it is.'],
  ['.about','Your story, in your own words','People book a person they trust with their dog. This is your text from the current About page, made shorter, with your photo.'],
  ['.faq','All answers open','Nobody has to click to find an answer, and each one removes a reason to wait. The questions also match what people type into Google.'],
  ['.cont','A form that reads like a note','Filling in a sentence feels friendlier than a list of boxes. Only a name and email are required, and what they chose is shown beside it.']];
  let i=0;const b=document.createElement('aside');b.className='notes';b.setAttribute('aria-label','Layout notes');document.body.append(b);
  const show=k=>{i=k;b.innerHTML=`<h2>${N[k][1]}</h2><p>${N[k][2]}</p><div><button type="button" data-d="-1">Back</button><button type="button" data-d="1">Next</button><span>${k+1} of ${N.length}</span></div>`};
  b.addEventListener('click',e=>{const d=e.target.dataset.d;if(d){const k=(i+ +d+N.length)%N.length;$(N[k][0]).scrollIntoView();show(k);$(`[data-d="${d}"]`,b).focus({preventScroll:true})}});
  addEventListener('scroll',()=>{let k=0;N.forEach((n,j)=>{if($(n[0]).getBoundingClientRect().top<innerHeight*.5)k=j});if(k!==i)show(k)},{passive:true});show(0);bar.remove();
}
})();
