(() => {
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
if(new URLSearchParams(location.search).has('clean'))document.body.classList.add('clean');

/* ---------- Data ---------- */
const MK={fl:['Florida',['Destin','Miramar Beach','Panama City','Niceville','Freeport','Crestview']],ky:['Kentucky & Southern Indiana',['Louisville','Crestwood','Shelbyville','New Albany','Jeffersonville','Floyds Knobs']]};
const TOWNS=Object.values(MK).map(m=>`<optgroup label="${m[0]}">${m[1].map(t=>`<option>${t}</option>`).join('')}</optgroup>`).join('')+'<option>Somewhere else nearby</option>';
const SV={
 permanent:{n:'Permanent lighting',d:'Roofline lights that stay up all year',i:'year-warm',up:['landscape','palms','path']},
 landscape:{n:'Landscape lighting',d:'Palms, garden beds and paths',i:'garden-palms',up:['path','permanent','palms']},
 christmas:{n:'Christmas lights',d:'Put up, taken down and stored for you',i:'brick-moon',up:['wreath','palms','permanent']},
 business:{n:'Business lighting',d:'Rooflines and signs seen from the road',i:'restaurant-roofline',up:['landscape','christmas','path']},
 palms:{n:'Wrapped palms and trees',d:'Turns the front yard into the feature',i:'entry-palms',up:[]},
 path:{n:'Path and driveway lights',d:'Lights the way from the car to the door',i:'palms-pathway',up:[]},
 wreath:{n:'Lit wreaths',d:'A finishing touch for gables and doors',i:'gables-wreath',up:[]}};
const YEAR=[
 ['warm','Every night','Warm white along every edge. Your home looks cared for and easy to find.','#ffc887','#23306b'],
 ['mardi','Mardi Gras','Purple, green and gold for parade season.','linear-gradient(90deg,#8a2bff 33%,#18c060 33% 66%,#ffc21c 66%)','#43176b'],
 ['july','Fourth of July','Red, white and blue in a few taps. No ladder needed.','linear-gradient(90deg,#ff1f2d 33%,#fff 33% 66%,#2b5bff 66%)','#11318f'],
 ['game','Game day','Pick your team colors before kickoff.','linear-gradient(90deg,#ff6a00 50%,#1746ff 50%)','#0b4a7d'],
 ['halloween','Halloween','The house every kid on the street wants to visit.','linear-gradient(90deg,#ff5a00 50%,#9a1cff 50%)','#7a2a12'],
 ['christmas','Christmas','Your Christmas lights are already up. Just switch them on.','linear-gradient(90deg,#ff1c22 50%,#12b64a 50%)','#0c4a35']];
const PJ=[
 ['entry-palms','Wrapped palms and a lit entry','home tree','w t'],['farmhouse-dusk','Farmhouse roofline at dusk','home',''],['colour-roofline','Multicolor along every gable','home color',''],
 ['garden-palms','Palms and garden beds','tree','w'],['cottage-porch','Cottage porch and garlands','home','t'],['restaurant-aerial','Restaurant seen from above','biz','w'],['white-roofline','Warm white on white brick','home',''],
 ['gables-wreath','Double gables with a wreath','home color',''],['lit-trees','Three trees by the drive','tree',''],['lawn-home','Full roofline on a brick home','home','']];
const WHY=[
 ['hero','A dimmer instead of a photo','You loved the day and night slider on Glow. Here the visitor turns the lights up and the whole page goes from afternoon to dusk. It is hard to forget, and the quote button sits right beside it.'],
 ['starter','A quote that starts with one tap','Visitors see all four choices at once and tap a picture, with no menus to open. Their choice and town carry into the quote, so they never fill in the same thing twice.'],
 ['services','Three clear choices','The clean, simple flow you liked on Dirty Mint. All three services show at once, so nothing is hidden. The lights come on one by one, and visitors can flip each switch themselves. Businesses get their own strip below.'],
 ['year','One install, every occasion','This answers "is it worth it?" The same house and the whole panel change color through the year. This is the movement you liked on Ember.'],
 ['work','Your real projects as proof','Your own photos, shown large. Saving a look tells you what the customer wants before you call them.'],
 ['how','Three steps on one string of lights','People want to know how much work this is for them. The bulbs light up one by one as the steps move on, and the picture shows what happens: a quick chat, a design with a price, then your own team on the lift.'],
 ['about','You first, then your customers','Your work, your story as a deputy and local owner, and your number, all in one look. Bigger companies cannot copy that. Then three short reviews over a real home you lit, so the praise and the proof sit together.'],
 ['areas','Two markets, one switch','Florida and Kentucky each get their own towns and their own photo, so a visitor in Louisville never feels like they landed on a beach company. Tap a town and the quote starts with it filled in. Destin and Louisville already link to their own sample pages. On the full site, every town gets one.'],
 ['faq','Questions before the form','Cost, daytime look and salt air are common worries. Answering them here means fewer people leave before asking for a quote.'],
 ['quote','End with the lights on','The last thing they see is a glowing home and a short form. Contact details come at the end, and your phone number stays close by.']];
const IMG=n=>`../images/${n}.webp`;

/* ---------- Dimmer: afternoon to dusk, then the lights sweep on ---------- */
const hero=$('#hero'),drag=$('#drag'),clock=$('#clock');
const ease=(a,b,v)=>{const p=Math.min(1,Math.max(0,(v-a)/(b-a)));return p*p*(3-2*p)};
const setX=v=>{const st=hero.style;st.setProperty('--v',v+'%');st.setProperty('--dusk',ease(4,58,v));st.setProperty('--lit',(ease(46,100,v)*125-12)+'%');hero.classList.toggle('night',v>34);
 const m=300+Math.round(v*1.8/5)*5,t=`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')} pm`;clock.textContent=t;drag.setAttribute('aria-valuetext',t)};
let intro=0;const stopIntro=()=>cancelAnimationFrame(intro);
drag.addEventListener('input',()=>{stopIntro();setX(+drag.value)});drag.addEventListener('pointerdown',stopIntro);
if(calm){drag.value=100;setX(100)}else{setX(0);let t0;const run=t=>{t0??=t+1100;const p=Math.min(1,Math.max(0,(t-t0)/3800)),v=p*p*(3-2*p)*100;setX(v);drag.value=v;if(p<1)intro=requestAnimationFrame(run)};intro=requestAnimationFrame(run)}

/* ---------- Services: each card has its own light switch ---------- */
const flip=(b,on)=>{b.setAttribute('aria-pressed',on);$('span',b).textContent=on?'On':'Off';b.closest('.svc').classList.toggle('on',on)};
$$('.sw').forEach((b,i)=>{b.onclick=()=>{b.dataset.used=1;flip(b,b.getAttribute('aria-pressed')!=='true')};
 if(calm)flip(b,true);else new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>{if(!b.dataset.used)flip(b,true)},500+i*380)}},{threshold:.55}).observe(b.parentNode)});

