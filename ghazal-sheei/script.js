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
 ['.hero','Hero with one question','Visitors arrive with a plan: buy, sell or both. The box asks for it straight away and two small answers open the booking form already filled in. Your name, job and city are in plain text for Google and AI tools.'],
 ['#about','You, right after the hero','People choose an agent they trust, so they meet you before they see any house. Three promises answer the usual fears: being passed around, hidden costs and pressure.'],
 ['#route','The Sunset Boulevard drive','This is what people will remember and share. It shows local knowledge by the homes themselves, never by who lives there, which keeps the wording in line with fair housing rules. Each stop has its own button.'],
 ['#homes','Homes with a shortlist','Saving a home is easier than filling in a form. The shortlist opens on the side, suggests useful extras and turns three saved homes into one tour request.'],
 ['#sell','The seller calculator','Sellers want one number: what they will keep. This gives it before asking for contact details, and it includes the LA mansion tax. The button then offers the exact figure.'],
 ['#how','What happens next','Not knowing what comes after the call stops people from calling. Four short steps remove that doubt, with separate versions for buyers and sellers.'],
 ['#reviews','Reviews near the decision','By now the visitor is interested and wants proof. One strong story gets the most space, and two short ones support it.'],
 ['#questions','Real questions, direct answers','These are written the way people type them into Google or ChatGPT. The answer comes first, and the code behind it helps search and AI tools read it.'],
 ['#talk','An easy last step','Four buttons instead of a long form. One tap feels small, and the form then asks only what fits that choice. On phones, a booking bar stays in reach all the way.']];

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

