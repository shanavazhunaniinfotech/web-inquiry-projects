/* Shared by every town page in both designs. Each page brings its own words and settings in #cfg. */
(() => {
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,C=JSON.parse($('#cfg').textContent);
document.documentElement.classList.add('js');
if(new URLSearchParams(location.search).has('clean'))document.body.classList.add('clean');
const beh=calm?'auto':'smooth';

/* ---------- Services and side cart (same saved plan as the homepage) ---------- */
const SV={
 permanent:{n:'Permanent lighting',d:'Roofline lights that stay up all year',i:'year-warm'},
 landscape:{n:'Landscape lighting',d:'Trees, garden beds and paths',i:'garden-palms'},
 christmas:{n:'Christmas lights',d:'Put up, taken down and stored for you',i:'brick-moon'},
 business:{n:'Business lighting',d:'Rooflines and signs seen from the road',i:'restaurant-roofline'},
 palms:{n:'Wrapped palms and trees',d:'Turns the front yard into the feature',i:'entry-palms'},
 path:{n:'Path and driveway lights',d:'Lights the way from the car to the door',i:'palms-pathway'},
 wreath:{n:'Lit wreaths',d:'A finishing touch for gables and doors',i:'gables-wreath'}};
Object.entries(C.sv).forEach(([k,v])=>Object.assign(SV[k],v));
const IMG=n=>`${C.base}images/${n}.webp`;
let plan={items:[],looks:[]};try{const p=JSON.parse(sessionStorage.bnPlan);if(Array.isArray(p.items)&&Array.isArray(p.looks))plan={items:p.items.filter(k=>SV[k]),looks:p.looks}}catch{}
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2200)};
const row=(k,up)=>`<div class="it"><img src="${IMG(SV[k].i)}" alt="" loading="lazy"><div><b>${SV[k].n}</b><small>${SV[k].d}</small></div><button type="button" class="${up?'up':''}" data-${up?'plus':'minus'}="${k}" aria-label="${up?'Add':'Remove'} ${SV[k].n}">${up?'Add':'Remove'}</button></div>`;
const draw=()=>{try{sessionStorage.bnPlan=JSON.stringify(plan)}catch{}
 const n=plan.items.length+plan.looks.length;$('#planCount').textContent=n;$('#planOpen').setAttribute('aria-label',`Open my lighting plan, ${n} saved`);
 $('#planItems').innerHTML=plan.items.length?'<h3>What you want lit</h3>'+plan.items.map(k=>row(k)).join(''):'<div class="empty"><h3>Nothing lit yet</h3><p>Add something below and build your plan from there.</p></div>';
 const ups=C.ups.filter(k=>!plan.items.includes(k)).slice(0,3);
 $('#planUp').innerHTML=ups.length?`<h3>${plan.items.length?'Goes well with it in':'Popular picks for'} ${C.town}</h3>`+ups.map(k=>row(k,1)).join(''):'';
 $$('.add').forEach(b=>{const on=plan.items.includes(b.dataset.add);b.classList.toggle('in',on);b.textContent=on?'In your plan':'Add to my plan'});
 $$('#svcOpts input').forEach(i=>i.checked=plan.items.includes(i.value))};
const put=k=>{if(!plan.items.includes(k)){plan.items.push(k);draw();const b=$('#planOpen');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}};
const drop=k=>{plan.items=plan.items.filter(x=>x!==k);draw()};
const openPlan=()=>{if(!$('#plan').open)$('#plan').showModal()};
$('#planOpen').onclick=openPlan;$$('[data-add]').forEach(b=>b.onclick=()=>{put(b.dataset.add);openPlan()});
$('#plan').addEventListener('click',e=>{const d=e.target.closest('button')?.dataset;if(!d)return;if(d.plus)put(d.plus);if(d.minus)drop(d.minus);if(d.plus||d.minus)$('#plan .x').focus()});
const goQuote=()=>$('#quote').scrollIntoView({behavior:beh});
$('#planGo').onclick=()=>{$('#plan').close();goQuote()};
$('#whyOpen').onclick=()=>$('#why').showModal();
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()}));