/* ---------- One install, every occasion ---------- */
const pics=$('#pics'),moods=$('#moods'),stage=$('#stage'),play=$('#play');let mood=-1,auto=!calm,loaded=false,seen=false,timer=0;
moods.innerHTML=YEAR.map((y,i)=>`<button type="button" data-i="${i}" aria-pressed="false"><i style="--c:${y[3]}"></i>${y[1]}</button>`).join('');
const loadYear=()=>{if(loaded)return;loaded=true;YEAR.slice(1).forEach((y,n)=>pics.insertAdjacentHTML('beforeend',`<img class="${mood===n+1?'on':''}" data-k="${y[0]}" src="images/year-${y[0]}.webp" width="1400" height="708" alt="Home lit for ${y[1]}">`))};
const setMood=i=>{mood=i;$$('img',pics).forEach((im,n)=>im.classList.toggle('on',n===i));$$('button',moods).forEach((b,n)=>b.setAttribute('aria-pressed',n===i));$('#cap').textContent=YEAR[i][2];stage.style.setProperty('--bg',YEAR[i][4]);const w=$('#word');w.textContent=YEAR[i][1];w.style.setProperty('--n',YEAR[i][1].length);w.classList.remove('up');void w.offsetWidth;w.classList.add('up')};
const run=()=>{clearInterval(timer);stage.classList.toggle('auto',auto&&seen);play.textContent=auto?'Pause':'Play';if(auto&&seen)timer=setInterval(()=>setMood((mood+1)%YEAR.length),3400)};
setMood(0);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){loadYear();o.disconnect()}},{rootMargin:'900px'}).observe(stage);
new IntersectionObserver(([e])=>{seen=e.isIntersecting;run()},{threshold:.35}).observe(stage);
moods.addEventListener('click',e=>{const b=e.target.closest('button');if(b){auto=false;loadYear();setMood(+b.dataset.i);run()}});
play.onclick=()=>{auto=!auto;loadYear();if(auto)setMood((mood+1)%YEAR.length);run()};

