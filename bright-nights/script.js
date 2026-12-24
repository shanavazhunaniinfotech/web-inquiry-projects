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
 ['warm','Every night','Warm white along every edge. Your home looks cared for and easy to find.','#ffc887'],
 ['mardi','Mardi Gras','Purple, green and gold for parade season.','linear-gradient(90deg,#8a2bff 33%,#18c060 33% 66%,#ffc21c 66%)'],
 ['july','Fourth of July','Red, white and blue in a few taps. No ladder needed.','linear-gradient(90deg,#ff1f2d 33%,#fff 33% 66%,#2b5bff 66%)'],
 ['game','Game day','Pick your team colors before kickoff.','linear-gradient(90deg,#ff6a00 50%,#1746ff 50%)'],
 ['halloween','Halloween','The house every kid on the street wants to visit.','linear-gradient(90deg,#ff5a00 50%,#9a1cff 50%)'],
 ['christmas','Christmas','Your Christmas lights are already up. Just switch them on.','linear-gradient(90deg,#ff1c22 50%,#12b64a 50%)']];
const PJ=[
 ['entry-palms','Wrapped palms and a lit entry','home tree','w t'],['farmhouse-dusk','Farmhouse roofline at dusk','home',''],['colour-roofline','Multicolor along every gable','home color',''],
 ['garden-palms','Palms and garden beds','tree','w'],['cottage-porch','Cottage porch and garlands','home','t'],['restaurant-aerial','Restaurant seen from above','biz','w'],['white-roofline','Warm white on white brick','home',''],
 ['gables-wreath','Double gables with a wreath','home color',''],['lit-trees','Three trees by the drive','tree',''],['lawn-home','Full roofline on a brick home','home','']];
const WHY=[
 ['hero','Day and night slider first','People buy lighting because of how it looks at night. The slider you liked on Glow shows that in two seconds, and dragging it gets visitors involved right away.'],
 ['starter','A two-question quote starter','Two easy choices feel lighter than a long form. Their answers carry into the quote, so they are already part way through.'],
 ['services','Services next','Your current site only mentions Christmas lights. Here visitors and Google see permanent and landscape lighting straight away, with permanent the biggest.'],
 ['year','One install, every occasion','The big question with permanent lights is "is it worth it?" Seeing one house change through the year answers it better than text. This is the movement you liked on Ember.'],
 ['work','Your real projects as proof','These are your own photos. Saving a look tells you what the customer wants before you call them.'],
 ['how','Three simple steps','It takes away the worry about ladders, mess and surprise costs. The lift photo shows you handle the hard part.'],
 ['about','You, then your reviews','People want to know who is coming to their home. Your story as a deputy and local owner is something bigger companies cannot copy.'],
 ['areas','Two markets, one switch','Florida and Kentucky each get their own string of towns, so people see right away that you cover them. Tap a town and the quote starts with it filled in. Destin and Louisville already have sample pages. On the full site, every town gets one.'],
 ['faq','Questions before the form','Cost, daytime look and salt air are common worries. Answering them here means fewer people leave before asking for a quote.'],
 ['quote','A short quote form last','One small step at a time, with contact details at the end. Your phone number stays close by for people who would rather call.']];
const IMG=n=>`images/${n}.webp`;

/* ---------- Day and night slider ---------- */
const hero=$('#hero'),drag=$('#drag');
const setX=v=>{hero.style.setProperty('--x',v+'%')};
let intro=0;
const stopIntro=()=>{cancelAnimationFrame(intro);hero.classList.add('touched')};
drag.addEventListener('input',()=>{stopIntro();setX(+drag.value)});
drag.addEventListener('pointerdown',stopIntro);
if(!calm){let t0;setX(100);const run=t=>{t0??=t+500;const p=Math.min(1,Math.max(0,(t-t0)/2300)),e=p<.5?4*p**3:1-((-2*p+2)**3)/2;const v=100-e*50;setX(v);drag.value=v;if(p<1)intro=requestAnimationFrame(run)};intro=requestAnimationFrame(run)}

