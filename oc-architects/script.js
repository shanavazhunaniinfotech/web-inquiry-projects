const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const DATA=JSON.parse($('#data').textContent),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:820px)');
const ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h12v17l-6-4.6-6 4.6z"/></svg>';
const CLOSE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';

/* Hero: four real projects, moves on by itself until someone chooses one */
const hero=$('.hero'),pics=$$('.hpics picture'),picks=$$('.hpick button');let hi=0,seen=true;
const load=p=>{const i=$('img',p),s=$('source',p);if(i.dataset.src){s.srcset=s.dataset.srcset;i.src=i.dataset.src;delete i.dataset.src}return i.decode?i.decode().catch(()=>{}):Promise.resolve()};
let ask=0;
function show(n){const me=++ask;load(pics[n]).then(()=>{if(me!==ask||n===hi)return;pics.forEach((p,k)=>{p.classList.toggle('was',k===hi);p.classList.toggle('on',k===n)});
  picks.forEach((b,k)=>b.setAttribute('aria-pressed',k===n));hi=n})}
picks.forEach((b,n)=>{b.onclick=()=>{hero.classList.add('stop');show(n)};$('i',b).addEventListener('animationend',()=>{if(seen&&!hero.classList.contains('stop'))show((n+1)%pics.length)})});
if(calm)hero.classList.add('stop');
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(!seen)hero.classList.add('stop')},{threshold:.1}).observe(hero);
addEventListener('load',()=>setTimeout(()=>pics.forEach(load),1500));

/* Header, mobile bar, process line */
const head=$('#top'),bar=$('.bar'),con=$('#contact'),steps=$('.steps'),li=$$('.steps li'),stage=$$('.pstage figure'),navs=$$('.top nav a');let last=0,tick=false;
function frame(){tick=false;const y=scrollY,vh=innerHeight;
  head.classList.toggle('solid',y>vh*.7);if(Math.abs(y-last)>6){head.classList.toggle('hide',y>last&&y>vh&&!head.matches(':focus-within'));last=y}
  bar.classList.toggle('on',y>vh*.8&&con.getBoundingClientRect().top>vh*.7);
  const r=steps.getBoundingClientRect();
  if(r.top<vh&&r.bottom>0){let on=0;li.forEach((l,i)=>{if($('.no',l).getBoundingClientRect().top<vh*.56)on=i});
    li.forEach((l,i)=>{l.classList.toggle('on',i===on);l.classList.toggle('done',i<on)});stage.forEach((f,i)=>{f.classList.toggle('on',i===on);f.classList.toggle('done',i<on)});
    const a=$('.no',li[0]).getBoundingClientRect().top,b=$('.no',li[li.length-1]).getBoundingClientRect().top;steps.style.setProperty('--p',Math.min(1,Math.max(0,(vh*.56-a)/(b-a))))}
  navs.forEach(n=>{const b=$(n.hash).getBoundingClientRect();n.classList.toggle('on',b.top<vh*.4&&b.bottom>vh*.4)})}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);frame();

/* Menu */
const mnav=$('#mnav'),menu=o=>{mnav.classList.toggle('on',o);document.body.classList.toggle('lock',o);(o?$('.x',mnav):$('.menu-btn')).focus()};
$('.menu-btn').onclick=()=>menu(true);$('.x',mnav).onclick=()=>menu(false);
$$('a',mnav).forEach(a=>a.addEventListener('click',()=>{mnav.classList.remove('on');document.body.classList.remove('lock')}));

/* Featured sets */
const sets=$$('.mos'),dots=$$('.dots i');let fi=0;
$$('.fctl [data-d]').forEach(b=>b.onclick=()=>{fi=(fi+ +b.dataset.d+sets.length)%sets.length;sets.forEach((s,k)=>s.classList.toggle('on',k===fi));dots.forEach((d,k)=>d.classList.toggle('on',k===fi))});

/* Case study photos */
const cm=$$('.cmain img'),ct=$$('.cth button');let ci=0;
ct.forEach((b,n)=>b.onclick=()=>{if(n===ci)return;cm.forEach((m,k)=>{m.classList.toggle('was',k===ci);m.classList.toggle('on',k===n)});ct.forEach((c,k)=>c.setAttribute('aria-pressed',k===n));ci=n});

/* Gallery filter */
const gal=$('.gal'),gi=$$('.gal li'),tabs=$$('.tabs button'),more=$('.more');let cat='all',all=false;
function filter(){const run=()=>{gi.forEach((g,k)=>g.hidden=cat==='all'?!all&&k>8:!g.dataset.c.split(' ').includes(cat));tabs.forEach(t=>t.setAttribute('aria-pressed',t.dataset.c===cat));more.hidden=cat==='all'&&all;gal.classList.toggle('full',cat==='all'&&!all)};
  document.startViewTransition&&!calm&&!small.matches?document.startViewTransition(run):run()}
tabs.forEach(t=>t.onclick=()=>{cat=t.dataset.c;filter()});more.onclick=()=>{cat='all';all=true;filter()};gal.classList.add('full');

/* Offices and map */
const pins=$$('[data-pin]'),pin=id=>pins.forEach(p=>p.classList.toggle('on',p.dataset.pin===id));pin('dublin');
pins.forEach(p=>{p.addEventListener('pointerenter',()=>pin(p.dataset.pin));p.addEventListener('click',()=>pin(p.dataset.pin));p.addEventListener('focusin',()=>pin(p.dataset.pin))});