/* ---------- Three steps: plays through once, then the visitor is in charge ---------- */
const hw=$$('.hw');let hT;const how=i=>hw.forEach((l,n)=>{l.classList.toggle('on',n===i);l.classList.toggle('lit',n<=i);$('button',l).setAttribute('aria-pressed',n===i)});
how(0);hw.forEach((l,i)=>$('button',l).onclick=()=>{clearTimeout(hT);how(i)});
if(!calm)new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();const go=i=>hT=setTimeout(()=>{how(i);if(i<2)go(i+1)},4500);go(1)},{threshold:.5}).observe($('.wire'));
['pointerdown','focusin'].forEach(t=>$('.wire').addEventListener(t,()=>clearTimeout(hT)));

/* ---------- Scroll ---------- */
const bar=$('#bar'),quoteS=$('#quote');let tick=false;
const onScroll=()=>{tick=false;const y=scrollY;document.body.classList.toggle('stuck',y>40);
 const q=quoteS.getBoundingClientRect();bar.classList.toggle('on',y>innerHeight*.9&&!(q.top<innerHeight*.75&&q.bottom>120))};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});addEventListener('resize',onScroll);

/* ---------- Projects ---------- */
const CATS=[['all','All'],['home','Homes'],['tree','Trees and gardens'],['color','Color'],['biz','Businesses']];let cat='all',shown=PJ,li=0;
const HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z"/></svg>';
$('#tabs').innerHTML=CATS.map(c=>`<button type="button" data-c="${c[0]}" aria-pressed="${c[0]==='all'}">${c[1]}</button>`).join('');
const drawGrid=()=>{shown=PJ.filter(p=>cat==='all'||p[2].includes(cat));$('#grid').innerHTML=shown.map((p,i)=>`<div class="pj ${p[3].includes('t')&&p[0]!=='entry-palms'?'tall':i%3===0?'wide':''}"><button class="see" type="button" data-i="${i}" aria-label="View photo: ${p[1]}"><img src="${IMG(p[0])}" loading="lazy" width="1100" height="825" alt="${p[1]}, a Bright Nights project"><span>${p[1]}</span></button><button class="save" type="button" data-look="${p[0]}" aria-pressed="${plan.looks.includes(p[0])}" aria-label="Save this look: ${p[1]}">${HEART}</button></div>`).join('')};
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;$$('#tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawGrid();$('#grid').scrollLeft=0});
const film=$('#grid');$('#gPrev').onclick=()=>film.scrollBy({left:-innerWidth*.6,behavior:calm?'auto':'smooth'});$('#gNext').onclick=()=>film.scrollBy({left:innerWidth*.6,behavior:calm?'auto':'smooth'});
const show=i=>{li=(i+shown.length)%shown.length;$('#lImg').src=IMG(shown[li][0]);$('#lImg').alt=$('#lCap').textContent=shown[li][1]};
$('#lPrev').onclick=()=>show(li-1);$('#lNext').onclick=()=>show(li+1);
$('#light').addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(li-1);if(e.key==='ArrowRight')show(li+1)});
$('#grid').addEventListener('click',e=>{const s=e.target.closest('.save'),v=e.target.closest('.see');if(s)look(s.dataset.look);else if(v){show(+v.dataset.i);$('#light').showModal()}});

