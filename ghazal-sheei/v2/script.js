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
 ['.hero','A clear view, and one sentence','The page is white and quiet so the city does the talking. Visitors finish one sentence about their plan, which feels like talking and not like a form. Their answers are already filled in when booking opens.'],
 ['#about','You, right after the hero','Your portrait stands in the middle with your story on one side and your three promises on the other. People choose an agent they trust, so they meet you before any house.'],
 ['#route','Neighborhoods on a real route','Tap a name to see the homes you find there and where it sits on Sunset Boulevard. The text describes homes, never who lives there, which keeps the wording in line with fair housing rules.'],
 ['#homes','Large photos you can swipe','Photos sell homes, so they get the most space. Saving is easier than filling in a form, and the shortlist turns three saved homes into one tour request.'],
 ['#sell','One big number for sellers','Sellers want to know what they will keep. The number is the largest thing on the page, it moves as they drag, and it includes the LA mansion tax. The button then offers the exact figure.'],
 ['#how','What happens next','Not knowing what comes after the call stops people from calling. Four plain rows remove that doubt, with separate versions for buyers and sellers.'],
 ['#reviews','One review at a time','A single large quote gets read. A wall of small ones gets skipped.'],
 ['#questions','Real questions, direct answers','These are written the way people type them into Google or ChatGPT. The answer comes first, and the code behind it helps search and AI tools read it.'],
 ['#talk','Four windows, four choices','The view from the top comes back at night, and each window is a button. One tap feels small, and the form then asks only what fits that choice.']];

/* dialogs */
let lastFocus;
const open=id=>{const d=$('#'+id);$$('dialog[open]').forEach(o=>o!==d&&o.close());if(!d.open){lastFocus=document.activeElement;d.showModal();document.documentElement.style.overflow='hidden'}};
$$('dialog').forEach(d=>{d.addEventListener('close',()=>{if(!$('dialog[open]')){document.documentElement.style.overflow='';}});d.addEventListener('click',e=>{if(e.target===d)d.close();if(e.target.closest('[data-close]'))d.close()})});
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

/* hero sentence */
const say=$('[data-say]'),se=say.elements,rule=document.createElement('span');rule.style.cssText='position:absolute;visibility:hidden;white-space:pre;left:0;top:0';say.append(rule);
const fit=()=>$$('select',say).forEach(s=>{if(!s.offsetParent)return;rule.style.font=getComputedStyle(s).font;rule.style.letterSpacing=getComputedStyle(s).letterSpacing;rule.textContent=s.selectedOptions[0].textContent;s.style.width=Math.min(rule.offsetWidth+38,say.clientWidth)+'px'});
const LAB={buy:'Start my home search',sell:'Get my home value',both:'Plan my move'};
se.goal.onchange=()=>{const g=se.goal.value;$$('[data-g]').forEach(x=>x.hidden=x.dataset.g!==g);$('[data-go-label]').textContent=LAB[g];fit()};
say.addEventListener('change',fit);addEventListener('resize',fit);fit();document.fonts&&document.fonts.ready.then(fit);
say.addEventListener('submit',e=>{e.preventDefault();const g=se.goal.value;
 book(g,g==='buy'?{area:se.area.value,budget:se.budget.value,skip:true}:g==='sell'?{address:se.address.value,when:se.when.value,skip:!!se.address.value}:{address:se.address2.value,area:se.area2.value,skip:!!se.address2.value})});