/* ---------- Twinkling bulbs, placed on the photo's rooflines ---------- */
const BULBS=[[0.1533,0.6581],[0.1561,0.6498],[0.1588,0.6414],[0.1615,0.6331],[0.1642,0.6247],[0.1669,0.6163],[0.1697,0.608],[0.1724,0.5996],[0.1751,0.5912],[0.1778,0.5829],[0.1805,0.5745],[0.1832,0.5661],[0.186,0.5578],[0.1887,0.5494],[0.1914,0.5411],[0.1941,0.5327],[0.1968,0.5243],[0.2,0.5234],[0.2036,0.5313],[0.2073,0.5393],[0.2109,0.5473],[0.2146,0.5552],[0.2182,0.5632],[0.2219,0.5712],[0.2256,0.5791],[0.2292,0.5871],[0.2329,0.5951],[0.2365,0.603],[0.2402,0.611],[0.2438,0.619],[0.2475,0.6269],[0.2511,0.6349],[0.2689,0.636],[0.2768,0.6286],[0.2847,0.6212],[0.2926,0.6138],[0.3006,0.6064],[0.3085,0.5989],[0.3164,0.5915],[0.3243,0.5841],[0.3322,0.5767],[0.3402,0.5693],[0.3481,0.5619],[0.356,0.5544],[0.3639,0.547],[0.3718,0.5396],[0.3797,0.5322],[0.3877,0.5248],[0.3956,0.5173],[0.4035,0.5099],[0.4114,0.5025],[0.4185,0.5093],[0.4254,0.5177],[0.4324,0.5261],[0.4393,0.5345],[0.4463,0.543],[0.4532,0.5514],[0.4602,0.5598],[0.4671,0.5682],[0.4741,0.5766],[0.481,0.585],[0.488,0.5934],[0.495,0.6018],[0.5019,0.6103],[0.5089,0.6187],[0.5158,0.6271],[0.5228,0.6355],[0.5297,0.6439],[0.5367,0.6523],[0.5778,0.6547],[0.5847,0.6468],[0.5917,0.639],[0.5987,0.6311],[0.6056,0.6233],[0.6126,0.6155],[0.6195,0.6076],[0.6265,0.5998],[0.6335,0.592],[0.6404,0.5841],[0.6474,0.5763],[0.6543,0.5685],[0.6613,0.5606],[0.6683,0.5528],[0.6752,0.545],[0.6821,0.5409],[0.6884,0.5493],[0.6948,0.5576],[0.7012,0.566],[0.7076,0.5743],[0.714,0.5827],[0.7203,0.5911],[0.7267,0.5994],[0.7331,0.6078],[0.7395,0.6161],[0.7459,0.6245],[0.7523,0.6328],[0.7586,0.6412],[0.765,0.6496],[0.7714,0.6579],[0.7778,0.6663],[0.1522,0.6872],[0.1633,0.6859],[0.1744,0.6846],[0.1855,0.6833],[0.1966,0.6821],[0.2076,0.6808],[0.2187,0.6795],[0.2298,0.6782],[0.2409,0.6769],[0.252,0.6756],[0.2631,0.6743],[0.2741,0.673],[0.2852,0.6717],[0.2963,0.6705],[0.3074,0.6692],[0.3185,0.6695],[0.3297,0.6698],[0.3408,0.6701],[0.352,0.6704],[0.3631,0.6707],[0.3743,0.671],[0.3854,0.6713],[0.3966,0.6717],[0.4077,0.672],[0.4189,0.6723],[0.43,0.6726],[0.4412,0.6729],[0.4523,0.6732],[0.4634,0.6735],[0.4746,0.6738],[0.4857,0.6741],[0.4969,0.6744],[0.508,0.6747],[0.5192,0.675],[0.5303,0.6753],[0.5415,0.6756],[0.5526,0.676],[0.5638,0.6763],[0.5749,0.6766],[0.5861,0.6769],[0.5972,0.6772],[0.6084,0.6775],[0.6195,0.6778],[0.6307,0.6783],[0.6418,0.679],[0.6529,0.6796],[0.6641,0.6803],[0.6752,0.6809],[0.6863,0.6816],[0.6975,0.6822],[0.7086,0.6829],[0.7197,0.6835],[0.7309,0.6842],[0.742,0.6848],[0.7531,0.6855],[0.7643,0.6861],[0.7754,0.6867],[0.7865,0.6874],[0.7977,0.688],[0.8088,0.6887],[0.8199,0.6893],[0.8311,0.69],[0.8422,0.6906],[0.8533,0.6913]];
const CROP=()=>innerWidth<=760?{x:.25,y:60/1720,w:880/1800,h:1620/1720}:{x:0,y:250/1720,w:1,h:1430/1720};
const YC={x:0,y:620/1720,w:1,h:1020/1720};
if(!calm)$$('.tw').forEach(cv=>{
 const img=$('#'+cv.dataset.for),g=cv.getContext('2d'),isHero=cv.dataset.for==='nightImg';
 const dot=document.createElement('canvas');dot.width=dot.height=48;const dg=dot.getContext('2d'),gr=dg.createRadialGradient(24,24,0,24,24,24);
 gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.18,'rgba(255,240,215,.6)');gr.addColorStop(1,'rgba(255,220,170,0)');dg.fillStyle=gr;dg.fillRect(0,0,48,48);
 let pts=[],W=0,H=0,raf=0,last=0;
 const fit=()=>{const r=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r;g.setTransform(r,0,0,r,0,0);
  const c=isHero?CROP():YC,iw=c.w*1800,ih=c.h*1720,s=Math.max(W/iw,H/ih),op=getComputedStyle(img).objectPosition.split(' ').map(v=>parseFloat(v)/100);
  const ox=(W-iw*s)*op[0],oy=(H-ih*s)*op[1];
  pts=BULBS.map(([x,y],i)=>({x:ox+(x-c.x)*1800*s,y:oy+(y-c.y)*1720*s,p:(i*2.399)%6.283,v:.8+(i*7%10)/9,z:s*30})).filter(p=>p.x>-20&&p.x<W+20)};
 const draw=t=>{raf=requestAnimationFrame(draw);if(t-last<33)return;last=t;g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
  for(const p of pts){const a=Math.sin(t/900*p.v+p.p);if(a<.25)continue;g.globalAlpha=(a-.25)*.95;const z=p.z*(.7+a*.5);g.drawImage(dot,p.x-z/2,p.y-z/2,z,z)}};
 new ResizeObserver(fit).observe(cv);
 new IntersectionObserver(([e])=>{cancelAnimationFrame(raf);if(e.isIntersecting)raf=requestAnimationFrame(draw)}).observe(cv)});