/* ---------- My lighting plan ---------- */
let plan={items:[],looks:[]};try{const p=JSON.parse(sessionStorage.bnPlan);if(Array.isArray(p.items)&&Array.isArray(p.looks))plan={items:p.items.filter(k=>SV[k]),looks:p.looks.filter(k=>PJ.some(x=>x[0]===k))}}catch{}
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2200)};
const row=(k,up)=>`<div class="it"><img src="${IMG(SV[k].i)}" alt="" loading="lazy"><div><b>${SV[k].n}</b><small>${SV[k].d}</small></div><button type="button" class="${up?'up':''}" data-${up?'plus':'minus'}="${k}" aria-label="${up?'Add':'Remove'} ${SV[k].n}">${up?'Add':'Remove'}</button></div>`;
const drawPlan=()=>{try{sessionStorage.bnPlan=JSON.stringify(plan)}catch{}
 const n=plan.items.length+plan.looks.length;$('#planCount').textContent=n;$('#planOpen').setAttribute('aria-label',`Open my lighting plan, ${n} saved`);
 $('#planItems').innerHTML=plan.items.length?'<h3>What you want lit</h3>'+plan.items.map(k=>row(k)).join(''):'<div class="empty"><i></i><h3>Nothing lit yet</h3><p>Add a service below and build your plan from there.</p></div>';
 $('#planLooks').innerHTML=plan.looks.length?`<h3>Looks you saved</h3><div class="looks">${plan.looks.map(k=>`<button type="button" data-unlook="${k}" aria-label="Remove saved look"><img src="${IMG(k)}" alt=""><span>×</span></button>`).join('')}</div>`:'';
 const base=plan.items.length?plan.items.flatMap(k=>SV[k].up):['permanent','landscape','christmas'];
 const ups=[...new Set([...base,'landscape','permanent','palms'])].filter(k=>!plan.items.includes(k)).slice(0,3);
 $('#planUp').innerHTML=ups.length?`<h3>${plan.items.length?'Goes well with your plan':'Popular places to start'}</h3>`+ups.map(k=>row(k,1)).join(''):'';
 $$('.add').forEach(b=>{const on=plan.items.includes(b.dataset.add);b.classList.toggle('in',on);b.textContent=on?'In your plan':'Add to my plan'});
 $$('.save').forEach(b=>b.setAttribute('aria-pressed',plan.looks.includes(b.dataset.look)));
 $$('#svcOpts input').forEach(i=>{if(plan.items.includes(i.value))i.checked=true})};
const pop=()=>{const b=$('#planOpen');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')};
const put=k=>{if(!plan.items.includes(k)){plan.items.push(k);drawPlan();pop()}};
const drop=k=>{plan.items=plan.items.filter(x=>x!==k);const i=$(`#svcOpts input[value=${k}]`);if(i)i.checked=false;drawPlan()};
const look=k=>{const on=plan.looks.includes(k);plan.looks=on?plan.looks.filter(x=>x!==k):[...plan.looks,k];drawPlan();if(!on)pop();toast(on?'Look removed':'Look saved to your plan')};
const openPlan=()=>{if(!$('#plan').open)$('#plan').showModal()};
$('#planOpen').onclick=openPlan;
$$('[data-add]').forEach(b=>b.addEventListener('click',()=>{put(b.dataset.add);openPlan()}));
$('#plan').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.plus)put(d.plus);if(d.minus)drop(d.minus);if(d.unlook)look(d.unlook);if(d.plus||d.minus||d.unlook)$('#planT').parentNode.querySelector('.x').focus()});
$('#planGo').onclick=()=>{$('#plan').close();goQuote(plan.items.length?1:0)};
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()}));

