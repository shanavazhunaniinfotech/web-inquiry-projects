(() => {
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js-on');

/* ---------- saved session ---------- */
const KEY='darcy-rae-session';
let st={s:null,light:null,ph:[],add:[]};
try{st=Object.assign(st,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const SES={};$$('.ses').forEach(e=>SES[e.dataset.k]={name:e.dataset.name,price:+e.dataset.price,img:e.dataset.img});
if(!SES[st.s])st.s=null;
const ADD={
  extra:{n:'Another dog or horse',p:75,t:'Bring the whole family along',i:'two-border-collies-forest',not:'pack'},
  film:{n:'Short film',p:250,t:'A minute of them moving, not just posing',i:'dog-shaking-water-creek'},
  print:{n:'Framed wall print',p:220,t:'Your favorite, printed and ready to hang',i:'border-collie-blue-ridge-overlook'},
  album:{n:'Fine art album',p:320,t:'The whole day in one book',i:'golden-retrievers-fall-leaves'}
};
const LIGHT=['Morning mist','Forest shade','Golden hour','Dusk'], CTA=['Plan a misty morning session','Plan a forest session','Plan a golden hour session','Plan a dusk session'];
const adds=()=>st.add.filter(k=>ADD[k]&&ADD[k].not!==st.s);
const total=()=>(st.s?SES[st.s].price:0)+adds().reduce((a,k)=>a+ADD[k].p,0);
const im=(s,a='')=>`<img src="img/${s}-760.webp" alt="${a}">`;
const drawer=$('#drawer');
function draw(){
  try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}
  const n=(st.s?1:0)+(st.s?adds().length:0)+st.ph.length;
  $$('.bag-n').forEach(b=>{b.hidden=!n;b.textContent=n});
  $$('[data-open-drawer]').forEach(b=>b.setAttribute('aria-label',`Your session, ${n} item${n===1?'':'s'}`));
  $$('.ph').forEach(f=>{const on=st.ph.includes(f.dataset.slug),b=$('.ph-save',f);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Remove this photo from your session':'Save this photo to your session')});
  // drawer
  let h='';
  if(st.s){const s=SES[st.s];h+=`<div class="d-main">${im(s.img)}<div><span>${s.name}${st.light!=null?`<small>${LIGHT[st.light]} light</small>`:''}</span><span>$${s.price}</span></div></div>`}
  else h+=`<p class="d-em">${st.ph.length?'Your photos are saved. Now pick a session to go with them.':'Nothing here yet. Pick a session to start, or save the photographs you love.'}</p>`;
  h+=`<div class="d-sw" role="group" aria-label="Session">${Object.entries(SES).map(([k,s])=>`<button type="button" data-s="${k}" aria-pressed="${k===st.s}">${s.name}</button>`).join('')}</div>`;
  if(st.ph.length)h+=`<h3>Photos you love</h3><p>I will use these to plan the look of your session.</p><div class="d-ph">${st.ph.map(p=>`<button type="button" data-un="${p}" aria-label="Remove this photo">${im(p)}<span class="xx"></span></button>`).join('')}</div>`;
  if(st.s){h+=`<h3>Goes well with ${SES[st.s].name}</h3>`+Object.entries(ADD).filter(([k,a])=>a.not!==st.s).map(([k,a])=>{const on=st.add.includes(k);return `<div class="up">${im(a.i)}<div><strong>${a.n}</strong><p>${a.t}</p><p>+ $${a.p}</p></div><button type="button" data-a="${k}" aria-pressed="${on}" aria-label="${on?'Remove':'Add'} ${a.n}">${on?'Added':'Add'}</button></div>`}).join('')}
  const act=document.activeElement, key=act&&drawer.contains(act)?['s','a','un'].map(k=>act.dataset[k]&&`[data-${k}="${act.dataset[k]}"]`).find(Boolean):null, y=$('#dB').scrollTop;
  $('#dB').innerHTML=h;$('#dB').scrollTop=y;
  if(key)($(key,drawer)||$('.x',drawer)).focus({preventScroll:true});
  $('#dF').innerHTML=st.s?`<div class="d-tot"><span>Estimate</span><span>$${total()}</span></div><p>Sample prices. Nothing to pay now.</p><button type="button" class="btn" data-ask>Ask Darcy for a date</button>`:`<button type="button" class="btn" data-ses>See sessions and prices</button>`;
  // summary beside the form
  const sum=$('#sum');sum.hidden=!n;
  sum.innerHTML=n?`<p><strong>${st.s?SES[st.s].name:'Photos you love'}</strong>${st.s?`, about $${total()}`:''}</p>${st.s&&st.light!=null?`<p>${LIGHT[st.light]} light</p>`:''}${st.s&&adds().length?`<p>With ${adds().map(k=>ADD[k].n.toLowerCase()).join(', ')}</p>`:''}${st.ph.length?`<div class="sum-ph">${st.ph.slice(0,5).map(p=>im(p)).join('')}</div>`:''}<button type="button" data-open-drawer>Change this</button>`:'';
}
const openD=()=>{if(!drawer.open){drawer.showModal();lock()}};
const lock=()=>document.documentElement.style.overflow=$('dialog[open]')?'hidden':'';
const save=p=>{st.ph=st.ph.includes(p)?st.ph.filter(x=>x!==p):[...st.ph,p];draw()};
const go=id=>{$$('dialog[open]').forEach(d=>d.close());lock();$(id).scrollIntoView()};
$$('dialog').forEach(d=>{d.addEventListener('close',lock);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()})});
document.addEventListener('click',e=>{
  if(e.target.closest('[data-open-drawer]'))openD();
  const t=e.target.closest('#drawer button');if(!t)return;const d=t.dataset;
  if(d.s){st.s=d.s;pick(d.s);draw()}
  if(d.a){st.add=st.add.includes(d.a)?st.add.filter(x=>x!==d.a):[...st.add,d.a];draw()}
  if(d.un)save(d.un);
  if('ask' in d)go('#contact');if('ses' in d)go('#sessions');
});

/* ---------- hero: move the sun ---------- */
const arc=$('#arc'),sun=$('#sun'),R=$('#sunR'),hi=$$('.hero-imgs img'),lb=$$('.dial-l button'),len=arc.getTotalLength();
let v=2,raf;
function light(x){v=x;hi.forEach((m,i)=>{m.style.opacity=i?Math.max(0,Math.min(1,x-i+1)):1});
  const p=arc.getPointAtLength(len*(.045+x/3*.91));sun.setAttribute('transform',`translate(${p.x} ${p.y})`);
  const k=Math.round(x);lb.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));$('#heroCta').textContent=CTA[k];R.setAttribute('aria-valuetext',LIGHT[k]);R.value=x}
function glide(to){cancelAnimationFrame(raf);if(calm)return light(to);const a=v,t0=performance.now(),d=500+Math.abs(to-a)*260;
  (function f(t){const q=Math.min(1,Math.max(0,(t-t0)/d)),e=1-Math.pow(1-q,3);light(a+(to-a)*e);if(q<1)raf=requestAnimationFrame(f)})(t0)}
const setL=k=>{glide(k);st.light=k;draw()};
R.addEventListener('input',()=>{cancelAnimationFrame(raf);light(+R.value)});
R.addEventListener('change',()=>setL(Math.round(+R.value)));
R.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();setL(Math.max(0,Math.min(3,Math.round(v)+d)))}});
lb.forEach((b,i)=>b.addEventListener('click',()=>setL(i)));
$('#heroCta').addEventListener('click',()=>{st.light=Math.round(v);draw()});
light(2);