/* ---------- One install, every occasion ---------- */
const pics=$('#pics'),moods=$('#moods'),yearS=$('#year'),stick=$('.stick');let mood=-1,manual=false,loaded=false;
moods.innerHTML=YEAR.map((y,i)=>`<button type="button" data-i="${i}" aria-pressed="false"><i style="--c:${y[3]}"></i>${y[1]}</button>`).join('');
const loadYear=()=>{if(loaded)return;loaded=true;YEAR.slice(1).forEach(y=>pics.insertAdjacentHTML('beforeend',`<img data-k="${y[0]}" src="${IMG('year-'+y[0])}" alt="Home lit for ${y[1]}">`));$$('img',pics).forEach((im,i)=>im.classList.toggle('on',i===Math.max(mood,0)))};
const setMood=i=>{if(i===mood)return;mood=i;$$('img',pics).forEach((im,n)=>im.classList.toggle('on',n===i));$$('button',moods).forEach((b,n)=>b.setAttribute('aria-pressed',n===i));$('#cap').textContent=YEAR[i][2]};
setMood(0);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){loadYear();o.disconnect()}},{rootMargin:'900px'}).observe(yearS);
const pinned=()=>getComputedStyle(stick).position==='sticky';
const range=()=>{const top=yearS.offsetTop+230;return[top,yearS.offsetTop+yearS.offsetHeight-innerHeight]};
moods.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;manual=true;loadYear();
 if(pinned()){const[a,z]=range();scrollTo({top:a+(z-a)*(i+.5)/YEAR.length,behavior:'instant'})}setMood(i)});