/* ---------- Quote form ---------- */
$$('.towns').forEach(s=>s.innerHTML=`<option value="">${s.id==='stTown'?'Choose your town':'Choose a town'}</option>`+TOWNS);
$('#svcOpts').innerHTML=['permanent','landscape','christmas','business'].map(k=>`<label><input type="checkbox" name="svc" value="${k}"><span class="pic"><img src="${IMG(SV[k].i)}" alt="" loading="lazy">${SV[k].n}</span></label>`).join('');
$('#svcOpts').addEventListener('change',e=>{e.target.checked?put(e.target.value):drop(e.target.value)});
const form=$('#qform'),steps=$$('[data-step]');let st=0;
const toCard=()=>{if(form.getBoundingClientRect().top<80)form.scrollIntoView({behavior:calm?'auto':'smooth'})};
const step=(i,focus=true)=>{st=i;form.classList.remove('sent');$('#done').hidden=true;$('.ctl').hidden=false;$('.ctl').style.display='';steps.forEach((s,n)=>s.hidden=n!==i);$$('#prog i').forEach((b,n)=>b.classList.toggle('on',n<=i));$('#stepno').textContent=`Step ${i+1} of 3`;$('#back').hidden=!i;$('#next').textContent=i===2?'Get my free quote':'Next';if(focus){$('legend',steps[i]).focus({preventScroll:true});toCard()}};
const goQuote=i=>{step(i,false);quoteS.scrollIntoView({behavior:calm?'auto':'smooth'})};
$('#back').onclick=()=>step(st-1);
const err=(m,el)=>{$('.err',steps[st]).textContent=m;if(m&&el){el.setAttribute('aria-invalid','true');el.focus()}return !m};
const check=()=>{$$('[aria-invalid]',form).forEach(e=>e.removeAttribute('aria-invalid'));
 if(st===0)return err($$('#svcOpts input:checked').length?'':'Pick at least one so we know what to quote.',$('#svcOpts input'));
 if(st===1)return err($('#qTown').value?'':'Please choose your town.',$('#qTown'));
 if(!$('#qName').value.trim())return err('Please add your name.',$('#qName'));
 if($('#qPhone').value.replace(/\D/g,'').length<10)return err('Please add a phone number with area code.',$('#qPhone'));
 if($('#qEmail').value&&!/^\S+@\S+\.\S+$/.test($('#qEmail').value))return err('That email doesn\'t look right. Please check it.',$('#qEmail'));
 return err('')};
form.addEventListener('submit',e=>{e.preventDefault();if(!check())return;if(st<2)return step(st+1);
 steps.forEach(s=>s.hidden=true);$('.ctl').style.display='none';$('#stepno').textContent='All done';
 const l=plan.items.map(k=>SV[k].n.toLowerCase()),names=l.length>1?l.slice(0,-1).join(', ')+' and '+l.at(-1):l[0]||'outdoor lighting';
 $('#sum').textContent=`${$('#qName').value.trim().split(' ')[0]}, we have you down for ${names} in ${$('#qTown').value==='Somewhere else nearby'?'your area':$('#qTown').value}. We'll be in touch to talk it through.`;$('#done').hidden=false;$('#done').focus({preventScroll:true});toCard()});
$('#starter').addEventListener('submit',e=>{e.preventDefault();put($('#starter input:checked').value);const t=$('#stTown').value;$('#qTown').value=t;goQuote(t?2:1)});
const tName=t=>{const n=$('#tName');if(n.textContent===t)return;n.textContent=t;if(!calm)n.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:350,easing:'cubic-bezier(.2,.8,.2,1)'})};
$$('[data-mk]').forEach(b=>b.onclick=()=>{const k=b.dataset.mk;$$('[data-mk]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-pan]').forEach(p=>p.hidden=p.dataset.pan!==k);$('#shore').classList.toggle('ky',k==='ky');tName(MK[k][1][0])});
['pointerover','focusin'].forEach(t=>$('#areas').addEventListener(t,e=>{const b=e.target.closest('[data-town]');if(b)tName(b.dataset.town)}));
$('#areas').addEventListener('click',e=>{const b=e.target.closest('[data-town]');if(b){$('#qTown').value=b.dataset.town;goQuote(plan.items.length?1:0);toast(b.dataset.town+' added to your quote')}});

/* ---------- Layout notes ---------- */
$('#whyList').innerHTML=WHY.map(w=>`<li><button type="button" data-go="${w[0]}"><b>${w[1]}</b><span>${w[2]}</span></button></li>`).join('');
$('#whyOpen').onclick=()=>$('#why').showModal();
$('#whyList').addEventListener('click',e=>{const b=e.target.closest('button');if(b){$('#why').close();$('#'+b.dataset.go).scrollIntoView({behavior:calm?'auto':'smooth'})}});

drawGrid();drawPlan();step(0,false);onScroll();
/* gentle reveals: only for things still below the screen */
if(!calm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
 $$('.sbox,.head,.svc,.biz,.stage,.meet figure,.info,.says h2,.rvs li,.tx2,.shore,.qs details,.side,.card').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('rv');io.observe(el)}})}
})();