/* ---------- portfolio: whole photos in even rows ---------- */
const gal=$('#gal'),figs=$$('.ph'),port=$('#portfolio'),more=$('#more');let all=false,f='all';gal.classList.add('js');
const shown=()=>figs.filter(x=>f==='all'?(all||!('more' in x.dataset)):x.dataset.tags.split(' ').includes(f));
function rows(){
  const vis=shown();figs.forEach(x=>{const on=vis.includes(x);x.hidden=!on;x.classList.toggle('show',on)});
  const cs=getComputedStyle(gal),gap=parseFloat(cs.columnGap),W=gal.clientWidth-2*parseFloat(cs.paddingLeft)-1,H=W<620?W/1.55:W<1000?W/2.7:Math.min(430,W/3.3);
  const r=vis.map(x=>+x.dataset.r),n=r.length,best=[0],cut=[0];
  // choose the row breaks that keep every row closest to the target height
  for(let i=1;i<=n;i++){best[i]=Infinity;let s=0;for(let j=i;j>0&&i-j<6;j--){s+=r[j-1];const h=(W-gap*(i-j))/s,c=best[j-1]+Math.pow(Math.log(h/H),2)*(h>H?1.6:1);if(c<best[i]){best[i]=c;cut[i]=j-1}}}
  for(let i=n;i>0;i=cut[i]){const row=vis.slice(cut[i],i),s=row.reduce((a,x)=>a+ +x.dataset.r,0),h=(W-gap*(row.length-1))/s;row.forEach(x=>{x.style.width=h*x.dataset.r+'px';x.style.height=h+'px'})}
  more.hidden=f!=='all'||all;more.style.display=more.hidden?'none':'';
}
$$('.filt button').forEach(b=>b.addEventListener('click',()=>{f=b.dataset.f;port.dataset.f=f;$$('.filt button').forEach(x=>x.setAttribute('aria-pressed',x===b));rows()}));
more.addEventListener('click',()=>{const first=figs.find(x=>'more' in x.dataset);all=true;rows();$('.ph-open',first).focus({preventScroll:true})});
new ResizeObserver(()=>rows()).observe(gal);rows();

