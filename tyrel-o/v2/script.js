(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem('plotline-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('plotline-'+k,JSON.stringify(v))}catch{}}};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let lang=store.get('lang','en'),cur=store.get('cur','AED'),saved=store.get('saved',[]).filter(id=>HOMES.some(h=>h.id===id));
const RATE={AED:1,USD:.2723,EUR:.235,GBP:.204};
const t=(s,v)=>{let r=lang==='ar'?(AR[s]??s):s;if(v)for(const k in v)r=r.replaceAll('{'+k+'}',v[k]);return r};
const icon=n=>`<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
const bdi=s=>`<bdi>${s}</bdi>`;
function money(a,round){let v=a*RATE[cur];if(cur!=='AED'||round){const p=v>=1e6?1e4:v>=1e5?1e3:v>=1e4?100:10;v=Math.round(v/p)*p}return cur+'\u00a0'+Math.round(v).toLocaleString('en-US')}
const short=a=>{const v=a*RATE[cur];return cur+'\u00a0'+(v>=1e6?+(v/1e6).toFixed(2)+'M':Math.round(v/1e3)+'K')};
const first=h=>h.plan?h.price*h.plan[0]/100:h.price/4;
const pic=h=>h.id==='marsa'?'img/marsa.webp':`../img/${h.img}.webp`;
const byId=id=>HOMES.find(h=>h.id===id);

/* ---------- filters ---------- */
const F={mode:'off',area:'',type:'',beds:'',by:'price',max:0,sort:'new'};
const TYPES={off:['Apartment','Penthouse','Townhouse','Villa'],ready:['Apartment','Villa'],rent:['Apartment'],com:['Office','Retail']};
const BUD={price:[1e6,2e6,3e6,5e6,1e7,2e7],first:[1e5,2e5,3e5,5e5,1e6,3e6],rent:[1e5,1.5e5,2e5,3e5]};
let showAll=false;
const TITLE={off:'New homes you can reserve now',ready:'Homes you can move into now',rent:'Homes to rent',com:'Offices and shops'};
function match(h,o=F){
  if(h.mode!==o.mode)return false;
  if(o.area&&!(o.area.startsWith('city:')?h.city===o.area.slice(5):h.area===o.area))return false;
  if(o.type&&h.type!==o.type)return false;
  if(o.beds!==''&&o.beds!=null&&h.beds){const b=+o.beds;if(b===4?h.beds[1]<4:(b<h.beds[0]||b>h.beds[1]))return false}
  if(o.max&&(o.by==='first'&&o.mode!=='rent'?first(h):h.price)>o.max)return false;
  return true}
function results(){const r=HOMES.filter(h=>match(h));const q=h=>h.q==='Ready'||h.q==='Now'?0:+h.q.slice(3)*4+ +h.q[1];
  return r.sort({new:(a,b)=>b.n-a.n,low:(a,b)=>a.price-b.price,first:(a,b)=>first(a)-first(b),soon:(a,b)=>q(a)-q(b)}[F.sort])}
function fillSelects(){
  const cities=[...new Set(HOMES.map(h=>h.city))];
  $('#f-area').innerHTML=`<option value="">${t('Anywhere in the UAE')}</option>`+cities.map(c=>`<optgroup label="${t(c)}"><option value="city:${c}">${t('All of {c}',{c:t(c)})}</option>`+[...new Set(HOMES.filter(h=>h.city===c).map(h=>h.area))].map(a=>`<option value="${a}">${t(a)}</option>`).join('')+'</optgroup>').join('');
  $('#f-type').innerHTML=`<option value="">${t('Any type')}</option>`+TYPES[F.mode].map(x=>`<option value="${x}">${t(x)}</option>`).join('');
  const L=[...BUD[F.mode==='rent'?'rent':F.by]];if(F.max&&!L.includes(F.max)){L.push(F.max);L.sort((a,b)=>a-b)}
  $('#f-budget').innerHTML=`<option value="0">${t(F.mode==='rent'?'Any yearly rent':'Any amount')}</option>`+L.map(x=>`<option value="${x}">${t('Up to {x}',{x:short(x)})}</option>`).join('');
  $('#f-area').value=F.area;$('#f-type').value=F.type;$('#f-beds').value=F.beds;$('#f-budget').value=F.max;$('#sort').value=F.sort;
  $('#f-beds').closest('.f').hidden=F.mode==='com';
  $$('#by button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.by===F.by);b.hidden=F.mode==='rent'&&b.dataset.by==='first'});
  $('#by button').textContent=t(F.mode==='rent'?'Yearly rent':'Total price');
  $$('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===F.mode));
  $$('.nav [data-mode]').forEach(b=>b.toggleAttribute('data-on',b.dataset.mode===F.mode));
}
const countLabel=n=>t(n===0?'No exact match':n===1?'Show 1 home':'Show {n} homes',{n});
function setMode(m){if(!TYPES[m]||F.mode===m)return;F.mode=m;F.type='';F.max=0;F.beds='';if(m==='rent')F.by='price';if(m!=='off'&&F.sort==='soon')F.sort='new'}
function size(h){const f=x=>x.toLocaleString('en-US');return h.size[0]===h.size[1]?t('{a} sq ft',{a:f(h.size[0])}):t('{a} to {b} sq ft',{a:f(h.size[0]),b:f(h.size[1])})}
function beds(h){if(!h.beds)return'';const[a,b]=h.beds;if(a===b)return t('{n} bedrooms',{n:a}).replace(/^1 bedrooms/,'1 bedroom');return a===0?t('Studio to {b} bedrooms',{b}):t('{a} to {b} bedrooms',{a,b})}
const when=h=>h.q==='Ready'?t('Ready to move'):h.q==='Now'?t('Available now'):t('Handover {q}',{q:bdi(h.q)});
function split(h){if(!h.plan)return'';const L=h.plan[1]?['to reserve','while building','at handover']:['deposit','','balance'];
  return `<div class="pay"><div class="pay-bar" aria-hidden="true">${h.plan.map((p,i)=>p?`<i class="s${i}" style="flex:${p}"></i>`:'').join('')}</div><div class="pay-l">${h.plan.map((p,i)=>p?`<span class="s${i}"><b>${p}%</b> ${t(L[i])}</span>`:'').join('')}</div></div>`}
const rentSuffix=h=>h.mode==='rent'?`<small>${t('a year')}</small>`:'';
const from=h=>h.size[0]!==h.size[1]?`<small>${t('From')}</small> `:'';
function heart(h){const on=saved.includes(h.id);return `<button class="heart" type="button" data-save="${h.id}" aria-pressed="${on}" aria-label="${t(on?'Remove {n} from shortlist':'Save {n} to shortlist',{n:h.name})}">${icon('heart')}</button>`}
function card(h){return `<article class="card" data-id="${h.id}"><div class="card-img"><button type="button" class="hit" data-home="${h.id}" tabindex="-1" aria-hidden="true"><img src="${pic(h)}" alt="" loading="lazy" width="1000" height="750"></button>${h.tag?`<span class="flag">${t(h.tag)}</span>`:''}${heart(h)}</div>
<div class="card-r"><h3><button type="button" data-home="${h.id}">${bdi(h.name)}</button></h3><p class="price">${from(h)}${bdi(money(h.price))} ${rentSuffix(h)}</p></div>
<div class="card-r soft"><p>${t(h.area)}, ${t(h.city)}</p><p>${when(h)}</p></div>
<p class="spec">${[beds(h),size(h)].filter(Boolean).map(x=>`<span>${x}</span>`).join('')}</p>${split(h)}
<div class="card-a"><button class="link" type="button" data-home="${h.id}">${t(h.mode==='off'?'Plans and prices':'See this home')}${icon('go')}</button><a class="wa" data-wa="${h.id}" href="#contact" aria-label="${t('Ask about {n} on WhatsApp',{n:h.name})}">${icon('wa')}</a></div></article>`}
const mrow=h=>`<button type="button" class="mrow" data-id="${h.id}" data-home="${h.id}"><img src="${pic(h)}" alt="" loading="lazy"><span><b>${bdi(h.name)}</b><span>${t(h.area)}</span></span><em>${bdi(short(h.price))}</em></button>`;
function render(){
  const r=results();fillSelects();
  $('#go-label').textContent=countLabel(r.length);
  $('#homes-title').textContent=t(TITLE[F.mode]);
  const v=showAll?r:r.slice(0,7);$('#cards').innerHTML=v.map(card).join('');$('#cards').dataset.n=v.length;$('#map-list').innerHTML=r.map(mrow).join('');
  $('#empty').hidden=!!r.length;$('#homes-grid').classList.toggle('none',!r.length);
  const m=$('#more');m.hidden=showAll||r.length<=7;m.textContent=t('Show {n} more',{n:r.length-7});
  const C=[];
  if(F.area)C.push(['area',F.area.startsWith('city:')?t('All of {c}',{c:t(F.area.slice(5))}):t(F.area)]);
  if(F.type)C.push(['type',t(F.type)]);
  if(F.beds!=='')C.push(['beds',F.beds==='0'?t('Studio'):F.beds==='4'?t('4 or more bedrooms'):t('{n} bedrooms',{n:F.beds}).replace(/^1 bedrooms/,'1 bedroom')]);
  if(F.max)C.push(['max',t(F.mode==='rent'?'Rent up to {x}':F.by==='first'?'First payment up to {x}':'Price up to {x}',{x:bdi(short(F.max))})]);
  $('#chips').innerHTML=`<span class="n">${t(r.length===1?'1 home':'{n} homes',{n:r.length})}</span>`+C.map(([k,l])=>`<button type="button" data-clear="${k}">${l}${icon('x')}</button>`).join('')+(C.length?`<button type="button" class="clr" data-clear="all">${t('Clear all')}</button>`:'');
  pins(r)}
function reset(){Object.assign(F,{area:'',type:'',beds:'',max:0})}
const goHomes=()=>$('#homes').scrollIntoView({behavior:calm?'auto':'smooth'});

/* ---------- map ---------- */
let map,layer,marks={};
function initMap(){if(map||!window.L)return;map=L.map('map',{scrollWheelZoom:false,zoomControl:false,attributionControl:true});L.control.zoom({position:'bottomright'}).addTo(map);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',maxZoom:18}).addTo(map);
  layer=L.layerGroup().addTo(map);map.on('zoomend',spread);map.setView([25.12,55.22],11);pins(results())}
function pins(r){if(!map)return;layer.clearLayers();marks={};
  r.forEach(h=>{const m=L.marker(h.ll,{icon:L.divIcon({className:'pin',html:`<span dir="ltr">${short(h.price)}</span>`,iconSize:null}),title:h.name,alt:h.name,keyboard:true}).addTo(layer);m.on('click',()=>openHome(h.id));m.on('mouseover',()=>hot(h.id,1));m.on('mouseout',()=>hot(h.id,0));marks[h.id]=m});
  const d=r.filter(h=>h.city==='Dubai'),s=F.area||!d.length?r:d;if(s.length&&$('#map').offsetWidth)map.fitBounds(L.latLngBounds(s.map(h=>h.ll)),{...(innerWidth>1000?(lang==='ar'?{paddingTopLeft:[70,70],paddingBottomRight:[420,50]}:{paddingTopLeft:[420,70],paddingBottomRight:[70,50]}):{padding:[45,55]}),maxZoom:13,animate:false});spread()}
function spread(){const done=[];Object.values(marks).sort((a,b)=>b.getLatLng().lat-a.getLatLng().lat).forEach(m=>{const p=map.latLngToContainerPoint(m.getLatLng());let dx=0,dy=0,n=0;while(n++<12&&done.some(q=>Math.abs(q.x-p.x-dx)<96&&Math.abs(q.y-p.y-dy)<36))dy+=6;done.push({x:p.x+dx,y:p.y+dy});const e=m.getElement();e&&e.style.setProperty('--dy',dy+'px')})}
function hot(id,on){marks[id]?.getElement()?.classList.toggle('hot',!!on);marks[id]?.setZIndexOffset(on?999:0);$(`.mrow[data-id="${id}"]`)?.classList.toggle('hot',!!on)}
$('#map-list').addEventListener('pointerover',e=>{const c=e.target.closest('.mrow');$$('.mrow.hot').forEach(x=>x!==c&&hot(x.dataset.id,0));if(c&&!c.classList.contains('hot'))hot(c.dataset.id,1)});
$('#map-list').addEventListener('pointerleave',()=>$$('.mrow.hot').forEach(x=>hot(x.dataset.id,0)));

/* ---------- calculator ---------- */
const C={price:1600000,plan:0,years:2};const PP=[[20,40,40],[10,50,40],[20,60,20],[50,0,50]];
const now=new Date(),q0=now.getFullYear()*4+Math.floor(now.getMonth()/3)+1;const qn=i=>`Q${(q0+i)%4+1} ${Math.floor((q0+i)/4)}`;
function calc(){
  const [a,b,c]=PP[C.plan],n=C.years*4,mid=n-1,each=b?C.price*b/100/mid:0,dld=C.price*.04;
  $('#c-price').textContent=money(C.price);$('#c-range').style.setProperty('--p',(C.price-4e5)/76e3+'%');$('#c-range').setAttribute('aria-valuetext',money(C.price));
  $('#c-plans').innerHTML=PP.map((p,i)=>`<button type="button" data-pp="${i}" aria-pressed="${i===C.plan}"><bdi>${p.filter(Boolean).join(' / ')}</bdi></button>`).join('');
  $('#c-years').innerHTML=[1,2,3,4].map(y=>`<button type="button" data-yr="${y}" aria-pressed="${y===C.years}">${t(y===1?'1 year':y===2?'2 years':'{n} years',{n:y})}</button>`).join('');
  const st=C.price*a/100+dld,en=C.price*c/100;
  $('#s-start').textContent=money(st,1);$('#s-mid').textContent=b?money(each,1):t('Nothing');$('#s-end').textContent=money(en,1);
  $('#s-mid-n').textContent=b?t('{n} payments while it’s being built',{n:mid}):t('No payments while it’s being built');$('#s-end-n').textContent=t('{p}% of the price, when you get the keys',{p:c});
  $('#c-visa').innerHTML=C.price>=2e6?t('<b>This price can qualify for a 10-year Golden Visa.</b> The minimum is AED 2 million in property.'):t('Homes from AED 2 million can qualify for a 10-year Golden Visa. You’re {x} below.',{x:bdi(money(2e6-C.price))});
  /* each payment is a circle whose area matches the amount */
  const L=$('#chart'),W=L.clientWidth,gap=W<600?3:10,mx=Math.max(st,en,each),v=i=>i===0?st:i===n?en:each,rel=i=>Math.sqrt(v(i)/mx);let sum=0;for(let i=0;i<=n;i++)sum+=rel(i);
  const k=Math.min(W<600?112:210,(W-n*gap)/sum),every=n>8&&W<600?8:4;let o='';
  for(let i=0;i<=n;i++){const x=v(i),d=x?Math.max(9,k*rel(i)):7;o+=`<button type="button" class="b s${i===0?0:i===n?2:1}${x?'':' nil'}" data-i="${i}" aria-label="${qn(i)}: ${x?money(x,1):t('Nothing')}"><i style="width:${d}px;height:${d}px"></i>${i%every===0?`<span dir="ltr">${qn(i)}</span>`:''}</button>`}
  L.innerHTML=o;read(0);
  $('#c-find').textContent=t('Homes I can start with {x}',{x:short(C.price*a/100)});
}
function read(i){const[a,b,c]=PP[C.plan],n=C.years*4,each=b?C.price*b/100/(n-1):0;$$('#chart .b').forEach(x=>x.classList.toggle('on',+x.dataset.i===i));
  const v=i===0?C.price*(a/100+.04):i===n?C.price*c/100:each;const paid=i===n?C.price:C.price*a/100+each*i;
  $('#read').innerHTML=t('<b>{q}</b> You pay {v}. By then you’ve paid {p}% of the home.',{q:bdi(qn(i)),v:bdi(money(v,1)),p:Math.round(paid/C.price*100)})}
$('#c-range').addEventListener('input',e=>{C.price=+e.target.value;calc()});
$('#chart').addEventListener('pointerover',e=>{const b=e.target.closest('.b');b&&read(+b.dataset.i)});
['click','focusin'].forEach(k=>$('#chart').addEventListener(k,e=>{const b=e.target.closest('.b');b&&read(+b.dataset.i)}));
$('#c-find').addEventListener('click',()=>{reset();F.mode='off';F.by='first';F.max=C.price*PP[C.plan][0]/100;F.sort='low';showAll=true;render();goHomes()});

/* ---------- areas, developers, faq ---------- */
function statics(){
  areas();
  $('#dev-list').innerHTML=DEVS.map(d=>`<li><button type="button" data-dev="${d}">${bdi(d)}</button></li>`).join('');
  $('#faq-list').innerHTML=FAQ.map(([q,a],i)=>`<details${i&&innerWidth<=760?'':' open'}><summary>${t(q)}</summary><p>${t(a)}</p></details>`).join('')}
/* areas: six windows on one photo. The one you point at opens until it fills the wall */
let ar=0,z=1;
const P2={marina:'50% 62%',downtown:'50% 60%',palm:'50% 40%',bay:'50% 70%',hills:'50% 55%',abudhabi:'50% 60%'};
$('#win-bg').innerHTML=AREAS.map((x,i)=>`<img alt="" ${i?'data-':''}src="img/${x.img}.webp" loading="lazy" style="object-position:${P2[x.img]}"${i?'':' class="on"'}>`).join('');
function areas(){$('#win-cols').innerHTML=AREAS.map((x,i)=>{const L=HOMES.filter(h=>match(h,{mode:'off',area:x.a}));
  return `<button type="button" class="col${i===ar?' on':''}" data-area="${x.a}" data-i="${i}"><img src="img/${x.img}.webp" alt="" loading="lazy" style="object-position:${P2[x.img]}"><span class="col-t"><b>${t(x.n||x.a)}</b><span class="col-d"><span>${t(x.t)}</span></span><em><span>${t('Homes from {x}',{x:bdi(short(Math.min(...L.map(h=>h.price))))})}</span>${icon('go')}</em></span></button>`}).join('')}
const bg=()=>$$('#win-bg img');
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting&&innerWidth>1000){o.disconnect();bg().forEach(m=>{if(m.dataset.src)m.src=m.dataset.src})}},{rootMargin:'600px'}).observe($('#win'));
function win(i){if(i===ar)return;ar=i;$$('.col').forEach((c,k)=>c.classList.toggle('on',k===i));const m=bg()[i];if(m.dataset.src&&!m.getAttribute('src'))m.src=m.dataset.src;
  m.decode().catch(()=>{}).then(()=>{if(ar!==i)return;m.style.zIndex=++z;if(calm)return;const p=lang==='ar'?5-i:i;m.animate([{clipPath:`inset(0 ${(5-p)/6*100}% 0 ${p/6*100}%)`,transform:'scale(1.06)'},{clipPath:'inset(0 0% 0 0%)',transform:'none'}],{duration:950,easing:'cubic-bezier(.7,0,.15,1)'})})}
let wt;$('#win-cols').addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const c=e.target.closest('.col');clearTimeout(wt);if(c)wt=setTimeout(()=>win(+c.dataset.i),90)});
$('#win-cols').addEventListener('pointerleave',()=>clearTimeout(wt));
$('#win-cols').addEventListener('focusin',e=>{const c=e.target.closest('.col');if(c&&c.matches(':focus-visible'))win(+c.dataset.i)});
const ld=document.createElement('script');ld.type='application/ld+json';ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:FAQ.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});document.head.append(ld);

/* ---------- floor plan ---------- */
let fp=2,room=1;const FPP={1:1450000,2:2250000,3:3400000};
function plan(){
  const P=PLANS[fp],px=3,X=v=>v*px;let s='';
  P.rooms.forEach((r,i)=>{const[n,k,x,y,w,h]=r,on=i===room;
    s+=`<g class="rm${k?' tap':''}${on?' on':''}${k==='terrace'?' ter':''}" ${k?`data-room="${i}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${t(n)}"`:''}><rect x="${X(x)}" y="${X(y)}" width="${X(w)}" height="${X(h)}"/>`;
    const c=[X(x),X(y),X(w),X(h)];
    if(k.startsWith('bed'))s+=`<g class="fur"><rect x="${c[0]+c[2]/2-24}" y="${c[1]+26}" width="48" height="56" rx="2"/><rect x="${c[0]+c[2]/2-20}" y="${c[1]+30}" width="18" height="10" rx="2"/><rect x="${c[0]+c[2]/2+2}" y="${c[1]+30}" width="18" height="10" rx="2"/><path d="M${c[0]+c[2]/2-24} ${c[1]+48}h48"/></g>`;
    if(k==='living')s+=`<g class="fur"><path d="M${c[0]+10} ${c[1]+24}h20v44h38v20h-58z"/><rect x="${c[0]+42}" y="${c[1]+34}" width="24" height="22" rx="2"/><circle cx="${c[0]+c[2]-28}" cy="${c[1]+c[3]-32}" r="13"/></g>`;
    if(k==='kitchen')s+=`<g class="fur"><path d="M${c[0]+5} ${c[1]+c[3]-5}v-${c[3]-26}h14v${c[3]-40}h${c[2]-28}v14z"/><circle cx="${c[0]+c[2]-26}" cy="${c[1]+c[3]-12}" r="4"/></g>`;
    if(k==='bath')s+=`<g class="fur"><rect x="${c[0]+6}" y="${c[1]+c[3]-24}" width="${Math.min(46,c[2]-12)}" height="18" rx="7"/></g>`;
    if(k==='terrace')s+=`<g class="fur">${Array.from({length:Math.floor(c[2]/12)},(_,j)=>`<path d="M${c[0]+j*12+6} ${c[1]+3}v${c[3]-6}"/>`).join('')}</g>`;
    s+='</g>'});
  P.open.forEach(([x,y,w])=>s+=`<path class="gap" d="M${X(x)} ${X(y)}h${X(w)}"/>`);
  P.doors.forEach(([x,y,d])=>{const w=X(8),k=d==='u'?-1:1;s+=`<path class="gap" d="M${X(x)} ${X(y)}h${w}"/><path class="door" d="M${X(x)} ${X(y)}v${k*w}A${w} ${w} 0 0 ${d==='u'?1:0} ${X(x)+w} ${X(y)}"/>`});
  let wn='';P.win.forEach(([x,y,w])=>wn+=`<path class="winb" d="M${X(x)} ${X(y)}h${X(w)}"/><path class="winl" d="M${X(x)} ${X(y)}h${X(w)}"/>`);
  P.rooms.forEach(([n,k,x,y,w,h],i)=>{if(k&&k!=='terrace')s+=`<text x="${X(x+w/2)+(k==='bath'?11:0)}" y="${X(y)+(k==='living'||k.startsWith('bed')?16:18)}" class="${i===room?'on':''}">${t(k==='bath'?'Bath':k.startsWith('bed')?'Bed':k==='living'?'Living':n)}</text>`;else if(!k)s+=`<text class="dim" x="${X(x+w/2)}" y="${X(y+h/2)+4}">${t(n)}</text>`;else s+=`<text x="${X(x+w/2)}" y="${X(y+h/2)+4}" class="halo ${i===room?'on':''}">${t(n)}</text>`});
  $('#fp-svg').innerHTML=`<svg viewBox="-8 -8 ${X(P.w)+16} ${X(P.h)+16}" style="max-width:${fp===1?430:fp===2?560:660}px" role="group" aria-label="${t('Floor plan')}">${s}<rect class="outer" x="0" y="42" width="${X(P.w)}" height="${X(P.h)-42}"/>${wn}</svg>`;
  $('#fp-tabs').innerHTML=[1,2,3].map(n=>`<button type="button" data-fp="${n}" aria-pressed="${n===fp}">${t(n===1?'1 bedroom':'{n} bedrooms',{n})}</button>`).join('');
  const r=P.rooms[room],IM={living:'r-living',bed:'r-bed',bed2:'r-bed2',kitchen:'r-kitchen',bath:'r-bath',terrace:'r-terrace'}[r[1]],im=$('#fp-img');
  if(!im.src.endsWith(IM+'.webp')){im.classList.add('swap');const n=new Image;n.onload=()=>{im.src=n.src;im.classList.remove('swap')};n.onerror=()=>im.classList.remove('swap');n.src=`../img/${IM}.webp`}im.alt=t(r[0]);
  $('#fp-room').textContent=t(r[0]);$('#fp-size').innerHTML=bdi(`${(r[4]/10).toFixed(1)} × ${(r[5]/10).toFixed(1)} m`);
  $('#fp-facts').innerHTML=[['Price from',bdi(money(FPP[fp]))],['First payment',bdi(money(FPP[fp]*.2))],['Size',t('{a} sq ft',{a:Math.round(P.w*P.h/100*10.764).toLocaleString('en-US')})],['Handover',bdi('Q4 2028')]].map(([a,b])=>`<div><dt>${t(a)}</dt><dd>${b}</dd></div>`).join('')}
const pickRoom=(e,key)=>{const g=e.target.closest('[data-room]');if(!g)return;room=+g.dataset.room;plan();if(key)$(`[data-room="${room}"]`).focus()};
$('#fp-svg').addEventListener('click',e=>pickRoom(e));
$('#fp-svg').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pickRoom(e,1)}});

/* ---------- quiz ---------- */
const QZ=[['why','What is the home for?',[['live','To live in'],['rent','To rent out'],['visa','To get a Golden Visa'],['hol','For holidays']]],
['type','What kind of place?',[['Apartment','An apartment'],['house','A villa or townhouse'],['','I’m open']]],
['first','How much could you pay to start?',[[1e5,'up'],[3e5,'up'],[1e6,'up'],[0,'More, or not sure']]],
['when','When would you like the keys?',[['2028','By the end of 2028'],['any','I can wait for the right one']]]];
let qa={},qi=0;
function quiz(focus){const box=$('#quiz-box');
  if(qi<4){const[k,q,o]=QZ[qi];box.innerHTML=`<div class="q-top"><span>${t('Question {n} of 4',{n:qi+1})}</span>${qi?`<button type="button" class="txt" data-qback>${t('Back')}</button>`:''}</div><div class="q-prog"><i style="width:${(qi+1)*25}%"></i></div><h3 tabindex="-1">${t(q)}</h3><div class="q-o">${o.map(([v,l])=>`<button type="button" data-q="${v}">${l==='up'?t('Up to {x}',{x:bdi(short(v))}):t(l)}</button>`).join('')}</div>`}
  else{const sc=h=>{let s=0;if(!qa.type||(qa.type==='house'?['Villa','Townhouse'].includes(h.type):['Apartment','Penthouse'].includes(h.type)))s+=4;if(!+qa.first||first(h)<=+qa.first)s+=5;if(qa.when==='any'||+h.q.slice(3)<=2028)s+=2;if(qa.why==='visa'?h.price>=2e6:qa.why==='rent'?h.price<2.5e6:qa.why==='hol'?['Palm Jumeirah','Dubai Marina','Al Marjan Island'].includes(h.area):h.beds[1]>=3)s+=qa.why==='visa'?8:3;return s};
    const r=HOMES.filter(h=>h.mode==='off').map(h=>[sc(h),h]).sort((a,b)=>b[0]-a[0]||a[1].price-b[1].price).slice(0,3).map(x=>x[1]);qa.r=r.map(h=>h.id);
    const why=h=>[(!+qa.first||first(h)<=+qa.first)&&t('Start with {x}',{x:bdi(money(first(h)))}),qa.why==='visa'&&h.price>=2e6&&t('Over the Golden Visa minimum'),when(h)].filter(Boolean).slice(0,2).join(' · ');
    box.innerHTML=`<div class="q-top"><h3 tabindex="-1">${t('Start with these three')}</h3><button type="button" class="txt" data-qre>${t('Start again')}</button></div><div class="q-r">${r.map(h=>`<button type="button" data-home="${h.id}"><img src="${pic(h)}" alt=""><span><b>${bdi(h.name)}</b><span>${t(h.area)}</span><em>${why(h)}</em></span></button>`).join('')}</div><button class="btn btn-go" type="button" data-qsave>${t('Save all three to my shortlist')}</button>`}
  if(focus)$('h3',box).focus({preventScroll:true})}
$('#quiz-box').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if('q'in b.dataset){qa[QZ[qi][0]]=b.dataset.q;qi++;quiz(1)}else if('qback'in b.dataset){qi--;quiz(1)}else if('qre'in b.dataset){qi=0;qa={};quiz(1)}
  else if('qsave'in b.dataset){qa.r.forEach(id=>saved.includes(id)||saved.push(id));sync();open('shortlist')}});

/* ---------- drawers ---------- */
function open(id){const d=$('#'+id);if(id==='shortlist')list();$$('dialog[open]').forEach(x=>x!==d&&x.close());if(!d.open)d.showModal();$('.d-body',d).scrollTop=0}
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]')||e.target.closest('.m-links a'))d.close()}));
function list(){const L=saved.map(byId),B=$('#sl-body'),Ft=$('#sl-foot');
  const row=(h,add)=>`<div class="li"><img src="${pic(h)}" alt=""><div><button type="button" class="txt" data-home="${h.id}">${bdi(h.name)}</button><p>${t(h.area)}</p><p class="li-p">${bdi(money(h.price))} ${rentSuffix(h)}</p></div>${add?`<button type="button" class="btn btn-line sm" data-save="${h.id}">${t('Add')}</button>`:`<button type="button" class="icon-btn" data-save="${h.id}" aria-label="${t('Remove {n} from shortlist',{n:h.name})}">${icon('x')}</button>`}</div>`;
  const areas=L.map(h=>h.area),avg=L.length?L.reduce((s,h)=>s+h.price,0)/L.length:0,md=L[0]?.mode||'off';
  const sug=HOMES.filter(h=>!saved.includes(h.id)&&h.mode===md).sort((a,b)=>(areas.includes(b.area)-areas.includes(a.area))||(L.length?Math.abs(a.price-avg)-Math.abs(b.price-avg):b.n-a.n)).slice(0,3);
  const buy=L.filter(h=>h.plan);
  B.innerHTML=(L.length?`<div class="lis">${L.map(h=>row(h)).join('')}</div>`:`<div class="sl-0"><h3>${t('Save homes here to compare them')}</h3><p>${t('Tap the heart on any home. Then send the whole list to an adviser in one message.')}</p></div>`)
   +(buy.length>1?`<h4>${t('Side by side')}</h4><div class="cmp"><table><tr><td></td>${buy.map(h=>`<th scope="col">${bdi(h.name)}</th>`).join('')}</tr>${[['First payment',h=>bdi(short(first(h)))],['Handover',h=>h.q==='Ready'?t('Ready'):bdi(h.q)],['Sizes from',h=>t('{a} sq ft',{a:h.size[0].toLocaleString('en-US')})],['Per sq ft',h=>bdi(short(h.price/h.size[0]).replace(/\d+K$/,Math.round(h.price/h.size[0]*RATE[cur]).toLocaleString('en-US')))]].map(([l,f])=>`<tr><th scope="row">${t(l)}</th>${buy.map(h=>`<td>${f(h)}</td>`).join('')}</tr>`).join('')}</table></div>`:'')
   +(sug.length?`<h4>${t(L.length?'Buyers often compare these too':'Start with one of these')}</h4><div class="lis">${sug.map(h=>row(h,1)).join('')}</div>`:'');
  Ft.innerHTML=L.length?`<a class="btn btn-go" data-wa="list" href="#contact">${icon('wa')}<span>${t('Send my list on WhatsApp')}</span></a><button type="button" class="btn btn-line" data-sheet="list">${t('Get all the brochures')}</button>`:`<button type="button" class="btn btn-ink" data-close>${t('Keep looking')}</button>`}
function sync(){store.set('saved',saved);$$('[data-count]').forEach(b=>{b.textContent=saved.length;b.hidden=!saved.length});
  $$('.heart').forEach(b=>{const on=saved.includes(b.dataset.save);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',t(on?'Remove {n} from shortlist':'Save {n} to shortlist',{n:byId(b.dataset.save).name}))});if($('#shortlist').open)list()}
let tt;function toast(m){const e=$('#toast');e.innerHTML=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3800)}
const lead=(btn,about)=>`<form class="form" data-form="lead" data-about="${about}" novalidate><label class="full"><span>${t('Your name')}</span><input name="name" autocomplete="name" required></label><label class="full"><span>${t('Phone or WhatsApp')}</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+971" dir="ltr" required></label><button class="btn btn-go full" type="submit">${t(btn)}</button><p class="form-msg full" role="status"></p></form>`;
function openHome(id){const h=byId(id);$('#sh-title').textContent=h.name;const b=h.plan&&h.plan.map(p=>h.price*p/100);
  $('#sh-body').innerHTML=`<div class="sh-img"><img src="${pic(h)}" alt="">${heart(h)}</div><p class="price">${from(h)}${bdi(money(h.price))} ${rentSuffix(h)}</p><p class="where">${t(h.area)}, ${t(h.city)} · ${bdi(t(h.dev))}</p><p class="spec">${[t(h.type),beds(h),size(h),when(h)].filter(Boolean).map(x=>`<span>${x}</span>`).join('')}</p>
  ${b?`<h4>${t('What you pay')}</h4>${split(h)}<dl class="lines"><div><dt>${t(h.plan[1]?'To reserve':'Deposit')}</dt><dd>${bdi(money(b[0]))}</dd></div>${b[1]?`<div><dt>${t('While it’s being built')}</dt><dd>${bdi(money(b[1]))}</dd></div>`:''}<div><dt>${t(h.plan[1]?'At handover':'Balance')}</dt><dd>${bdi(money(b[2]))}</dd></div><div><dt>${t('Land registration fee, 4%')}</dt><dd>${bdi(money(h.price*.04))}</dd></div></dl>`:''}
  <h4>${t(h.mode==='off'?'Get floor plans, brochure and unit prices':'Book a viewing or ask a question')}</h4>${lead(h.mode==='off'?'Send them to me':'Contact me about this home',h.name)}<a class="btn btn-line wide-b" data-wa="${h.id}" href="#contact">${icon('wa')}<span>${t('Ask on WhatsApp instead')}</span></a>`;open('sheet')}
function sheet(k,dev){const T={ask:['Tell us what you want','Area, size, budget, or just a feeling. An adviser will look for it.','Find it for me'],plan:['Your payment plan','We’ll send this plan as a PDF, with homes that match it.','Send me this plan'],floor:['Marsa Row floor plan','We’ll send the {n} bedroom layout with exact sizes and current unit prices.','Send me this floor plan'],list:['Brochures for your shortlist','One message with every brochure and price list you saved.','Send me the brochures'],dev:['Homes by {d}','We’ll send what {d} has open now, with prices and payment plans.','Send me the list']}[k];
  const v={n:fp,d:dev};$('#sh-title').textContent=t(T[0],v);$('#sh-body').innerHTML=(k==='floor'?`<div class="sh-plan">${$('#fp-svg').innerHTML.replace(/tabindex="0"|role="button"/g,'')}</div>`:'')+`<p class="lead">${t(T[1],v)}</p>`+(k==='plan'?`<dl class="lines">${[['Home price',C.price],['To start',C.price*(PP[C.plan][0]/100+.04)],['At handover',C.price*PP[C.plan][2]/100]].map(([a,b])=>`<div><dt>${t(a)}</dt><dd>${bdi(money(b,1))}</dd></div>`).join('')}</dl>`:'')+lead(T[2],k);open('sheet')}

/* ---------- forms ---------- */
document.addEventListener('submit',e=>{const f=e.target;if(f.id==='search'){e.preventDefault();render();goHomes();return}if(!f.dataset.form)return;e.preventDefault();
  let bad;$$('[required]',f).forEach(i=>{const v=i.value.trim(),ok=i.type==='tel'?(v.match(/\d/g)||[]).length>=7:v.length>1;i.setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=i});
  const m=$('.form-msg',f);if(bad){m.className='form-msg full err';m.textContent=t(bad.type==='tel'?'Add a phone number with the country code, so we can reach you.':'Add your name, so we know who to reply to.');bad.focus();return}
  const n=f.elements.name.value.trim().split(' ')[0];m.className='form-msg full ok';m.textContent=t('Thank you, {n}. This is a design preview, so nothing was sent. On the live site this goes to your CRM.',{n});f.querySelector('[type=submit]').disabled=true});
document.addEventListener('input',e=>{if(e.target.matches('[aria-invalid=true]'))e.target.removeAttribute('aria-invalid')});

/* ---------- clicks ---------- */
document.addEventListener('click',e=>{const g=s=>e.target.closest(s);let b;
  if(b=g('[data-wa]')){e.preventDefault();const k=b.dataset.wa,h=byId(k);const msg=k==='list'?t('Hi, I’d like details on these homes:')+'\n'+saved.map(i=>{const x=byId(i);return `• ${x.name}, ${x.area}, ${money(x.price)}`}).join('\n'):h?t('Hi, I’d like the floor plans and prices for {n} in {a}.',{n:h.name,a:h.area}):t('Hi, I’m looking for a home in the UAE. Can you help?');window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank','noopener');return}
  if(b=g('[data-save]')){const id=b.dataset.save,i=saved.indexOf(id);i<0?saved.push(id):saved.splice(i,1);sync();if(!$('#shortlist').open)toast(i<0?`${t('Saved to your shortlist')} <button type="button" data-open="shortlist">${t('View')}</button>`:t('Removed from your shortlist'));return}
  if(b=g('[data-open]')){open(b.dataset.open);return}
  if(b=g('[data-home]')){openHome(b.dataset.home);return}
  if(b=g('[data-sheet]')){sheet(b.dataset.sheet);return}
  if(b=g('[data-dev]')){sheet('dev',b.dataset.dev);return}
  if(b=g('[data-mode]')){setMode(b.dataset.mode);showAll=false;render();return}
  if(b=g('[data-by]')){F.by=b.dataset.by;F.max=0;render();return}
  if(b=g('[data-clear]')){const k=b.dataset.clear;k==='all'?reset():F[k]=k==='max'?0:'';render();return}
  if(b=g('[data-area]')){reset();F.mode='off';F.area=b.dataset.area;render();goHomes();return}
  if(b=g('[data-f]')){reset();F.mode='off';const[k,v]=b.dataset.f.split(':');F[k]=v;render();return}
  if(b=g('[data-pp]')){C.plan=+b.dataset.pp;calc();$(`[data-pp="${C.plan}"]`).focus();return}
  if(b=g('[data-yr]')){C.years=+b.dataset.yr;calc();$(`[data-yr="${C.years}"]`).focus();return}
  if(b=g('[data-fp]')){fp=+b.dataset.fp;room=1;plan();$(`[data-fp="${fp}"]`).focus();return}
  if(b=g('[data-soon]')){e.preventDefault();toast(t('This article opens on the full website.'));return}
  if(b=g('[data-lang]')){lang=lang==='ar'?'en':'ar';store.set('lang',lang);apply();return}
  if(b=g('[data-go]')){$('#notes').close();const s=$(`[data-note="${b.dataset.go}"]`);if(!s)return;if(b.dataset.go==='map')view('map');s.scrollIntoView({behavior:calm?'auto':'smooth',block:b.dataset.go==='search'||b.dataset.go==='map'?'center':'start'});s.classList.add('lit');setTimeout(()=>s.classList.remove('lit'),2200)}
});
[['#f-area','area'],['#f-type','type'],['#f-beds','beds'],['#f-budget','max'],['#sort','sort']].forEach(([s,k])=>$(s).addEventListener('change',e=>{F[k]=k==='max'?+e.target.value:e.target.value;render()}));
$('#more').addEventListener('click',()=>{showAll=true;render();$$('.card h3 button')[7]?.focus({preventScroll:true})});
$('#reset').addEventListener('click',()=>{reset();render()});
$('#bar-search').addEventListener('click',()=>$('#search').scrollIntoView({behavior:calm?'auto':'smooth',block:'center'}));
function view(k){const on=k==='map';$('#homes-grid').classList.toggle('show-map',on);$$('#view button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===k));if(on){initMap();map?.invalidateSize();pins(results())}}
$('#view').addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b)view(b.dataset.view)});
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;calc()}});
$$('[data-cur]').forEach(s=>s.addEventListener('change',()=>{cur=s.value;store.set('cur',cur);$$('[data-cur]').forEach(x=>x.value=cur);all()}));