/* Shortlist drawer */
const KEY='oc-shortlist';let list=[];try{list=(JSON.parse(localStorage.getItem(KEY))||[]).filter(i=>DATA[i])}catch(e){}
const drawer=$('.drawer'),veil=$('.veil'),body=$('.d-body'),pd=$('#pd');let back;
const like=()=>{const kinds=list.map(i=>DATA[i].f);return Object.keys(DATA).filter(i=>!list.includes(i)&&DATA[i].i.length>1).sort((a,b)=>kinds.includes(DATA[b].f)-kinds.includes(DATA[a].f)).slice(0,4)};
function marks(){$$('[data-save]').forEach(b=>{const on=list.includes(b.dataset.save);b.setAttribute('aria-pressed',on);if('txt' in b.dataset)b.textContent=on?'Saved to shortlist':'Save to shortlist'})}
function paint(){
  $$('.count').forEach(c=>{c.textContent=list.length;c.dataset.n=list.length});
  body.innerHTML=(list.length?list.map(i=>`<div class="item"><img src="images/${DATA[i].i[0]}.webp" alt=""><div><b>${DATA[i].n}</b><span>${DATA[i].k}</span></div><button type="button" data-rm="${i}" aria-label="Remove ${DATA[i].n}">Remove</button></div>`).join(''):'<p>Nothing saved yet. Save the projects you like and we will use them as a starting point for your brief.</p>')
   +`<h3>${list.length?'You may also like':'Good places to start'}</h3><div class="sugs">${like().map(i=>`<div class="sug"><div><img src="images/${DATA[i].i[1]}.webp" alt=""><button class="save" type="button" data-add="${i}" aria-label="Save ${DATA[i].n}">${ICON}</button></div><b>${DATA[i].n}</b><span>${DATA[i].k}</span></div>`).join('')}</div>`;
  $('.d-foot .btn span').textContent=list.length?'Send with my enquiry':'Discuss your project';
  const w=$('.with');w.hidden=!list.length;w.textContent='Projects you like: '+list.map(i=>DATA[i].n).join(', ');
  marks();try{localStorage.setItem(KEY,JSON.stringify(list))}catch(e){}
}
const toggle=i=>{list=list.includes(i)?list.filter(x=>x!==i):[...list,i];paint()};
function draw(o){if(o)back=document.activeElement;drawer.classList.toggle('on',o);veil.classList.toggle('on',o);document.body.classList.toggle('lock',o);if(o)setTimeout(()=>$('.x',drawer).focus(),60);else if(back)back.focus({preventScroll:true})}
$$('[data-drawer]').forEach(b=>b.onclick=()=>draw(true));$('.x',drawer).onclick=veil.onclick=()=>draw(false);
body.onclick=e=>{const b=e.target.closest('[data-rm],[data-add]');if(!b)return;toggle(b.dataset.rm||b.dataset.add);$('.x',drawer).focus()};
$('.d-foot .btn').onclick=()=>{back=null;draw(false)};
drawer.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=$$('button,a',drawer),a=f[0],n=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();n.focus()}else if(!e.shiftKey&&document.activeElement===n){e.preventDefault();a.focus()}});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(drawer.classList.contains('on'))draw(false);else if(mnav.classList.contains('on'))menu(false)});

/* Save and open buttons, anywhere on the page */
document.addEventListener('click',e=>{const s=e.target.closest('[data-save]'),o=e.target.closest('[data-open]');
  if(s){const id=s.dataset.save,add=!list.includes(id);toggle(id);if(add&&list.length===1&&!pd.open)draw(true)}else if(o)open_(o.dataset.open)});
function open_(id){const d=DATA[id];
  pd.innerHTML=`<div class="pd"><div class="pd-g" tabindex="0" role="group" aria-label="Photographs">${d.i.map((s,i)=>`<img src="images/${s}.webp" alt="${d.n}, view ${i+1}">`).join('')}</div>
  <div class="pd-t"><button class="x" type="button" aria-label="Close project">${CLOSE}</button><h2 id="pdh">${d.n}</h2><p class="where">${d.k}, ${d.p}</p><p class="desc">${d.d}</p><p class="credit">${d.cr}</p>
  <div class="pd-a"><a class="btn" href="#contact">Plan something similar</a><button class="btn ghost" type="button" data-save="${id}" data-txt></button></div></div></div>`;
  $('.x',pd).onclick=()=>pd.close();$('a.btn',pd).onclick=()=>{if(!list.includes(id))toggle(id);pd.close()};marks();document.body.classList.add('lock');pd.showModal()}
pd.addEventListener('close',()=>document.body.classList.remove('lock'));pd.addEventListener('click',e=>{if(e.target===pd)pd.close()});

/* Enquiry: opens the visitor's email app with everything filled in */
const form=$('#form'),err=$('.err'),F=form.elements;
$$('[data-type]').forEach(a=>a.addEventListener('click',()=>{F.type.value=a.dataset.type}));
form.oninput=e=>{err.textContent='';e.target.removeAttribute('aria-invalid')};
form.onsubmit=e=>{e.preventDefault();const bn=!F.name.value.trim(),be=!/^\S+@\S+\.\S+$/.test(F.email.value.trim());F.name.setAttribute('aria-invalid',bn);F.email.setAttribute('aria-invalid',be);err.classList.toggle('ok',!bn&&!be);
  if(bn||be){err.textContent=bn?'Add your name so we know who to ask for.':'Check your email address so we can reply.';(bn?F.name:F.email).focus();return}
  const t=`Name: ${F.name.value.trim()}\nEmail: ${F.email.value.trim()}\nService: ${F.type.value}\nLocation: ${F.where.value}\n${list.length?'Projects I like: '+list.map(i=>DATA[i].n).join(', ')+'\n':''}\n${F.msg.value.trim()}`;
  err.textContent='Your email app should open with this filled in. If it does not, write to info@ocarchitects.ie.';
  location.href=`mailto:info@ocarchitects.ie?subject=${encodeURIComponent('New project enquiry: '+F.type.value)}&body=${encodeURIComponent(t)}`};
paint();