/* ---------- Real sunset time for this town ---------- */
const sunset=d=>{const n=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5),g=2*Math.PI/365*(n-.75),c=Math.cos,s=Math.sin,r=Math.PI/180;
 const eq=229.18*(.000075+.001868*c(g)-.032077*s(g)-.014615*c(2*g)-.040849*s(2*g)),de=.006918-.399912*c(g)+.070257*s(g)-.006758*c(2*g)+.000907*s(2*g)-.002697*c(3*g)+.00148*s(3*g);
 const ha=Math.acos(c(90.833*r)/(c(C.lat*r)*c(de))-Math.tan(C.lat*r)*Math.tan(de))/r,utc=720-4*(C.lon-ha)-eq;
 const at=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),18)),p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:C.tz,hour:'numeric',hourCycle:'h23',day:'numeric'}).formatToParts(at).map(x=>[x.type,x.value]));
 return Math.round(utc+(+p.hour-18)*60)};
const clock=m=>`${(Math.floor(m/60)+11)%12+1}:${String(m%60).padStart(2,'0')} pm`,now=new Date();

/* ---------- Dimmer: the same "Turn up the lights" as the homepage, timed to today's real sunset ---------- */
const hero=$('#hero'),drag=$('#drag'),set=sunset(now);
const setX=v=>{hero.style.setProperty('--v',v+'%');hero.style.setProperty('--lit',(v*1.25-12)+'%');const t=clock(set+Math.round(v*.45)-15);if($('#clock')){$('#clock').textContent=t;drag.setAttribute('aria-valuetext',t)}else hero.style.setProperty('--x',v+'%')};
let intro=0;const slide=!$('#clock'),stopIntro=()=>{cancelAnimationFrame(intro);hero.classList.add('touched')};drag.addEventListener('input',()=>{stopIntro();setX(+drag.value)});drag.addEventListener('pointerdown',stopIntro);
const rest=slide&&innerWidth>760?C.rest:50;
if(calm){drag.value=slide?rest:100;setX(+drag.value)}else{setX(slide?100:0);let t0;const run=t=>{t0??=t+800;const p=Math.min(1,Math.max(0,(t-t0)/2600)),e=p*p*(3-2*p),v=slide?100-e*(100-rest):e*100;setX(v);drag.value=v;if(p<1)intro=requestAnimationFrame(run)};intro=requestAnimationFrame(run)}

/* ---------- Light switches and quote card, as on the homepage ---------- */
const flip=(b,on)=>{b.setAttribute('aria-pressed',on);$('span',b).textContent=on?'On':'Off';b.closest('.svc').classList.toggle('on',on)};
$$('.sw').forEach((b,i)=>{b.onclick=()=>{b.dataset.used=1;flip(b,b.getAttribute('aria-pressed')!=='true')};
 if(calm)flip(b,true);else new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>{if(!b.dataset.used)flip(b,true)},500+i*380)}},{threshold:.55}).observe(b.parentNode)});
$('#starter').addEventListener('submit',e=>{e.preventDefault();put(($('#starter input:checked')||$('#stService')).value);$('#qHood').value=$('#stHood').value;goQuote();setTimeout(()=>$('#qName').focus({preventScroll:true}),calm?0:700)});

/* ---------- Destin: the walk from the car to the door ---------- */
const scene=$('.scene');
if(scene&&$('.dot')){const st=$$('.stops button'),dt=$$('.dot');let i=0,tm=0;
 const go=n=>{i=n;scene.style.setProperty('--x',C.stops[n][0]+'%');scene.style.setProperty('--y',C.stops[n][1]+'%');[st,dt].forEach(l=>l.forEach((b,k)=>b.setAttribute('aria-pressed',k===n)))};
 dt.forEach((b,k)=>{b.style.left=C.stops[k][0]+'%';b.style.top=C.stops[k][1]+'%'});
 [st,dt].forEach(l=>l.forEach((b,k)=>b.onclick=()=>{clearInterval(tm);go(k)}));go(0);
 if(!calm)new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();tm=setInterval(()=>{if(i===3){clearInterval(tm);go(0)}else go(i+1)},3200)},{threshold:.6}).observe(scene)}

