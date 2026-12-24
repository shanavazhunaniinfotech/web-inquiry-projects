const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const DATA=JSON.parse($('#data').textContent);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const small=matchMedia('(max-width:640px)');
const ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h12v17l-6-4.6-6 4.6z"/></svg>';
const CLOSE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';

/* Header */
const top_=$('#top'),bar=$('.bar'),enq=$('#enquiry');
const onScroll=()=>{const y=scrollY;top_.classList.toggle('solid',y>innerHeight*.75);
  bar.classList.toggle('on',y>innerHeight*.8&&enq.getBoundingClientRect().top>innerHeight*.6)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
const mnav=$('#mnav');
const menu=o=>{mnav.classList.toggle('on',o);document.body.classList.toggle('lock',o);(o?$('.x',mnav):$('.menu-btn')).focus()};
$('.menu-btn').onclick=()=>menu(true);$('.x',mnav).onclick=()=>menu(false);
$$('a',mnav).forEach(a=>a.addEventListener('click',()=>{mnav.classList.remove('on');document.body.classList.remove('lock')}));

/* Hero louvre: a wall of fins that turns to reveal the next project */
const hero=$('.hero'),louvre=$('.louvre'),himg=$('#heroimg'),picks=$$('.picker button');
let cur='cypress',busy=false,queued=null,timer;
const src=n=>`images/hero-${n}${small.matches?'-m':''}.webp`;
const load=u=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=u});
const cover=(i,w,h)=>{const s=Math.max(w/i.naturalWidth,h/i.naturalHeight),W=i.naturalWidth*s,H=i.naturalHeight*s;return{W,H,x:(w-W)/2,y:(h-H)*.45}};
function fins(front,back){
  const w=hero.clientWidth,h=hero.clientHeight,n=small.matches?7:14,fw=w/n;
  louvre.className='louvre';louvre.innerHTML='';
  for(let k=0;k<n;k++){const f=document.createElement('div');f.className='fin';f.style.setProperty('--i',k);
    [front,back].forEach(im=>{const s=document.createElement('i');if(!im)s.className='blank';else{const c=cover(im,w,h);
      s.style.backgroundImage=`url("${im.src}")`;s.style.backgroundSize=`${c.W}px ${c.H}px`;s.style.backgroundPosition=`${c.x-k*fw+.5}px ${c.y}px`}f.append(s)});
    louvre.append(f)}
  return 1150+n*48;
}
function turn(front,back,n){
  const ms=fins(front,back);busy=true;
  louvre.offsetWidth;requestAnimationFrame(()=>requestAnimationFrame(()=>louvre.classList.add('turn')));
  setTimeout(()=>{louvre.innerHTML='';busy=false;if(queued&&queued!==cur){const q=queued;queued=null;show(q)}},ms+60);
}
function setBase(n){$('.hero source').srcset=`images/hero-${n}-m.webp`;himg.src=`images/hero-${n}.webp`;himg.alt=`${DATA[n].n}, ${DATA[n].k.toLowerCase()} by OC Architects`}
async function show(n){
  if(n===cur)return;if(busy){queued=n;return}
  busy=true;
  try{const[a,b]=await Promise.all([load(src(cur)),load(src(n))]);
    cur=n;picks.forEach(p=>p.setAttribute('aria-pressed',p.dataset.h===n));
    if(calm){setBase(n);busy=false;return}
    turn(a,b,n);setTimeout(()=>setBase(n),60);
  }catch(e){busy=false}
}
const auto=()=>{clearInterval(timer);if(!calm)timer=setInterval(()=>{if(document.hidden||scrollY>innerHeight*.6||hero.contains(document.activeElement))return;const i=picks.findIndex(p=>p.dataset.h===cur);show(picks[(i+1)%picks.length].dataset.h)},7000)};
picks.forEach(p=>p.onclick=()=>{show(p.dataset.h);clearInterval(timer)});
if(!calm){fins(null,null);busy=true;load(src('cypress')).then(i=>turn(null,i)).catch(()=>{louvre.innerHTML='';busy=false}).finally(auto)}