/* ---------- hero: the towers go up one by one, in front of the headline ---------- */
const CUTS=[0,23.6,34.4,46.6,62,71.4,78.2,87.6,100],ORDER=[3,1,2,0,4,2,1,3],src=innerWidth<=760?'img/towers-m.webp':'img/towers.webp',sc=$('#scene');
sc.innerHTML=`<div class="sc-in">${CUTS.slice(0,-1).map((a,i)=>`<img src="${src}" alt="" style="clip-path:inset(0 ${100-CUTS[i+1]}% 0 ${a}%);--d:${(.15+ORDER[i]*.17).toFixed(2)}s">`).join('')}<img class="quay" src="${src}" alt=""></div>`;
const up=()=>requestAnimationFrame(()=>sc.classList.add('up'));const im0=$('img',sc);im0.decode().then(up,up);
if(!calm&&innerWidth>760){let k=0;addEventListener('scroll',()=>{if(k||scrollY>1100)return;k=requestAnimationFrame(()=>{k=0;$('.hero h1').style.transform=`translateY(${scrollY*.28}px)`})},{passive:true})}

/* ---------- language ---------- */
const texts=[],attrs=[];
(()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeValue.trim()&&!n.parentElement.closest('[data-no],script,style,svg,#cards,#chips')?1:2});while(w.nextNode())texts.push([w.currentNode,w.currentNode.nodeValue.trim()]);
$$('[aria-label],[alt]').forEach(e=>{if(e.closest('[data-no]'))return;['aria-label','alt'].forEach(a=>{const v=e.getAttribute(a);v&&attrs.push([e,a,v])})})})();
function all(){render();calc();statics();plan();quiz();sync()}
function apply(){const h=document.documentElement;h.lang=lang;h.dir=lang==='ar'?'rtl':'ltr';texts.forEach(([n,s])=>{if(n.isConnected)n.nodeValue=t(s)});attrs.forEach(([e,a,s])=>e.setAttribute(a,t(s)));$$('[data-lang]').forEach(b=>{b.textContent=lang==='ar'?'English':'العربية';b.lang=lang==='ar'?'en':'ar'});$$('[data-cur]').forEach(s=>s.value=cur);all();map?.invalidateSize()}
window.__texts=()=>texts.map(x=>x[1]).concat(attrs.map(x=>x[2]));