/* ---------- lightbox ---------- */
const box=$('#lb'),bi=$('#lbI');let cur;
function view(x){cur=x;const m=$('img',x);bi.src=`img/${x.dataset.slug}-1500.webp`;bi.alt=m.alt;$('#lbC').textContent=m.alt;const on=st.ph.includes(x.dataset.slug);$('#lbS').textContent=on?'Saved to your session':'I want one like this'}
const step=d=>{const a=shown();view(a[(a.indexOf(cur)+d+a.length)%a.length])};
figs.forEach(x=>{$('.ph-open',x).addEventListener('click',()=>{view(x);box.showModal();lock()});$('.ph-save',x).addEventListener('click',()=>save(x.dataset.slug))});
$('.prev').addEventListener('click',()=>step(-1));$('.next').addEventListener('click',()=>step(1));
box.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
let tx;box.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});box.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)step(d<0?1:-1)});
$('#lbS').addEventListener('click',()=>{if(!st.ph.includes(cur.dataset.slug))save(cur.dataset.slug);box.close();openD()});

/* ---------- sessions ---------- */
function pick(k){$$('.ses').forEach((e,i)=>{const on=e.dataset.k===k;e.classList.toggle('on',on);$('h3 button',e).setAttribute('aria-expanded',on);$$('.sess-pic img')[i].classList.toggle('on',on)})}
$$('.ses').forEach(e=>{$('h3 button',e).addEventListener('click',()=>pick(e.dataset.k));$('.ses-add',e).addEventListener('click',()=>{st.s=e.dataset.k;draw();openD()})});
if(st.s)pick(st.s);

/* ---------- header, sticky bar, moving strip ---------- */
const top=$('#top'),burger=$('.burger'),strip=$('.strip'),bar=$('#mbar');let near=false,touched=false;
['pointerdown','wheel','focusin','keydown'].forEach(t=>strip.addEventListener(t,e=>{if(t!=='wheel'||Math.abs(e.deltaX)>Math.abs(e.deltaY))touched=true},{passive:true}));
function scroll(){const y=scrollY,h=innerHeight;near=$('#contact').getBoundingClientRect().top<h;top.classList.toggle('solid',y>h*.8);bar.classList.toggle('show',y>h*.9&&!near);
  if(!calm&&!touched){const b=strip.getBoundingClientRect();if(b.bottom>0&&b.top<h)strip.scrollLeft=(strip.scrollWidth-strip.clientWidth)*(h-b.top)/(h+b.height)}}
