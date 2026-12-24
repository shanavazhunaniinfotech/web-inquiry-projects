const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const DATA=JSON.parse($('#data').textContent),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:760px)');
const ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h12v17l-6-4.6-6 4.6z"/></svg>';
const CLOSE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';

/* Header sticks after the hero; the menu marks the current section */
const head=$('#top'),nav=$$('.top nav>a,.top .dd>a'),secs=[['#contact',4],['#studio',1],['#testimonials',3],['#projects',2]];let tick=false;
function frame(){tick=false;head.classList.toggle('fix',scrollY>innerHeight*.75);
  let on=0;const y=innerHeight*.4;for(const[s,i]of secs)if($(s).getBoundingClientRect().top<y){on=i;break}
  nav.forEach((n,i)=>n.classList.toggle('on',i===on))}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});frame();

/* Menu */
const mnav=$('#mnav'),menu=o=>{mnav.classList.toggle('on',o);document.body.classList.toggle('lock',o);(o?$('.x',mnav):$('.menu-btn')).focus()};
$('.menu-btn').onclick=()=>menu(true);$('.x',mnav).onclick=()=>menu(false);
$$('a',mnav).forEach(a=>a.addEventListener('click',()=>{mnav.classList.remove('on');document.body.classList.remove('lock')}));

/* Announcement bar: messages roll every six seconds, with a pause button */
const ann=$('.ann'),am=$$('.amsg li'),ap=$('.apause');let an=0,off=calm;
const say=i=>{am.forEach((m,k)=>{m.classList.toggle('out',k===an&&k!==i);m.classList.toggle('on',k===i)});an=i;ap.classList.remove('run');void ap.offsetWidth;if(!off)ap.classList.add('run')};
$('.rg',ap).addEventListener('animationend',()=>say((an+1)%am.length));
ap.onclick=()=>{off=!off;ap.setAttribute('aria-pressed',off);off?ap.classList.remove('run'):say(an)};
['mouseenter','focusin'].forEach(t=>ann.addEventListener(t,()=>ann.classList.add('held')));['mouseleave','focusout'].forEach(t=>ann.addEventListener(t,()=>ann.classList.remove('held')));
$('.ax').onclick=()=>{ann.remove();document.body.classList.add('noann')};say(0);

/* Trust bar pause */
const sp=$('.spause');sp.onclick=()=>sp.setAttribute('aria-pressed',$('.street').classList.toggle('stop'));

/* Things that wake up when they come into view */
const wake=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');wake.unobserve(x.target)}}),{threshold:.35});$$('.mapc,.night').forEach(x=>wake.observe(x));

/* Services: one door open at a time */
const doors=$$('.door'),fine=matchMedia('(hover:hover) and (min-width:1001px)');let ht;
const openDoor=d=>doors.forEach(x=>{const o=x===d;x.classList.toggle('on',o);$('.dh',x).setAttribute('aria-expanded',o)});
doors.forEach(d=>{$('.dh',d).onclick=()=>openDoor(d);d.addEventListener('mouseenter',()=>{if(fine.matches)ht=setTimeout(()=>openDoor(d),140)});d.addEventListener('mouseleave',()=>clearTimeout(ht))});

/* Featured projects */
const show=$('.show'),sl=$$('.show li');let sn=0;
function stage(i){const N=sl.length,was=sn;sn=(i+N)%N;sl.forEach((l,k)=>{const p=(k-sn+N)%N;l.dataset.p=k===was&&was!==sn?-1:p;$$('.shi button',l).forEach(b=>b.tabIndex=p?-1:0);$('.pick',l).tabIndex=p>0&&p<4?0:-1});$('.shb i').style.transform=`scaleX(${(sn+1)/N})`;$('.shn').textContent=`${sn+1} / ${N}`}
stage(0);$$('.arw',show).forEach(a=>a.onclick=()=>stage(sn+ +a.dataset.d));$$('.pick',show).forEach((b,i)=>b.onclick=()=>{stage(i);$('.arw[data-d="1"]',show).focus({preventScroll:true})});
const swipe=(el,fn)=>{let x=null,y=0;el.addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY});el.addEventListener('pointerup',e=>{if(x===null)return;const d=e.clientX-x;if(Math.abs(d)>50&&Math.abs(d)>Math.abs(e.clientY-y))fn(d<0?1:-1);x=null});el.addEventListener('pointercancel',()=>x=null)};
show.style.touchAction='pan-y';show.addEventListener('dragstart',e=>e.preventDefault());swipe(show,d=>stage(sn+d));

/* Process: the drawing follows the step you are reading */
const site=$('.site'),st=$$('.bsteps li');
const build=n=>{site.dataset.step=n;$$('.house g[data-a]').forEach(g=>g.classList.toggle('on',+g.dataset.a<=n&&n<=+g.dataset.b));$('.blab b').textContent='0'+n;$('.blab span').textContent=$('h3',st[n-1]).textContent;st.forEach((s,i)=>s.classList.toggle('on',i===n-1))};
build(1);const seeStep=()=>{const y=innerHeight*(small.matches?.66:.5);let n=1;st.forEach((s,i)=>{if(s.getBoundingClientRect().top<y)n=i+1});if(+site.dataset.step!==n)build(n)};
addEventListener('scroll',()=>requestAnimationFrame(seeStep),{passive:true});