const N2={hero:['The city goes up in front of the headline','Off-plan means buying something that isn’t finished. So the towers rise one by one when the page opens, in front of the words. It’s a big first impression, and it tells the story without a single extra sentence. This is the main difference from Version 1, where visitors drag a line between the drawing and the city.'],
homes:['Large photos, few words','Homes come straight after search. The photos are much bigger than in Version 1, and the price sits next to the name so people can scan down the page quickly. The thin line shows how the payments are split.'],
map:['List or map, one tap','Version 1 keeps a small map beside the list. Here the map gets the full width when somebody wants it, with the homes listed on top of it. The page stays calm for everybody else.'],
plan:['Payments you can see','Each circle is one payment, and its size matches the amount. In two seconds the buyer sees the shape of the whole plan: one bigger payment, several small ones, then the last one. Then the button turns that answer into matching homes.'],
areas:['Six windows on the city','Point at a place and its window opens until it fills the whole wall. Name and lowest price are always visible, so nobody clicks into an area they can’t afford. One click filters the homes.'],
feature:['Step inside the room','The photo is the hero here and the floor plan sits next to it, like a remote control. Asking for a floor plan is an easy first step, and the most natural moment to ask for a phone number.'],
safe:['The building grows with each step','By now the visitor likes a home, and the next thought is “is my money safe?” Four steps, and the building gets taller with each one. It turns a legal topic into something people can follow.'],
devs:['Developers','Big names that are quick to scan. We kept them as text until you confirm which developers you work with and may show logos for.'],
faq:['Every answer already open','On a computer nobody has to click to read an answer. On a phone they open one at a time to keep the page short. The answers are also marked up so search engines can read them.'],
contact:['One short form, or WhatsApp','Only name and phone are required. The page ends with the same skyline idea it started with, so the last thing people see is what they came for.']};
const seen={};NOTES.forEach(n=>{const k=n[0];if(N2[k]&&!seen[k]){seen[k]=1;n[1]=N2[k][0];n[2]=N2[k][1]}});
$('#notes-body').innerHTML=`<p class="lead">The reason behind each part of the page, in the order a visitor sees it.</p>`+NOTES.map(([k,h,p])=>`<section><h3>${h}</h3><p>${p}</p>${k?`<button type="button" class="txt" data-go="${k}">Show me</button>`:''}</section>`).join('');
if(new URLSearchParams(location.search).has('clean'))$$('.why,.why-link').forEach(b=>b.remove());
new IntersectionObserver(e=>document.body.classList.toggle('past',!e[0].isIntersecting)).observe($('#search'));
addEventListener('scroll',()=>document.body.classList.toggle('moved',scrollY>30),{passive:true});document.body.classList.toggle('moved',scrollY>30);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();$('.steps').classList.add('go')}},{threshold:.2}).observe($('.steps'));
apply();
})();