/* ---------- Destin, Design 1: the same walk, moved by scrolling ---------- */
const walk=$('.walkin');let onWalk=()=>{};
if(walk){const sc=$('.scene',walk),st=$$('.stops button',walk),stick=$('.stick',walk);let i=-1,tm=0;
 const go=n=>{if(n===i)return;i=n;sc.style.setProperty('--sx',C.stops[n][0]/100);sc.style.setProperty('--sy',C.stops[n][1]/100);st.forEach((b,k)=>b.setAttribute('aria-pressed',k===n));$('#cap').textContent=st[n].dataset.text};go(0);
 const pinned=()=>getComputedStyle(stick).position==='sticky',range=()=>{const y=walk.offsetTop;return[y+230,y+walk.offsetHeight-innerHeight]};
 st.forEach((b,k)=>b.onclick=()=>{clearInterval(tm);if(pinned()){const[a,z]=range();scrollTo({top:a+(z-a)*(k+.5)/4,behavior:'instant'})}go(k)});
 onWalk=()=>{if(!pinned())return;const[a,z]=range();if(scrollY>a-innerHeight&&scrollY<z+innerHeight)go(Math.min(3,Math.max(0,Math.floor((scrollY-a)/(z-a)*4))))};
 if(!calm)new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(!pinned())tm=setInterval(()=>{if(i===3){clearInterval(tm);go(0)}else go(i+1)},3200)},{threshold:.5}).observe(stick)}

/* ---------- Louisville: sunset through the year ---------- */
const plot=$('#plot');
if(plot){const M=['January','February','March','April','May','June','July','August','September','October','November','December'],T=M.map((_,m)=>sunset(new Date(now.getFullYear(),m,15))),END=23*60,hang=plot.classList.contains('hang'),TOP=hang?16*60+15:16*60+30,LOW=hang?21*60+50:END;
 (hang?[17,18,19,20,21]:[17,19,21,23]).forEach(h=>plot.insertAdjacentHTML('beforeend',`<div class="ax" style="top:${(h*60-TOP)/(LOW-TOP)*100}%"><span style="${h===23?'top:auto;bottom:6px':''}">${h-12} pm</span></div>`));
 plot.insertAdjacentHTML('beforeend',T.map((t,m)=>`<button class="mo" type="button" aria-pressed="false" aria-label="${M[m]}: sunset about ${clock(t)}"><i style="height:${(hang?t-TOP:END-t)/(LOW-TOP)*100}%"></i></button>`).join(''));
 $('#mos12').innerHTML=M.map(m=>`<span>${innerWidth<700?m[0]:m.slice(0,3)}</span>`).join('');
 $('#sunTable').innerHTML=M.map((m,k)=>`<tr><th scope="row">${m}</th><td>${clock(T[k])}</td></tr>`).join('');
 const bs=$$('.mo');const pick=k=>{bs.forEach((b,n)=>b.setAttribute('aria-pressed',n===k));$('#fT').textContent=clock(T[k]);const h=Math.round((END-T[k])/30)/2,w=Math.floor(h),x=(w||'')+(h%1?'½':'');$('#fS').textContent=`That's when the sun sets in mid ${M[k]}. You get about ${x} hours of lights before 11 pm.`};
 bs.forEach((b,k)=>{b.onclick=()=>pick(k);b.onpointerenter=e=>{if(e.pointerType==='mouse')pick(k)}});pick(11)}