/* Planner */
const pics=$$('.plan-pic img'),routes=$$('.route');
const route=i=>{if(routes[i].classList.contains('on'))return;routes.forEach((r,k)=>r.classList.toggle('on',k===i));
  pics.forEach((p,k)=>{const on=p.classList.contains('on');p.classList.toggle('was',on);p.classList.toggle('on',k===i)})};
routes.forEach((r,i)=>{r.onmouseenter=()=>route(i);const a=$('a',r);a.onfocus=()=>route(i);
  a.onclick=()=>{const c=$(`input[name=type][value="${a.dataset.type}"]`);c.checked=true;step(1)}});

/* Tree house rail */
const rail=$('.rail');
$$('.arrows button').forEach(b=>b.onclick=()=>rail.scrollBy({left:b.dataset.d*rail.clientWidth*.7,behavior:calm?'auto':'smooth'}));
let sx=null,sl;
rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;sx=e.clientX;sl=rail.scrollLeft;rail.classList.add('drag')});
addEventListener('pointermove',e=>{if(sx!==null)rail.scrollLeft=sl-(e.clientX-sx)});
addEventListener('pointerup',()=>{sx=null;rail.classList.remove('drag')});

/* Project grid */
const cards=$$('.card');
const rows={1:[12],2:[7,5],3:[4,4,4],4:[7,5,5,7]};
function layout(n){let o=[],flip=false,three=false;while(n>0){let t=n===4?4:n===1?1:n===2?2:three?3:2;let r=[...rows[t]];if(t===2&&flip)r.reverse();if(t===2)flip=!flip;o.push(...r);n-=t;three=!three}return o}
const full=()=>$('.grid').classList.remove('short');
$('.more').onclick=()=>{const c=cards[6];full();$('.open',c).focus({preventScroll:true})};
$$('.filters button').forEach(b=>b.onclick=()=>{full();$$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const v=cards.filter(c=>{const s=b.dataset.f==='all'||c.dataset.f===b.dataset.f;c.hidden=!s;return s});
  layout(v.length).forEach((s,i)=>v[i].style.setProperty('--s',s));});
layout(cards.length).forEach((s,i)=>cards[i].style.setProperty('--s',s));

/* Shortlist drawer */
const KEY='oc-shortlist';let list=[];
try{list=(JSON.parse(localStorage.getItem(KEY))||[]).filter(i=>DATA[i])}catch(e){}
const drawer=$('.drawer'),veil=$('.veil'),body=$('.d-body');let last;
const near=()=>{const kinds=list.map(i=>DATA[i].f);return Object.keys(DATA).filter(i=>!list.includes(i)).sort((a,b)=>kinds.includes(DATA[b].f)-kinds.includes(DATA[a].f)).slice(0,4)};
function paint(){
  $$('.count').forEach(c=>{c.textContent=list.length;c.dataset.n=list.length});
  $$('.card').forEach(c=>{const on=list.includes(c.dataset.id),s=$('.save',c);s.setAttribute('aria-pressed',on)});
  body.innerHTML=(list.length?list.map(i=>`<div class="item"><img src="images/${i}-1.webp" alt=""><div><b>${DATA[i].n}</b><span>${DATA[i].k}</span></div><button type="button" data-rm="${i}" aria-label="Remove ${DATA[i].n}">Remove</button></div>`).join(''):'<p>Nothing saved yet. Save the projects you like and we will use them as a starting point for your brief.</p>')
   +`<h3>${list.length?'You may also like':'Good places to start'}</h3><div class="sugs">${near().map(i=>`<div class="sug"><div><img src="images/${i}-${i==='ailesbury'?1:2}.webp" alt=""><button class="save" type="button" data-add="${i}" aria-label="Save ${DATA[i].n}">${ICON}</button></div><b>${DATA[i].n}</b><span>${DATA[i].k}</span></div>`).join('')}</div>`;
  $('.d-foot .btn span').textContent=list.length?'Send with my enquiry':'Start your project';
  const w=$('.with');w.hidden=!list.length;w.textContent='Sending with your shortlist: '+list.map(i=>DATA[i].n).join(', ');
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
drawer.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=$$('button,a',drawer),a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(drawer.classList.contains('on'))draw(false);else if(mnav.classList.contains('on'))menu(false)});
$$('.card .save').forEach(b=>b.onclick=()=>{const id=b.parentElement.dataset.id,add=!list.includes(id);toggle(id);if(add&&list.length===1)draw(true)});