/* Case study: each point shows its own photograph */
const cf=$$('.cz figure'),cb=$$('.cbs button');cb.forEach((b,i)=>b.onclick=()=>{cb.forEach((x,k)=>{x.classList.toggle('on',k===i);x.setAttribute('aria-pressed',k===i)});cf.forEach((f,k)=>f.classList.toggle('on',k===i));if(innerWidth<1181)$('.cz').scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})});

/* Reviews: a stack of cards */
const deck=$$('.deck li');let dn=0,busy=false;const lay=()=>deck.forEach((l,k)=>{const p=(k-dn+deck.length)%deck.length;l.dataset.k=p;l.toggleAttribute('inert',p>0)});lay();
const deal=d=>{if(busy)return;busy=true;const top=deck[dn];if(d>0){top.classList.add('go');setTimeout(()=>{dn=(dn+1)%deck.length;lay();top.classList.remove('go');busy=false},calm?0:380)}else{dn=(dn-1+deck.length)%deck.length;lay();setTimeout(()=>busy=false,300)}};
$$('.tct .arw').forEach(a=>a.onclick=()=>deal(+a.dataset.d));swipe($('.deck'),deal);

/* Offices light up on the map */
$$('.ofc').forEach(o=>{const m=$(`.mp[data-o="${o.dataset.o}"]`);['mouseenter','focusin'].forEach(t=>o.addEventListener(t,()=>m.classList.add('on')));['mouseleave','focusout'].forEach(t=>o.addEventListener(t,()=>m.classList.remove('on')))});

/* Gallery filter */
const gal=$('.gal'),gi=$$('.gal li'),tabs=$$('.tabs button'),more=$('.more');let cat='all',all=false;
function filter(){const run=()=>{gi.forEach((g,k)=>g.hidden=cat==='all'?!all&&k>8:!g.dataset.c.split(' ').includes(cat));tabs.forEach(t=>t.setAttribute('aria-pressed',t.dataset.c===cat));$('span',more).textContent=all?'Show Fewer Projects':'View All Projects';more.hidden=cat!=='all';gal.classList.toggle('full',cat==='all'&&!all)};
  document.startViewTransition&&!calm&&!small.matches?document.startViewTransition(run):run()}
tabs.forEach(t=>t.onclick=()=>{cat=t.dataset.c;filter()});more.onclick=()=>{all=!all;filter()};
$$('[data-cat]').forEach(a=>a.addEventListener('click',()=>{cat=a.dataset.cat;filter()}));

/* Shortlist drawer */
const KEY='oc-shortlist';let list=[];try{list=(JSON.parse(localStorage.getItem(KEY))||[]).filter(i=>DATA[i])}catch(e){}
const drawer=$('.drawer'),veil=$('.veil'),body=$('.d-body'),pd=$('#pd');let back;
const like=()=>{const kinds=list.map(i=>DATA[i].f);return Object.keys(DATA).filter(i=>!list.includes(i)&&DATA[i].i.length>1).sort((a,b)=>kinds.includes(DATA[b].f)-kinds.includes(DATA[a].f)).slice(0,4)};
function marks(){$$('[data-save]').forEach(b=>{const on=list.includes(b.dataset.save);b.setAttribute('aria-pressed',on);if('txt' in b.dataset)b.textContent=on?'Saved to shortlist':'Save to shortlist'})}
function paint(){
  $$('.count').forEach(c=>{c.textContent=list.length;c.dataset.n=list.length});
  body.innerHTML=(list.length?list.map(i=>`<div class="item"><img src="images/${DATA[i].i[0]}.webp" alt=""><div><b>${DATA[i].n}</b><span>${DATA[i].k}</span></div><button type="button" data-rm="${i}" aria-label="Remove ${DATA[i].n}">Remove</button></div>`).join(''):'<p>Nothing saved yet. Save the projects you like and we will use them as a starting point for your brief.</p>')
   +`<h3>${list.length?'You may also like':'Good places to start'}</h3><div class="sugs">${like().map(i=>`<div class="sug"><div><img src="images/${DATA[i].i[1]}.webp" alt=""><button class="save" type="button" data-add="${i}" aria-label="Save ${DATA[i].n}">${ICON}</button></div><b>${DATA[i].n}</b><span>${DATA[i].k}</span></div>`).join('')}</div>`;
  $('.d-foot .btn span').textContent=list.length?'Send with my enquiry':'Discuss Your Project';
  const w=$('.with');w.hidden=!list.length;w.textContent='Projects you like: '+list.map(i=>DATA[i].n).join(', ');
  marks();try{localStorage.setItem(KEY,JSON.stringify(list))}catch(e){}
}
const toggle=i=>{list=list.includes(i)?list.filter(x=>x!==i):[...list,i];paint()};
function draw(o){if(o)back=document.activeElement;drawer.classList.toggle('on',o);veil.classList.toggle('on',o);document.body.classList.toggle('lock',o);if(o)setTimeout(()=>$('.x',drawer).focus(),60);else if(back)back.focus({preventScroll:true})}
$$('[data-drawer]').forEach(b=>b.onclick=()=>draw(true));$('.x',drawer).onclick=veil.onclick=()=>draw(false);
body.onclick=e=>{const b=e.target.closest('[data-rm],[data-add]');if(!b)return;toggle(b.dataset.rm||b.dataset.add);$('.x',drawer).focus()};