/* ---------- Louisville: quiet snow ---------- */
const cv=$('.snow');
if(cv&&!calm){const x=cv.getContext('2d');let W,H,f=[],on=true,id=0;
 const size=()=>{const r=Math.min(devicePixelRatio,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r;x.setTransform(r,0,0,r,0,0);f=Array.from({length:Math.min(120,W/11)},()=>({x:Math.random()*W,y:Math.random()*H,r:.7+Math.random()*2.1,v:.22+Math.random()*.6,p:Math.random()*6}))};
 const loop=()=>{x.clearRect(0,0,W,H);x.fillStyle='#fff';f.forEach(s=>{s.y+=s.v;s.p+=.008;s.x+=Math.sin(s.p)*.25;if(s.y>H+4){s.y=-4;s.x=Math.random()*W}x.globalAlpha=.25+s.r*.2;x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill()});id=on?requestAnimationFrame(loop):0};
 size();addEventListener('resize',size);new IntersectionObserver(([e])=>{on=e.isIntersecting;if(on&&!id)id=requestAnimationFrame(loop)}).observe(cv)}

/* ---------- Neighborhoods ---------- */
let hood='';$$('[data-hood]').forEach(b=>b.onclick=()=>{hood=b.dataset.hood;$$('[data-hood]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#qHood').value=hood;
 if($('#sName')){$('#sName').textContent=hood;$('#sText').textContent=b.dataset.text;if(!calm)$('#sName').animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'})}
 else{toast(hood+' added to your quote');goQuote()}});
if($('.hoodz')){const b=$('.hoodz button');b.setAttribute('aria-pressed',true);$('#sName').textContent=b.dataset.hood;$('#sText').textContent=b.dataset.text}

/* ---------- Quote ---------- */
$('#svcOpts').innerHTML=C.form.map(k=>`<label><input type="checkbox" name="svc" value="${k}"><span class="pic"><img src="${IMG(SV[k].i)}" alt="" loading="lazy">${SV[k].n}</span></label>`).join('');
$('#svcOpts').addEventListener('change',e=>e.target.checked?put(e.target.value):drop(e.target.value));
const form=$('#tform');
const err=(m,el)=>{$('.err',form).textContent=m;if(m){el.setAttribute('aria-invalid','true');el.focus()}return !m};
form.addEventListener('submit',e=>{e.preventDefault();$$('[aria-invalid]',form).forEach(x=>x.removeAttribute('aria-invalid'));
 if(!plan.items.length)return err('Pick at least one so we know what to quote.',$('#svcOpts input'));
 if(!$('#qName').value.trim())return err('Please add your name.',$('#qName'));
 if($('#qPhone').value.replace(/\D/g,'').length<10)return err('Please add a phone number with area code.',$('#qPhone'));
 err('');const l=plan.items.map(k=>SV[k].n.toLowerCase()),n=l.length>1?l.slice(0,-1).join(', ')+' and '+l.at(-1):l[0],h=$('#qHood').value;
 $('#sum').textContent=`${$('#qName').value.trim().split(' ')[0]}, we have you down for ${n} in ${h&&h!=='Somewhere else'?h+', ':''}${C.town}. We'll be in touch to talk it through.`;
 $('.f',form).hidden=true;$('#done').hidden=false;$('#done').focus({preventScroll:true});if(form.getBoundingClientRect().top<80)form.scrollIntoView({behavior:beh})});

/* ---------- Scroll ---------- */
const bar=$('#bar'),q=$('#quote');let tick=false;
const onS=()=>{tick=false;onWalk();document.body.classList.toggle('stuck',scrollY>40);const r=q.getBoundingClientRect();bar.classList.toggle('on',scrollY>innerHeight*.9&&!(r.top<innerHeight*.75&&r.bottom>120))};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onS)}},{passive:true});addEventListener('resize',onS);
draw();onS();
if(innerWidth<=1000){const d=$$('.qs details[open]')[1];if(d)d.open=false}
if(!calm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
 $$('.sbox,.svc,.hangs li,.how figure,.how .two>div,.say2,.chart,.oaks .wrap,.strand,.spot,.biz,.head,.scene,.intro,.tile,.gulf .in,.hoods,.brick figure,.txt,.dusk .in,.seas,.trees .in,.sign,.pick,.qs details,.side,.card').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('rv');io.observe(el)}})}
})();