/* window */
const win=$('[data-window]'),SRC={day:'../img/hero-day.webp',golden:'../img/hero-golden.webp',night:'../img/hero-night.webp'};let skyNow='golden';
$$('[data-set]').forEach(b=>b.onclick=()=>{const k=b.dataset.set;if(k===skyNow)return;skyNow=k;$$('[data-set]').forEach(x=>x.setAttribute('aria-pressed',x===b));
 const pre=new Image();pre.onload=()=>{if(skyNow!==k)return;$$('.pane',win).forEach((p,i)=>{const n=new Image();n.alt='';n.src=SRC[k];p.append(n);const done=()=>{while(p.children.length>1&&p.firstChild!==n)p.firstChild.remove()};
  if(calm)done();else n.animate([{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0)'}],{duration:850,delay:i*90,easing:'cubic-bezier(.7,0,.15,1)',fill:'backwards'}).onfinish=done})};pre.src=SRC[k]});

/* homes + shortlist */
let ids=store.get().filter(i=>HOMES.some(h=>h.id===i));const saved=()=>HOMES.filter(h=>ids.includes(h.id));let filt='all';
function grid(){const L=HOMES.filter(h=>filt==='all'||h.t===filt||(filt==='u2'&&h.p<2e6));
 $('[data-grid]').innerHTML=L.map(h=>`<article class="home"><div class="ph"><img src="../img/${h.id.replace(/h([2-5])/,'w$1')}.webp" alt="${h.alt}" loading="lazy" draggable="false"><button class="save" type="button" data-save="${h.id}" aria-pressed="${ids.includes(h.id)}" aria-label="Save ${h.n}">${ids.includes(h.id)?'Saved':'Save'}</button></div><div class="hi"><h3>${h.n}</h3><p class="pr">${usd(h.p)}</p><p>${h.a}. ${h.d}</p><button class="link" type="button" data-book="buy" data-home="${h.id}" aria-label="Ask to see ${h.n}">Ask to see it</button></div></article>`).join('');$('[data-grid]').scrollLeft=0;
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
 Object.keys(s).forEach(k=>$(`[data-b=${k}]`).style.flexBasis=Math.max(0,s[k]/p*100)+'%');
 $('[data-lines]').innerHTML=[['loan','Mortgage payoff'],['fee','Agent fees'],['tax',la&&ula(p)?'Transfer tax with Measure ULA':'Transfer tax'],['other','Escrow and title']].map(([k,l])=>`<li><i data-k="${k}"></i>${l}<b>${usd(s[k])}</b></li>`).join('');
 const u=$('[data-ula]');let m='';
 if(s.net<0)m='At this price the sale would not cover the mortgage and costs. Let\'s talk before you list.';
 else if(la&&ula(p)){const cut=p>10.9e6?10.9e6:5.4e6,alt=sums(cut,loan,fee,true).net;m=`Measure ULA adds ${usd(p*ula(p))} here.`+(alt>s.net?` Selling at ${usd(cut)} would leave you with ${usd(alt-s.net)} more, so the asking price really matters.`:'')}
 else if(!la&&p>5.4e6)m=`No Measure ULA here. The same sale inside the City of Los Angeles would cost ${usd(p*ula(p))} more.`;
 u.hidden=!m;u.textContent=m}
$('[data-calc]').addEventListener('input',run);$('[data-calc]').addEventListener('submit',e=>e.preventDefault());run();

/* steps + notes */
const steps=w=>{$('[data-steps]').innerHTML=STEPS[w].map(s=>`<li><span>${s[0]}</span><h3>${s[1]}</h3><p>${s[2]}</p></li>`).join('');$$('[data-way]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.way===w))};
$$('[data-way]').forEach(b=>b.onclick=()=>steps(b.dataset.way));steps('buy');
$('[data-notes]').innerHTML=NOTES.map(n=>`<li><button type="button" data-to="${n[0]}"><strong>${n[1]}</strong><span>${n[2]}</span></button></li>`).join('');
$('[data-notes]').onclick=e=>{const b=e.target.closest('[data-to]');if(!b)return;$('#notes').close();requestAnimationFrame(()=>$(b.dataset.to).scrollIntoView())};
if(new URLSearchParams(location.search).get('notes')==='1')open('notes');

/* neighborhoods */
const area=i=>{$$('.areas li').forEach((l,k)=>{l.classList.toggle('on',k===i);$('h3 button',l).setAttribute('aria-expanded',k===i)});$$('[data-ill]').forEach((s,k)=>{const on=k===i;if(on&&!s.classList.contains('on')&&!calm){$('.frame').append(s);s.animate([{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0)'}],{duration:750,easing:'cubic-bezier(.7,0,.15,1)'})}});
 setTimeout(()=>$$('[data-ill]').forEach(s=>s.classList.toggle('on',+s.dataset.ill===i)),0);$$('[data-dot]').forEach(d=>d.classList.toggle('on',+d.dataset.dot===i))};
$$('[data-area-i]').forEach(b=>b.onclick=()=>{area(+b.dataset.areaI);if(innerWidth<=1000)setTimeout(()=>{const d=b.getBoundingClientRect().top-$('.view').getBoundingClientRect().bottom;if(d<0)scrollBy({top:d-4,behavior:calm?'auto':'smooth'})},calm?0:540)});$$('[data-dot]').forEach(d=>d.onclick=()=>area(+d.dataset.dot));
/* homes rail */
const rl=$('[data-grid]');$$('[data-slide]').forEach(b=>b.onclick=()=>{const c=$('.home',rl);c&&rl.scrollBy({left:b.dataset.slide*(c.offsetWidth+16),behavior:calm?'auto':'smooth'})});
const ends=()=>{$('[data-slide="-1"]').disabled=rl.scrollLeft<8;$('[data-slide="1"]').disabled=rl.scrollLeft>rl.scrollWidth-rl.clientWidth-8};rl.addEventListener('scroll',ends,{passive:true});new MutationObserver(ends).observe(rl,{childList:true});addEventListener('load',ends);ends();
{let x0=null,s0,mv;rl.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.target.closest('button'))return;x0=e.clientX;s0=rl.scrollLeft;mv=0});addEventListener('pointermove',e=>{if(x0===null)return;mv=e.clientX-x0;if(Math.abs(mv)>4)rl.classList.add('drag');rl.scrollLeft=s0-mv});addEventListener('pointerup',()=>{if(x0===null)return;x0=null;rl.classList.remove('drag')})}
/* reviews */
const qs=$$('.qs blockquote');let qi=0;$$('[data-q]').forEach(b=>b.onclick=()=>{qi=(qi+ +b.dataset.q+qs.length)%qs.length;qs.forEach((q,i)=>q.classList.toggle('on',i===qi))});
/* phone bar + motion */
const mob=$('.mob'),onS=()=>{mob.classList.toggle('off',scrollY<innerHeight*.8);$('.head').classList.toggle('line',scrollY>10);
 if(!calm){const t=Math.min(1,scrollY/(innerHeight*.45));win.style.setProperty('--open',t)}};addEventListener('scroll',onS,{passive:true});onS();
if(window.gsap&&window.ScrollTrigger&&!calm){gsap.registerPlugin(ScrollTrigger);
 gsap.from('.hero .ln>span',{yPercent:105,duration:1.1,ease:'power4.out',stagger:.1});gsap.from('.hero-t>p,.say',{opacity:0,y:20,duration:.9,delay:.35,ease:'power3.out'});
 gsap.from('.hero .pane',{clipPath:i=>i%2?'inset(100% 0 0 0)':'inset(0 0 100% 0)',duration:1.3,ease:'power4.inOut',stagger:.07,clearProps:'clipPath'});
 gsap.fromTo('.about figure img',{yPercent:-9},{yPercent:0,ease:'none',scrollTrigger:{trigger:'.about figure',scrub:true}})}
})();