/* Project dialog */
const pd=$('#pd');
$$('.card .open').forEach(b=>b.onclick=()=>{const id=b.parentElement.dataset.id,d=DATA[id];
  pd.innerHTML=`<div class="pd"><div class="pd-g" tabindex="0" aria-label="Photographs">${Array.from({length:d.c},(_,i)=>`<img src="images/${id}-${i+1}.webp" alt="${d.n}, view ${i+1}">`).join('')}</div>
  <div class="pd-t"><button class="x" type="button" aria-label="Close project">${CLOSE}</button><h2 id="pdh">${d.n}</h2><p class="where">${d.k}, ${d.p}</p><p class="desc">${d.d}</p><p class="credit">${d.cr}</p>
  <div class="pd-a"><a class="btn" href="#enquiry">Plan something similar</a><button class="btn ghost" type="button" data-save="${id}"></button></div></div></div>`;
  $('.x',pd).onclick=()=>pd.close();$('[data-save]',pd).onclick=()=>toggle(id);
  $('a.btn',pd).onclick=()=>{if(!list.includes(id))toggle(id);pd.close()};
  paint();document.body.classList.add('lock');pd.showModal()});
pd.addEventListener('close',()=>document.body.classList.remove('lock'));
pd.addEventListener('click',e=>{if(e.target===pd)pd.close()});

/* Enquiry: three steps, then opens the visitor's email with the brief filled in */
const form=$('#form'),sets=$$('fieldset',form),err=$('.err',form),back=$('.back',form);let at=0;
function step(n){at=n;sets.forEach((s,i)=>s.hidden=i!==n);$$('.prog i').forEach((p,i)=>p.classList.toggle('on',i<=n));back.hidden=!n;err.textContent='';
  $('.fnav .btn span').textContent=n===2?'Send enquiry':'Continue'}
back.onclick=()=>step(at-1);
form.onsubmit=e=>{e.preventDefault();const f=new FormData(form);
  if(at===0){if(!f.get('type')){err.textContent='Choose the closest match to continue.';return}step(1);$('input',sets[1]).focus({preventScroll:true});return}
  if(at===1){if(!f.get('where')||!f.get('stage')){err.textContent='Choose a location and a stage to continue.';return}step(2);form.elements.name.focus({preventScroll:true});return}
  const nm=form.elements.name,em=form.elements.email,bn=!nm.value.trim(),be=!/^\S+@\S+\.\S+$/.test(em.value.trim());
  nm.setAttribute('aria-invalid',bn);em.setAttribute('aria-invalid',be);
  if(bn||be){err.textContent=bn?'Add your name so we know who to ask for.':'Check your email address so we can reply.';(bn?nm:em).focus();return}
  const t=[`Project: ${f.get('type')}`,`Location: ${f.get('where')}`,`Stage: ${f.get('stage')}`,list.length?`Projects I like: ${list.map(i=>DATA[i].n).join(', ')}`:'',f.get('msg'),'',f.get('name').trim(),f.get('phone'),f.get('email').trim()].filter((x,i)=>x||i===5).join('\n');
  err.style.color='inherit';err.textContent='Your email app should open with the brief filled in. If it does not, write to info@ocarchitects.ie.';
  location.href=`mailto:info@ocarchitects.ie?subject=${encodeURIComponent('New project enquiry: '+f.get('type'))}&body=${encodeURIComponent(t)}`};
paint();