addEventListener('scroll',scroll,{passive:true});scroll();
const menu=o=>{top.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.addEventListener('click',()=>menu(!top.classList.contains('open')));$$('#nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

/* ---------- form (design preview: nothing is sent) ---------- */
$('#form').addEventListener('submit',e=>{e.preventDefault();const F=e.target,n=$('.form-n'),bad=[F.elements.name,F.elements.email].filter(i=>!i.value.trim()||!i.checkValidity());
  [F.elements.name,F.elements.email].forEach(i=>{i.classList.toggle('bad',bad.includes(i));i.setAttribute('aria-invalid',bad.includes(i))});
  n.classList.toggle('err',!!bad.length);
  if(bad.length){n.textContent=bad[0].name==='name'?'Please add your name so I know who is writing.':'Please check your email address so I can reply.';bad[0].focus();return}
  const dog=F.elements.dog.value.trim();n.textContent=`Thank you${dog?`. I can't wait to meet ${dog}`:''}. This is a design preview, so nothing was sent.`});
draw();

/* ---------- layout notes for the client: ?notes=1 ---------- */
if(new URLSearchParams(location.search).has('notes')){
  const N=[['.hero','A first screen that says what, where and why','Your current home page has no words, so Google cannot tell what you do or where. This headline says "fine art pet photography" and "Western North Carolina", which is what people search for. The sun lets visitors play with your real photos and tell you what light they like.'],
  ['.port','Your work comes second, and it is never cropped','Like the Nanuq example, the photos are whole and on a dark background. The filters help people find a dog or a place like theirs. Saving a photo is a small, easy first step before they contact you.'],
  ['.quote','A real client right after the photos','People have just seen how good the pictures are. The next question is what it is like to work with you, and Erin answers it. We can add more reviews here.'],
  ['.sess','Clear prices, on the page','You asked for pricing. Showing it here means the people who write to you already know the cost. The three sessions are sample prices. Choosing one opens a side panel where they can add a print, album or film, which raises the value of each booking.'],
  ['.move','Answers the biggest worry','Many owners think their dog is too wild for photos. Your kennel and agility background is the best answer to that, and most photographers cannot say it. The three steps then show how easy it is.'],
  ['.about','Your story, in your own words','People book a person they trust with their dog. This is your text from the current About page, made shorter, with your photo.'],
  ['.faq','Questions that stop people from booking','Each answer removes one reason to wait. These questions also match what people type into Google, and they are marked up so search engines can read them.'],
  ['.cont','A short form that knows what they chose','Only a name and email are required. The session, light and photos they picked appear beside the form, so your first reply can already be about a date.']];
  let i=0;const b=document.createElement('aside');b.className='notes';b.setAttribute('aria-label','Layout notes');document.body.append(b);
  const show=k=>{i=k;b.innerHTML=`<h2>${N[k][1]}</h2><p>${N[k][2]}</p><div><button type="button" data-d="-1">Back</button><button type="button" data-d="1">Next</button><span>${k+1} of ${N.length}</span></div>`};
  b.addEventListener('click',e=>{const d=e.target.dataset.d;if(d){const k=(i+ +d+N.length)%N.length;$(N[k][0]).scrollIntoView();show(k);$(`[data-d="${d}"]`,b).focus({preventScroll:true})}});
  addEventListener('scroll',()=>{let k=0;N.forEach((n,j)=>{if($(n[0]).getBoundingClientRect().top<innerHeight*.5)k=j});if(k!==i)show(k)},{passive:true});show(0);bar.remove();
}
})();