/* hero */
const tabs=$$('[role=tab]');
const pick=t=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!on})};
tabs.forEach((t,i)=>{t.onclick=()=>pick(t);t.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){const n=tabs[(i+k+3)%3];pick(n);n.focus()}}});
$$('[data-ask]').forEach(a=>a.addEventListener('submit',e=>{e.preventDefault();const v=Object.fromEntries(new FormData(a));const full=a.dataset.ask==='buy'||v.address;book(a.dataset.ask,{...v,skip:!!full})}));
const sky=k=>{$$('.hero-bg img').forEach(i=>{const on=i.dataset.sky===k;if(on&&i.dataset.src){i.src=i.dataset.src;delete i.dataset.src}i.classList.toggle('on',on)});$$('[data-set]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.set===k))};
$$('[data-set]').forEach(b=>b.onclick=()=>sky(b.dataset.set));
const tick=()=>$('[data-clock]').textContent=new Date().toLocaleTimeString('en-US',{timeZone:'America/Los_Angeles',hour:'numeric',minute:'2-digit'})+' in Los Angeles';tick();setInterval(tick,2e4);

/* homes + shortlist */
let ids=store.get().filter(i=>HOMES.some(h=>h.id===i));const saved=()=>HOMES.filter(h=>ids.includes(h.id));let filt='all';
function grid(){const L=HOMES.filter(h=>filt==='all'||h.t===filt||(filt==='u2'&&h.p<2e6));
 $('[data-grid]').innerHTML=L.map((h,i)=>`<article class="home ${i===0&&(L.length%3===2||L.length===1)?'xl':''}"><div class="ph"><img src="img/${h.id}.webp" alt="${h.alt}" loading="lazy"><button class="save" type="button" data-save="${h.id}" aria-pressed="${ids.includes(h.id)}" aria-label="Save ${h.n}">${ids.includes(h.id)?'Saved':'Save'}</button></div><h3>${h.n}</h3><p class="pr">${usd(h.p)}</p><p>${h.a}. ${h.d}</p><button class="link" type="button" data-book="buy" data-home="${h.id}" aria-label="Ask to see ${h.n}">Ask to see it</button></article>`).join('');
 $('[data-none]').hidden=L.length>0;window.ScrollTrigger&&ScrollTrigger.refresh()}
function list(){const s=saved(),n=s.length;$('[data-count]').textContent=n;$('.saved').classList.toggle('has',n>0);
 $('[data-goal]').textContent=n===0?'Save three homes and see them all in one afternoon.':n<3?`Save ${3-n} more and see them all in one afternoon.`:'That is enough for one good afternoon of tours.';
 $('[data-goalbar]').style.width=Math.min(100,n/3*100)+'%';
 const rest=HOMES.filter(h=>!ids.includes(h.id)).slice(0,2);
 $('[data-saved]').innerHTML=s.map(h=>row(h,'Remove')).join('')+(n<3?`<div class="adds"><h3>${n?'You may also like':'Good ones to start with'}</h3>${rest.map(h=>row(h,'Save')).join('')}</div>`:'');
 $('[data-total]').textContent=n?`${n} home${n>1?'s':''}, from ${usd(Math.min(...s.map(h=>h.p)))} to ${usd(Math.max(...s.map(h=>h.p)))}`:'No homes saved yet';
 $$('[data-save]').forEach(b=>{if(b.closest('.home')){const on=ids.includes(b.dataset.save);b.setAttribute('aria-pressed',on);b.textContent=on?'Saved':'Save'}});store.set(ids)}
const row=(h,l)=>`<div class="it"><img src="img/${h.id}.webp" alt=""><div><h3>${h.n}</h3><p>${h.a}, ${usd(h.p)}</p></div><button class="link" type="button" data-save="${h.id}" aria-label="${l} ${h.n}">${l}</button></div>`;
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

/* header + mobile bar */
let ly=0;const head=$('.head'),mob=$('.mob'),route=$('.route');
const onS=()=>{const y=scrollY,r=route.getBoundingClientRect();const inR=r.top<60&&r.bottom>innerHeight*.5;document.body.classList.toggle('inroute',inR);head.classList.toggle('solid',y>innerHeight*.75);head.classList.toggle('away',inR||(y>ly+2&&y>innerHeight));if(y<ly-2&&!inR)head.classList.remove('away');ly=y;mob.classList.toggle('off',y<innerHeight*.6)};
addEventListener('scroll',onS,{passive:true});onS();

/* the drive */
const stage=$('.stage'),near=$('.near'),far=$('.far'),stops=$$('.stop'),rail=$$('[data-go]');
const nearN=near.cloneNode(true),farN=far.cloneNode(true);[nearN,farN].forEach(n=>n.classList.add('night'));far.after(farN);near.after(nearN);
const L=[$('.s2'),$('.s3'),$('.s4')],sun=$('.sun'),moon=$('.moon'),car=$('.car');let cur=-1,M={};
const measure=()=>{const h=near.getBoundingClientRect().height;M={k:h/360,vw:innerWidth,vh:stage.clientHeight,h};stage.style.setProperty('--cx',M.vw<701?'50%':'62%')};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
function drive(p){const raw=p*5,i=Math.min(4,Math.floor(raw)),fr=cl((raw-i-.2)/.6),pos=i+fr*fr*(3-2*fr),q=pos/5;
 const cx=M.vw*(M.vw<701?.5:.62),x=cx-((pos+1)*900+450)*M.k,fx=-q*(3600*M.k-M.vw);
 near.style.transform=nearN.style.transform=`translate3d(${x}px,0,0)`;far.style.transform=farN.style.transform=`translate3d(${Math.min(0,fx)}px,0,0)`;
 L[0].style.opacity=cl((q-.15)/.25);L[1].style.opacity=cl((q-.45)/.2);L[2].style.opacity=cl((q-.7)/.2);
 nearN.style.opacity=farN.style.opacity=cl((q-.5)/.35);
 sun.style.transform=`translate3d(${M.vw*(.72+q*.16)}px,${M.vh*(M.vw<701?.36+q*q*.8:.2+q*q*.95)}px,0)`;sun.style.background=q>.35?'#ffd08a':'#fff3cf';
 moon.style.transform=`translate3d(${M.vw*.9}px,${M.vh*(1-cl((q-.72)/.28)*(M.vw<701?.62:.82))}px,0)`;
 stage.classList.toggle('dark',q>.55);
 const n=Math.round(pos);if(n!==cur){cur=n;stops.forEach((s,j)=>s.classList.toggle('on',j===n));rail.forEach((b,j)=>b.setAttribute('aria-current',j===n));const b=rail[n],r=b.parentNode;r.scrollTo({left:b.offsetLeft-r.offsetLeft-20,behavior:calm?'auto':'smooth'})}}
const prog=()=>cl(-route.getBoundingClientRect().top/(route.offsetHeight-innerHeight));
measure();drive(prog());
addEventListener('resize',()=>{measure();drive(prog())});
rail.forEach((b,i)=>b.onclick=()=>scrollTo({top:route.offsetTop+(route.offsetHeight-innerHeight)*i/5,behavior:calm?'auto':'smooth'}));
if(window.gsap&&window.ScrollTrigger&&!calm){gsap.registerPlugin(ScrollTrigger);const o={p:0};
 gsap.to(o,{p:1,ease:'none',onUpdate:()=>drive(o.p),scrollTrigger:{trigger:route,start:'top top',end:'bottom bottom',scrub:.5}});
 ScrollTrigger.addEventListener('refresh',()=>measure());
 gsap.from('.ln>span',{yPercent:105,duration:1.2,ease:'power4.out',stagger:.12});gsap.from('.hero-t>p,.sky,.ask',{y:26,opacity:0,duration:1,ease:'power3.out',stagger:.1,delay:.35});
 if(innerWidth>700)gsap.to('.hero-bg',{yPercent:4,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
 gsap.to('.about img',{yPercent:-10,ease:'none',scrollTrigger:{trigger:'.about',scrub:true}});
 gsap.from('.foot-n',{yPercent:35,ease:'none',scrollTrigger:{trigger:'.foot',start:'top bottom',end:'top 45%',scrub:true}});
}else addEventListener('scroll',()=>drive(prog()),{passive:true});
})();