let seenYear=false;new IntersectionObserver(([e])=>{seenYear=e.isIntersecting},{threshold:.45}).observe(stick);
if(!calm)setInterval(()=>{if(seenYear&&!manual&&!pinned())setMood((mood+1)%YEAR.length)},2800);

/* ---------- Scroll ---------- */
const bar=$('#bar'),quoteS=$('#quote');let tick=false;
const onScroll=()=>{tick=false;const y=scrollY;
 if(pinned()){const[a,z]=range();if(y>a-innerHeight&&y<z+innerHeight)setMood(Math.min(YEAR.length-1,Math.max(0,Math.floor((y-a)/(z-a)*YEAR.length))))}
 const q=quoteS.getBoundingClientRect();bar.classList.toggle('on',y>innerHeight*.9&&!(q.top<innerHeight*.75&&q.bottom>120))};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});addEventListener('resize',onScroll);

/* ---------- Projects ---------- */
const CATS=[['all','All'],['home','Homes'],['tree','Trees and gardens'],['color','Color'],['biz','Businesses']];let cat='all',shown=PJ,li=0;
const HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z"/></svg>';
$('#tabs').innerHTML=CATS.map(c=>`<button type="button" data-c="${c[0]}" aria-pressed="${c[0]==='all'}">${c[1]}</button>`).join('');
const drawGrid=()=>{shown=PJ.filter(p=>cat==='all'||p[2].includes(cat));$('#grid').innerHTML=shown.map((p,i)=>`<div class="pj ${cat==='all'?p[3]:(shown.length<3?'w t':'w')}"><button class="see" type="button" data-i="${i}" aria-label="View photo: ${p[1]}"><img src="${IMG(p[0])}" loading="lazy" width="1100" height="825" alt="${p[1]}, a Bright Nights project"><span>${p[1]}</span></button><button class="save" type="button" data-look="${p[0]}" aria-pressed="${plan.looks.includes(p[0])}" aria-label="Save this look: ${p[1]}">${HEART}</button></div>`).join('')};
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;$$('#tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawGrid()});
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
$$('.towns').forEach(s=>s.innerHTML='<option value="">Choose a town</option>'+TOWNS);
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
$('#starter').addEventListener('submit',e=>{e.preventDefault();put($('#stService').value);const t=$('#stTown').value;$('#qTown').value=t;goQuote(t?2:1)});
const GR={fl:['On the coast','Around the bay and inland','destin','Destin'],ky:['Kentucky','Southern Indiana','louisville','Louisville']};
const strand=(id,l)=>$(id).innerHTML=l.map(t=>`<button type="button" aria-label="Start a quote for ${t}">${t}</button>`).join('');
const market=k=>{const l=MK[k][1],g=GR[k];$('#h1st').textContent=g[0];$('#h2nd').textContent=g[1];strand('#coast',l.slice(0,3));strand('#inland',l.slice(3));$('#mkPage').href=g[2]+'/';$('#mkPage').textContent=`See our ${g[3]} page`;$$('[data-mk]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mk===k))};
['#coast','#inland'].forEach(id=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(b){$('#qTown').value=b.textContent;goQuote(plan.items.length?1:0);toast(b.textContent+' added to your quote')}}));
$$('[data-mk]').forEach(b=>b.onclick=()=>market(b.dataset.mk));market('fl');

/* ---------- Layout notes ---------- */
$('#whyList').innerHTML=WHY.map(w=>`<li><button type="button" data-go="${w[0]}"><b>${w[1]}</b><span>${w[2]}</span></button></li>`).join('');
$('#whyOpen').onclick=()=>$('#why').showModal();
$('#whyList').addEventListener('click',e=>{const b=e.target.closest('button');if(b){$('#why').close();$('#'+b.dataset.go).scrollIntoView({behavior:calm?'auto':'smooth'})}});

drawGrid();drawPlan();step(0,false);onScroll();
/* gentle reveals: only for things still below the screen */
if(!calm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
 $$('.head,.svc,.how figure,.steps li,.who,.rev,.qs details,.side,.card').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('rv');io.observe(el)}})}
})();