drawer.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=$$('button,a',drawer),a=f[0],n=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();n.focus()}else if(!e.shiftKey&&document.activeElement===n){e.preventDefault();a.focus()}});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(drawer.classList.contains('on'))draw(false);else if(mnav.classList.contains('on'))menu(false)});

/* Save and open buttons, anywhere on the page */
document.addEventListener('click',e=>{const s=e.target.closest('[data-save]'),o=e.target.closest('[data-open]'),q=e.target.closest('[data-enq]');
  if(q){e.preventDefault();ask(q.dataset.enq);return}
  if(s){const id=s.dataset.save,add=!list.includes(id);toggle(id);if(add&&list.length===1&&!pd.open)draw(true)}else if(o)open_(o.dataset.open)});
function open_(id){const d=DATA[id];
  pd.innerHTML=`<div class="pd"><div class="pd-g" tabindex="0" role="group" aria-label="Photographs">${d.i.map((s,i)=>`<img src="images/${s}.webp" alt="${d.n}, view ${i+1}">`).join('')}</div>
  <div class="pd-t"><button class="x" type="button" aria-label="Close project">${CLOSE}</button><h2 id="pdh">${d.n}</h2><p class="where">${d.k}, ${d.p}</p><p class="desc">${d.d}</p><p class="credit">${d.cr}</p>
  <div class="pd-a"><button class="btn" type="button" data-similar>Plan something similar</button><button class="btn ghost" type="button" data-save="${id}" data-txt></button></div></div></div>`;
  $('.x',pd).onclick=()=>pd.close();$('[data-similar]',pd).onclick=()=>{if(!list.includes(id))toggle(id);ask('')};marks();document.body.classList.add('lock');pd.showModal()}
pd.addEventListener('close',()=>document.body.classList.remove('lock'));pd.addEventListener('click',e=>{if(e.target===pd)pd.close()});

/* Enquiry form: opens the visitor's email app with everything filled in */
const ed=$('#ed'),form=$('#form'),err=$('.err'),F=form.elements,mail=(s,b)=>{location.href=`mailto:info@ocarchitects.ie?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}`};
function ask(type){if(drawer.classList.contains('on')){back=null;draw(false)}if(pd.open)pd.close();mnav.classList.remove('on');if(type)F.type.value=type;document.body.classList.add('lock');ed.showModal()}
ed.addEventListener('close',()=>document.body.classList.remove('lock'));$('.x',ed).onclick=()=>ed.close();ed.addEventListener('click',e=>{if(e.target===ed)ed.close()});
form.oninput=e=>{err.textContent='';e.target.removeAttribute('aria-invalid')};
const okMail=v=>/^\S+@\S+\.\S+$/.test(v.trim());
form.onsubmit=e=>{e.preventDefault();const bn=!F.name.value.trim(),be=!okMail(F.email.value);F.name.setAttribute('aria-invalid',bn);F.email.setAttribute('aria-invalid',be);err.classList.toggle('ok',!bn&&!be);
  if(bn||be){err.textContent=bn?'Add your name so we know who to ask for.':'Check your email address so we can reply.';(bn?F.name:F.email).focus();return}
  err.textContent='Your email app should open with this filled in. If it does not, write to info@ocarchitects.ie.';
  mail('New project enquiry: '+F.type.value,`Name: ${F.name.value.trim()}\nEmail: ${F.email.value.trim()}\nService: ${F.type.value}\nLocation: ${F.where.value}\n${list.length?'Projects I like: '+list.map(i=>DATA[i].n).join(', ')+'\n':''}\n${F.msg.value.trim()}`)};
/* The sentence in the contact section fills in the form */
$('.bf').onsubmit=e=>{e.preventDefault();const b=e.target.elements,t=n=>b[n].selectedOptions[0].textContent;F.where.value=b.b2.value;F.msg.value=`I am planning ${t('b1')} in ${t('b2')} and I would like to start ${t('b3')}.`;ask(b.b1.value.trim())};
$('.news').onsubmit=e=>{e.preventDefault();const v=e.target.elements.email.value,m=$('.nmsg');if(!okMail(v)){m.textContent='Check your email address.';return}m.textContent='Your email app should open to confirm.';mail('Newsletter sign-up','Please add '+v.trim()+' to the newsletter.')};
paint();
