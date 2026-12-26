/* Listing page and detail page, shared by both versions.
   <html data-v="1|2" data-page="list|home"> decides the layout; data and behaviour are the same. */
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
const byId=id=>HOMES.find(h=>h.id===id);

const V=+document.documentElement.dataset.v,PAGE=document.documentElement.dataset.page,Q=new URLSearchParams(location.search);
const im=k=>(V===2?'../../img/':'../img/')+k+'.webp',pic=h=>V===2&&h.id==='marsa'?'../img/marsa.webp':im(h.img);
const url=id=>`../property/?id=${id}`;
const lurl=o=>{const p=new URLSearchParams;for(const k in o)if(o[k]!==''&&o[k]!=null&&o[k]!==false&&o[k]!==0)p.set(k,o[k]===true?1:o[k]);return'../listings/?'+p};
const BIG=['cube','gulf','marina','orange','palm','stone','terrace','twin','white'].map(x=>'p-'+x);
const shots=h=>{const L=[[PAGE==='home'&&BIG.includes(h.img)?im(h.img.replace('p-','h-')):pic(h),h.mode==='com'?'Inside':CAP[h.img]||'Outside'],...MORE[h.id].g.map(k=>[im(k),CAP[k]])];if(PLACE[h.area])L.push([im(PLACE[h.area]),h.area]);return L};
const KIND={off:'Off-plan homes',ready:'Homes ready to move into',rent:'Homes to rent',com:'Offices and shops'};

/* ---------- filters ---------- */
const F={mode:'off',area:'',type:'',beds:'',by:'price',max:0,sort:'new',ho:'',visa:false};
const TYPES={off:['Apartment','Penthouse','Townhouse','Villa'],ready:['Apartment','Villa'],rent:['Apartment'],com:['Office','Retail']};
const BUD={price:[1e6,2e6,3e6,5e6,1e7,2e7],first:[1e5,2e5,3e5,5e5,1e6,3e6],rent:[1e5,1.5e5,2e5,3e5]};
const qi=h=>h.q==='Ready'||h.q==='Now'?0:+h.q.slice(3)*4+ +h.q[1]-1;
function match(h,o=F){
  if(h.mode!==o.mode)return false;
  if(o.area&&!(o.area.startsWith('city:')?h.city===o.area.slice(5):h.area===o.area))return false;
  if(o.type&&h.type!==o.type)return false;
  if(o.beds!==''&&o.beds!=null&&h.beds){const b=+o.beds;if(b===4?h.beds[1]<4:(b<h.beds[0]||b>h.beds[1]))return false}
  if(o.max&&(o.by==='first'&&o.mode!=='rent'?first(h):h.price)>o.max)return false;
  if(o.ho&&qi(h)>+o.ho*4+3)return false;
  if(o.visa&&h.price<2e6)return false;
  return true}
const results=()=>HOMES.filter(h=>match(h)).sort({new:(a,b)=>b.n-a.n,low:(a,b)=>a.price-b.price,first:(a,b)=>first(a)-first(b),soon:(a,b)=>qi(a)-qi(b)}[F.sort]);
function size(h){const f=x=>x.toLocaleString('en-US');return h.size[0]===h.size[1]?t('{a} sq ft',{a:f(h.size[0])}):t('{a} to {b} sq ft',{a:f(h.size[0]),b:f(h.size[1])})}
function beds(h){if(!h.beds)return'';const[a,b]=h.beds;if(a===b)return t('{n} bedrooms',{n:a}).replace(/^1 bedrooms/,'1 bedroom');return a===0?t('Studio to {b} bedrooms',{b}):t('{a} to {b} bedrooms',{a,b})}
const when=h=>h.q==='Ready'?t('Ready to move'):h.q==='Now'?t('Available now'):t('Handover {q}',{q:bdi(h.q)});
function split(h){if(!h.plan)return'';const L=h.plan[1]?['to reserve','while building','at handover']:['deposit','','balance'];
  return `<div class="pay"><div class="pay-bar" aria-hidden="true">${h.plan.map((p,i)=>p?`<i class="s${i}" style="flex:${p}"></i>`:'').join('')}</div><div class="pay-l">${h.plan.map((p,i)=>p?`<span class="s${i}"><b>${p}%</b> ${t(L[i])}</span>`:'').join('')}</div></div>`}
const rentSuffix=h=>h.mode==='rent'?`<small>${t('a year')}</small>`:'';
const from=h=>h.size[0]!==h.size[1]?`<small>${t('From')}</small> `:'';
function heart(h){const on=saved.includes(h.id);return `<button class="heart" type="button" data-save="${h.id}" aria-pressed="${on}" aria-label="${t(on?'Remove {n} from shortlist':'Save {n} to shortlist',{n:h.name})}">${icon('heart')}</button>`}

const wide=(h,n)=>`<a class="btn ${V===1?'btn-ink':'btn-line'}" href="${url(h.id)}">${t(h.mode==='off'?'Plans and prices':'See this home')}</a>`;
const wa=h=>`<a class="${V===1?'btn btn-line sq':'wa'}" data-wa="${h.id}" href="#" aria-label="${t('Ask about {n} on WhatsApp',{n:h.name})}">${icon('wa')}</a>`;
const spec=h=>`<p class="spec">${[beds(h),size(h)].filter(Boolean).map(x=>`<span>${x}</span>`).join('')}</p>`;
const start=h=>h.mode==='rent'?t('{x} a month if paid monthly',{x:bdi(money(h.price/12,1))}):t(h.plan[1]?'First payment {x}':'Deposit {x}',{x:bdi(money(first(h)))});

/* small card, used under "similar homes" and when nothing matches */
const small=h=>`<article class="card" data-id="${h.id}"><div class="card-img"><a href="${url(h.id)}" tabindex="-1" aria-hidden="true"><img src="${pic(h)}" alt="" loading="lazy" width="1000" height="750"></a>${h.tag?`<span class="flag">${t(h.tag)}</span>`:''}${heart(h)}</div><div class="card-r"><h3><a href="${url(h.id)}">${bdi(h.name)}</a></h3><p class="price">${from(h)}${bdi(money(h.price))} ${rentSuffix(h)}</p></div><p class="where">${t(h.area)}, ${t(h.city)}</p>${spec(h)}<p class="start">${start(h)}</p></article>`;
/* Version 1: a row, made for comparing */
const row1=h=>`<article class="row card" data-id="${h.id}"><div class="card-img"><a href="${url(h.id)}" tabindex="-1" aria-hidden="true"><img src="${pic(h)}" alt="" loading="lazy" width="1000" height="750"></a>${h.tag?`<span class="flag">${t(h.tag)}</span>`:''}${heart(h)}</div>
<div class="row-b"><div class="row-t"><div><h3><a href="${url(h.id)}">${bdi(h.name)}</a></h3><p class="where">${t(h.area)}, ${t(h.city)}</p></div><div class="row-p"><p class="price">${from(h)}${bdi(money(h.price))} ${rentSuffix(h)}</p><p class="start">${start(h)}</p></div></div>
<p class="spec">${[t(h.type),beds(h),size(h),when(h)].filter(Boolean).map(x=>`<span>${x}</span>`).join('')}</p>${split(h)}<div class="card-a">${wide(h)}${wa(h)}</div></div></article>`;
/* Version 2: a large photo you can flick through */
const row2=h=>{const S=shots(h).slice(0,4);return `<article class="card big" data-id="${h.id}"><div class="card-img"><a class="scrub" href="${url(h.id)}" tabindex="-1" aria-hidden="true">${S.map(([s],i)=>`<img src="${s}" alt="" loading="lazy" width="1000" height="750">`).join('')}</a><span class="dots" aria-hidden="true">${S.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</span>${h.tag?`<span class="flag">${t(h.tag)}</span>`:''}${heart(h)}</div>
<div class="card-r"><h3><a href="${url(h.id)}">${bdi(h.name)}</a></h3><p class="price">${from(h)}${bdi(money(h.price))} ${rentSuffix(h)}</p></div><div class="card-r soft"><p>${t(h.area)}, ${t(h.city)}</p><p>${when(h)}</p></div>${spec(h)}${split(h)}
<div class="card-a"><a class="link" href="${url(h.id)}">${t(h.mode==='off'?'Plans and prices':'See this home')}${icon('go')}</a>${wa(h)}</div></article>`};
const ask=n=>V===1?`<div class="ask-row"><div><h3>${t('Haven’t seen it yet?')}</h3><p>${t('Tell us what’s missing. An adviser will check homes that aren’t listed here.')}</p></div><button class="btn btn-go" type="button" data-sheet="ask">${t('Tell us what you want')}</button></div>`
 :`<div class="ask-tile${n%2?'':' full'}"><h3>${t('Haven’t seen it yet?')}</h3><p>${t('Tell us what’s missing. An adviser will check homes that aren’t listed here.')}</p><div><button class="btn btn-ink" type="button" data-sheet="ask">${t('Tell us what you want')}</button><a class="btn btn-line" href="../#quiz">${t('Try the four questions')}</a></div></div>`;
const mrow=h=>`<a class="mrow" data-id="${h.id}" href="${url(h.id)}"><img src="${pic(h)}" alt="" loading="lazy"><span><b>${bdi(h.name)}</b><span>${t(h.area)}</span></span><em>${bdi(short(h.price))}</em></a>`;

/* ---------- map ---------- */
let map,layer,marks={};
function initMap(){if(map||!window.L)return;map=L.map('map',{scrollWheelZoom:false,zoomControl:false,attributionControl:true});L.control.zoom({position:'bottomright'}).addTo(map);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',maxZoom:18}).addTo(map);
  layer=L.layerGroup().addTo(map);map.on('zoomend',spread);map.setView([25.12,55.22],11);pins(results())}
function pins(r){if(!map)return;layer.clearLayers();marks={};
  r.forEach(h=>{const m=L.marker(h.ll,{icon:L.divIcon({className:'pin',html:`<span dir="ltr">${short(h.price)}</span>`,iconSize:null}),title:h.name,alt:h.name,keyboard:true}).addTo(layer);m.on('click',()=>location.href=url(h.id));m.on('mouseover',()=>hot(h.id,1));m.on('mouseout',()=>hot(h.id,0));marks[h.id]=m});
  const d=r.filter(h=>h.city==='Dubai'),s=F.area||!d.length?r:d;if(s.length&&$('#map').offsetWidth)map.fitBounds(L.latLngBounds(s.map(h=>h.ll)),{...(V===2&&innerWidth>1000?(lang==='ar'?{paddingTopLeft:[70,70],paddingBottomRight:[420,50]}:{paddingTopLeft:[420,70],paddingBottomRight:[70,50]}):{padding:[55,55]}),maxZoom:13,animate:false});spread()}
function spread(){const done=[];Object.values(marks).sort((a,b)=>b.getLatLng().lat-a.getLatLng().lat).forEach(m=>{const p=map.latLngToContainerPoint(m.getLatLng());let dx=0,dy=0,n=0;while(n++<12&&done.some(q=>Math.abs(q.x-p.x-dx)<96&&Math.abs(q.y-p.y-dy)<36))dy+=6;done.push({x:p.x+dx,y:p.y+dy});const e=m.getElement();e&&e.style.setProperty('--dy',dy+'px')})}
function hot(id,on){marks[id]?.getElement()?.classList.toggle('hot',!!on);marks[id]?.setZIndexOffset(on?999:0);$$(`[data-id="${id}"]`).forEach(x=>x.classList.toggle('hot',!!on))}
document.addEventListener('pointerover',e=>{const c=e.target.closest('.row,.mrow');$$('.row.hot,.mrow.hot').forEach(x=>x!==c&&hot(x.dataset.id,0));if(c&&!c.classList.contains('hot'))hot(c.dataset.id,1)});

/* ---------- listing page ---------- */
function readUrl(){for(const k of['area','type','beds','sort','ho'])if(Q.get(k)!=null)F[k]=Q.get(k);if(TYPES[Q.get('mode')])F.mode=Q.get('mode');if(Q.get('by')==='first'&&F.mode!=='rent')F.by='first';F.max=+Q.get('max')||0;F.visa=Q.get('visa')==='1';
  if(F.area&&!HOMES.some(h=>h.area===F.area||'city:'+h.city===F.area))F.area='';if(!TYPES[F.mode].includes(F.type))F.type='';if(!['new','low','first','soon'].includes(F.sort))F.sort='new';if(!['','2027','2028','2029'].includes(F.ho))F.ho='';if(!['','0','1','2','3','4'].includes(F.beds))F.beds=''}
const reset=()=>Object.assign(F,{area:'',type:'',beds:'',max:0,ho:'',visa:false});
function setMode(m){if(F.mode===m)return;Object.assign(F,{mode:m,type:'',beds:'',max:0,ho:'',visa:false});if(m==='rent')F.by='price';if(m!=='off'&&F.sort==='soon')F.sort='new'}
function fillSelects(){
  const cities=[...new Set(HOMES.map(h=>h.city))],opt=(v,l)=>`<option value="${v}">${l}</option>`;
  $('#f-area').innerHTML=opt('',t('Anywhere in the UAE'))+cities.map(c=>`<optgroup label="${t(c)}">${opt('city:'+c,t('All of {c}',{c:t(c)}))}${[...new Set(HOMES.filter(h=>h.city===c).map(h=>h.area))].map(a=>opt(a,t(a))).join('')}</optgroup>`).join('');
  $('#f-type').innerHTML=opt('',t('Any type'))+TYPES[F.mode].map(x=>opt(x,t(x))).join('');
  const L=[...BUD[F.mode==='rent'?'rent':F.by]];if(F.max&&!L.includes(F.max)){L.push(F.max);L.sort((a,b)=>a-b)}
  $('#f-budget').innerHTML=opt(0,t(F.mode==='rent'?'Any yearly rent':'Any amount'))+L.map(x=>opt(x,t('Up to {x}',{x:short(x)}))).join('');
  $('#f-ho').innerHTML=opt('',t('Any time'))+[2027,2028,2029].map(y=>opt(y,t('By the end of {y}',{y}))).join('');
  [['#f-area','area'],['#f-type','type'],['#f-beds','beds'],['#f-budget','max'],['#f-ho','ho'],['#sort','sort']].forEach(([s,k])=>$(s).value=F[k]);
  $('#f-beds').closest('.f').hidden=F.mode==='com';$('#f-ho').closest('.f').hidden=F.mode!=='off';$('.f-visa').hidden=F.mode==='rent';$('.f-visa').setAttribute('aria-pressed',F.visa);
  $('#sort [value=soon]').hidden=F.mode!=='off';$('#sort [value=first]').hidden=F.mode==='rent';
  $$('#by button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.by===F.by);b.hidden=F.mode==='rent'&&b.dataset.by==='first'});
  $('#by button').textContent=t(F.mode==='rent'?'Yearly rent':'Total price');
  $$('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===F.mode))}
const where=()=>F.area?t(F.area.replace('city:','')):'';
const LEAD={off:'New homes that are still being built. You reserve with a first payment and pay the rest in stages.',ready:'Finished homes you can view this week.',rent:'Homes for a yearly contract, with the rent and deposit shown up front.',com:'Space for your team or your shop, finished or still being built.'};
function render(){
  const r=results(),card=V===1?row1:row2;fillSelects();
  const kind=F.mode==='off'&&F.type?`Off-plan ${F.type.toLowerCase()}s`:KIND[F.mode],title=t('{k} in {a}',{k:t(kind),a:where()||t('the UAE')});
  $('#homes-title').textContent=title;document.title=title+' | Plotline Properties';
  $('#lead').textContent=t(AREAS.find(x=>x.a===F.area)?.t||LEAD[F.mode]);
  $('#crumbs').innerHTML=`<a href="../">${t('Home')}</a>${where()?`<a href="${lurl({mode:F.mode})}">${t(KIND[F.mode])}</a><span>${where()}</span>`:`<span>${t(KIND[F.mode])}</span>`}`;
  const cards=r.map(card),n=r.length;if(n)cards.splice(V===2&&n%2===0?Math.min(4,n):Math.min(4,n),0,ask(n));
  $('#cards').innerHTML=cards.join('');$('#map-list')&&($('#map-list').innerHTML=r.map(mrow).join(''));
  $('#lg').classList.toggle('none',!n);$('#empty').hidden=!!n;
  if(!n){const o=HOMES.filter(h=>h.mode===F.mode).map(h=>[(F.area&&(h.area===F.area||'city:'+h.city===F.area)?3:0)+(F.type===h.type?2:0)+(F.max&&h.price<=F.max*1.6?2:0),h]).sort((a,b)=>b[0]-a[0]||a[1].price-b[1].price).slice(0,V===1?2:3);$('#near').innerHTML=o.map(x=>small(x[1])).join('')}
  const C=[];
  if(F.area)C.push(['area',F.area.startsWith('city:')?t('All of {c}',{c:where()}):where()]);
  if(F.type)C.push(['type',t(F.type)]);
  if(F.beds!=='')C.push(['beds',F.beds==='0'?t('Studio'):F.beds==='4'?t('4 or more bedrooms'):t('{n} bedrooms',{n:F.beds}).replace(/^1 bedrooms/,'1 bedroom')]);
  if(F.max)C.push(['max',t(F.mode==='rent'?'Rent up to {x}':F.by==='first'?'First payment up to {x}':'Price up to {x}',{x:bdi(short(F.max))})]);
  if(F.ho)C.push(['ho',t('By the end of {y}',{y:F.ho})]);if(F.visa)C.push(['visa',t('Over AED 2 million')]);
  $('#chips').innerHTML=`<span class="n">${t(n===1?'1 home':'{n} homes',{n})}</span>`+C.map(([k,l])=>`<button type="button" data-clear="${k}">${l}${icon('x')}</button>`).join('')+(C.length?`<button type="button" class="clr" data-clear="all">${t('Clear all')}</button><button type="button" class="clr" data-sheet="alert">${t('Tell me about new ones')}</button>`:'');
  $('#else').innerHTML=AREAS.map(x=>{const two=(L,n)=>`<span class="el-t"><b>${n}</b><span>${F.mode==='rent'?t(L.length===1?'1 home':'{n} homes',{n:L.length}):t(F.mode==='com'?'From {x}':L.length===1?'1 home from {x}':'{n} homes from {x}',{n:L.length,x:bdi(short(Math.min(...L.map(h=>h.price))))})}</span></span><i>${icon('go')}</i>`;const L=HOMES.filter(h=>match(h,{mode:F.mode,area:x.a}));return L.length&&x.a!==F.area?`<a href="${lurl({mode:F.mode,area:x.a})}"><img src="${im('place-'+x.img)}" alt="" loading="lazy" style="object-position:${x.p}">${V===2?two(L,t(x.n||x.a)):`<b>${t(x.n||x.a)}</b><span>${t(L.length===1?'1 home':'{n} homes',{n:L.length})}</span>`}</a>`:''}).join('');$('#else').dataset.n=$('#else').children.length;$('.else').hidden=!$('#else').children.length;
  $$('.nav a[href*="mode="]').forEach(a=>a.toggleAttribute('data-on',a.href.includes('mode='+F.mode)));
  $('.f-more b')&&($('.f-more b').textContent=[F.type,F.beds,F.max,F.ho,F.visa].filter(Boolean).length||'');
  const u=lurl({mode:F.mode,area:F.area,type:F.type,beds:F.beds,by:F.max&&F.by==='first'?'first':'',max:F.max,ho:F.ho,visa:F.visa,sort:F.sort==='new'?'':F.sort});history.replaceState(null,'',u.replace('../listings/',''));
  $('.bar [data-view] span').textContent=t($('#lg').classList.contains('show-map')?'List':'Map');pins(r);$$('.scrub').forEach(scrubInit)}
function scrubInit(s){const d=$$('i',s.nextElementSibling);s.addEventListener('scroll',()=>{const i=Math.round(Math.abs(s.scrollLeft)/s.clientWidth);d.forEach((x,k)=>x.classList.toggle('on',k===i))},{passive:true})}
document.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const s=e.target.closest?.('.scrub');if(!s)return;const b=s.getBoundingClientRect(),n=s.children.length,p=(e.clientX-b.left)/b.width,i=Math.max(0,Math.min(n-1,Math.floor((lang==='ar'?1-p:p)*n)));if(+s.dataset.i!==i){s.dataset.i=i;s.scrollLeft=(lang==='ar'?-1:1)*i*s.clientWidth}});
function view(k){const on=k==='toggle'?!$('#lg').classList.contains('show-map'):k==='map';k=on?'map':'list';const b=$('.bar [data-view]');$('span',b).textContent=t(on?'List':'Map');$('#lg').classList.toggle('show-map',on);$$('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view==='toggle'?on:b.dataset.view===k));if(on){initMap();map?.invalidateSize();pins(results())}}

/* ---------- detail page ---------- */
const now=new Date(),q0=now.getFullYear()*4+Math.floor(now.getMonth()/3)+1;const qn=i=>`Q${(q0+i)%4+1} ${Math.floor((q0+i)/4)}`;
const H=HOMES.find(h=>h.id===Q.get('id'))||HOMES[0];let U=0,room=1,CH=1;const M={dep:20,yrs:25};
/* sizes: from the entry when it has them, otherwise spread evenly between the smallest and largest home */
const units=h=>MORE[h.id].u||(!h.beds||h.beds[0]===h.beds[1]?[[h.beds?h.beds[0]:null,h.size[0],h.price]]:Array.from({length:h.beds[1]-h.beds[0]+1},(_,i,n=h.beds[1]-h.beds[0])=>{const s=Math.round((h.size[0]+(h.size[1]-h.size[0])*i/n)/5)*5;return[h.beds[0]+i,i===0?h.size[0]:i===n?h.size[1]:s,i?Math.round(h.price*(s/h.size[0])**.95/1e4)*1e4:h.price]}));
const uname=u=>u[0]==null?t(H.type):u[0]===0?t('Studio'):t(u[0]===1?'1 bedroom':'{n} bedrooms',{n:u[0]});
const sqft=n=>t('{a} sq ft',{a:n.toLocaleString('en-US')});
const planFor=(h,i)=>['Apartment','Penthouse'].includes(h.type)&&PLANS[units(h)[i][0]]?units(h)[i][0]:0;
const kindOf=h=>h.mode==='rent'?'rent':h.plan[1]?'stages':'loan';
function stages(){const p=units(H)[U][2],[a,b,c]=H.plan,n=Math.max(2,qi(H)-q0),each=p*b/100/(n-1),L=[];let paid=0;
  for(let i=0;i<=n;i++){const v=i===0?p*a/100:i===n?p*c/100:each;paid+=v;L.push({q:qn(i),v:i?v:v+p*.04,paid,k:i===0?0:i===n?2:1})}return L}
function sums(){const p=units(H)[U][2],k=kindOf(H);
  if(k==='stages'){const L=stages(),n=L.length;return[['To start',L[0].v,t('First payment plus 4% land registration fee')],['Every three months',L[1].v,t('{n} payments while it’s being built',{n:n-2})],['At handover',L[n-1].v,t('{p}% of the price, when you get the keys',{p:H.plan[2]})]]}
  if(k==='loan'){const l=p*(1-M.dep/100),r=.045/12,m=l*r/(1-(1+r)**(-M.yrs*12));return[['On the day you buy',p*(M.dep/100+.04),t('Deposit plus 4% land registration fee')],['The loan',l,t('{p}% of the price',{p:100-M.dep})],['Monthly payment',m,t('An example at 4.5% interest. Your bank decides the rate and the smallest deposit.')]]}
  return[['Each cheque',p/CH,t('First on signing, the rest spread over the year')],['Security deposit',p*.05,t('5% of the yearly rent, returned when you leave')],['Agency fee',p*.05,t('Normally 5% of the yearly rent')]]}
const opts=(name,key,L)=>`<fieldset><legend>${t(name)}</legend><div class="opts">${L.map(([v,l,on])=>`<button type="button" data-${key}="${v}" aria-pressed="${on}">${l}</button>`).join('')}</div></fieldset>`;
const HEADS={stages:'Your payments, one by one',loan:'What it costs to buy',rent:'What it costs to rent'};
function money2(){ /* the payments section, redrawn when the size, plan or currency changes */
  const k=kindOf(H),u=units(H)[U],S=sums(),el=$('#pay-in');if(!el)return;
  let o='';
  if(k==='loan')o=`<div class="calc-opts">${opts('Deposit','dep',[20,30,40,50].map(x=>[x,`<bdi>${x}%</bdi>`,x===M.dep]))}${opts('Loan over','yrs',[15,20,25].map(x=>[x,t('{n} years',{n:x}),x===M.yrs]))}</div>`;
  if(k==='rent')o=`<div class="calc-opts">${opts('Pay in','ch',[1,2,4].map(x=>[x,t(x===1?'1 cheque':x===2?'2 cheques':'{n} cheques',{n:x}),x===CH]))}</div>`;
  el.innerHTML=o+(k==='stages'?`<div class="${V===1?'chart':'line'}" id="chart"></div><p class="read" id="read" aria-live="polite"></p>`:'')+`<dl class="sums ${k}">${S.map(([a,b,c])=>`<div><dt>${t(a)}</dt><dd>${bdi(money(b,1))}</dd><small>${c}</small></div>`).join('')}</dl>`
   +(k==='stages'?`<details class="all"><summary>${t('See every payment as a list')}</summary><div class="tbl"><table><thead><tr><th>${t('When')}</th><th>${t('You pay')}</th><th>${t('Paid so far')}</th></tr></thead><tbody>${stages().map((x,i)=>`<tr><td>${bdi(x.q)}</td><td>${bdi(money(x.v,1))}${i?'':`<small>${t('Includes the 4% land registration fee')}</small>`}</td><td>${bdi(Math.round(x.paid/u[2]*100)+'%')}</td></tr>`).join('')}</tbody></table></div></details>`:'');
  $('#pay-for').innerHTML=t('For the {u} at {p}.',{u:`<b>${uname(u)}</b>`,p:`<b>${bdi(money(u[2]))}</b>`});
  if(k==='stages')draw()}
function draw(){const L=stages(),n=L.length-1,c=$('#chart'),mx=Math.max(...L.map(x=>x.v)),lab=(x)=>`${x.q}: ${money(x.v,1)}`,every=n>9&&innerWidth<600?8:4;
  if(V===1)c.innerHTML=L.map((x,i)=>`<button type="button" class="b s${x.k}" data-i="${i}" aria-label="${lab(x)}"><i style="height:${Math.max(4,x.v/mx*100)}%"></i>${i%every===0&&(i===0||n-i>=every)||i===n?`<span dir="ltr">${x.q}</span>`:''}</button>`).join('');
  else{const W=c.clientWidth,gap=W<600?3:10,rel=x=>Math.sqrt(x.v/mx),k=Math.min(W<600?112:210,(W-n*gap)/L.reduce((s,x)=>s+rel(x),0));
    c.innerHTML=L.map((x,i)=>{const d=Math.max(7,k*rel(x));return `<button type="button" class="b s${x.k}" data-i="${i}" aria-label="${lab(x)}"><i style="width:${d}px;height:${d}px"></i>${i%every===0&&(i===0||n-i>=Math.min(3,every))||i===n?`<span dir="ltr">${x.q}</span>`:''}</button>`}).join('')}
  read(0)}
function read(i){const L=stages(),x=L[i];$$('#chart .b').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));$('#read').innerHTML=t('<b>{q}</b> You pay {v}. By then you’ve paid {p}% of the home.',{q:bdi(x.q),v:bdi(money(x.v,1)),p:Math.round(x.paid/units(H)[U][2]*100)})}
['pointerover','click','focusin'].forEach(k=>document.addEventListener(k,e=>{const b=e.target.closest?.('#chart .b');b&&read(+b.dataset.i)}));

/* floor plan */
function plan(){
  if(!$('#fp-svg'))return;const fp=planFor(H,U),P=PLANS[fp],px=3,X=v=>v*px;let s='';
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
  const r=P.rooms[room],IM={living:'r-living',bed:'r-bed',bed2:'r-bed2',kitchen:'r-kitchen',bath:'r-bath',terrace:'r-terrace'}[r[1]],pi=$('#fp-img');
  if(!pi.src.endsWith(IM+'.webp')){pi.classList.add('swap');const n=new Image;n.onload=()=>{pi.src=n.src;pi.classList.remove('swap')};n.onerror=()=>pi.classList.remove('swap');n.src=im(IM)}pi.alt=t(r[0]);
  $('#fp-room').textContent=t(r[0]);const k=Math.sqrt(units(H)[U][1]/(P.w*P.h/100*10.764))/10;$('#fp-size').innerHTML=bdi(`${(r[4]*k).toFixed(1)} × ${(r[5]*k).toFixed(1)} m`)}

const pickRoom=(e,key)=>{const g=e.target.closest('[data-room]');if(!g)return;room=+g.dataset.room;plan();if(key)$(`#fp-svg [data-room="${room}"]`).focus()};
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest?.('[data-room]')){e.preventDefault();pickRoom(e,1)}});

/* pieces used by both layouts */
const crumbs=h=>`<nav class="crumbs" aria-label="${t('Breadcrumb')}"><a href="../">${t('Home')}</a><a href="${lurl({mode:h.mode})}">${t(KIND[h.mode])}</a><a href="${lurl({mode:h.mode,area:h.area})}">${t(h.area)}</a></nav>`;
const saveBtn=h=>`<button type="button" class="btn btn-line act" data-save="${h.id}" data-lab aria-pressed="${saved.includes(h.id)}">${icon('heart')}<span>${t(saved.includes(h.id)?'Saved':'Save')}</span></button>`;
const shareBtn=()=>`<button type="button" class="btn btn-line act" data-share>${icon('share')}<span>${t('Share')}</span></button>`;
const main=h=>t(h.mode==='off'?'Get the prices and plans':'Book a viewing');
const subMain=h=>t(h.mode==='off'?'Sent to your phone. No call unless you ask for one.':'Choose a time with an adviser. No call unless you ask for one.');
const unitRows=h=>units(h).map((u,i)=>`<button type="button" class="unit" data-unit="${i}" aria-pressed="${i===U}"><b>${uname(u)}</b><span>${sqft(u[1])}</span><span class="u-p"><small>${t('Price from')}</small>${bdi(money(u[2]))}</span><span class="u-f"><small>${t('First payment')}</small>${bdi(money(u[2]*h.plan[0]/100))}</span><i><span>${t(i===U?'Chosen':'Choose')}</span></i></button>`).join('');
const has=h=>HAS[h.type]||HAS[['Villa','Townhouse'].includes(h.type)?'house':'tower'];
const near=h=>`<ul class="near">${NEAR[h.area].map(([n,m,k])=>`<li><span>${t(n)}</span><b>${t(k==='w'?'{n} min walk':'{n} min drive',{n:m})}</b></li>`).join('')}</ul><p class="fine">${t('Times are approximate.')}</p>`;
const faqs=h=>(h.mode==='rent'?RENTFAQ:(h.plan[1]?[0,1,2,3,4,5]:h.mode==='com'?[0,1]:[0,1,4]).map(i=>FAQ[i])).map(([q,a],i)=>`<details${V===2&&innerWidth>760||!i?' open':''}><summary>${t(q)}</summary><p>${t(a)}</p></details>`).join('');
const same=h=>HOMES.filter(x=>x.id!==h.id&&x.mode===h.mode).sort((a,b)=>(b.area===h.area)-(a.area===h.area)||(b.type===h.type)-(a.type===h.type)||Math.abs(Math.log(a.price/h.price))-Math.abs(Math.log(b.price/h.price))).slice(0,3);
const more=h=>same(h).length?`<section class="sec same" id="same"><div class="wrap"><div class="same-t"><h2>${t('You might also like')}</h2><a class="btn btn-line" href="${lurl({mode:h.mode})}">${t('See all {n} homes',{n:HOMES.filter(x=>x.mode===h.mode).length})}</a></div><div class="cards">${same(h).map(small).join('')}</div></div></section>`:'';
const planBlock=h=>`<div class="opts" id="fp-tabs"></div><div id="fp-svg"></div>`;
const roomFig=()=>`<figure><img id="fp-img" src="${im('r-living')}" alt="${t('Living room')}" width="1200" height="800" loading="lazy"><figcaption><b id="fp-room"></b><span id="fp-size"></span></figcaption></figure>`;
const hasPlan=h=>units(h).some((_,i)=>planFor(h,i));
const planTitle=h=>t(h.plan?.[1]?'See it before it’s built':'See how the rooms connect');
const what=h=>`${uname(units(h)[U])}, ${sqft(units(h)[U][1])}`;
const facts=h=>[[h.mode==='rent'?'Yearly rent':units(h).length>1?'Price from':'Price',bdi(money(h.price))],h.mode==='rent'?null:[h.plan[1]?'First payment':'Deposit',bdi(money(first(h)))],[h.mode==='off'||h.plan?.[1]?'Handover':'Offered as',h.q==='Ready'?t('Ready to move'):h.q==='Now'?t('Available now'):bdi(h.q)],[units(h).length>1?'Sizes':'Size',size(h)]].filter(Boolean);
const phoneForm=h=>lead(h.mode==='off'?'Send them to me':'Contact me about this home',h.name);

function page1(h){const S=shots(h),n=Math.min(5,S.length),subs=[['about','Overview'],units(h).length>1&&['units','Sizes and prices'],['pay',kindOf(h)==='stages'?'Payments':'Costs'],hasPlan(h)&&['plan','Floor plan'],['place','Location'],['faq','Questions']].filter(Boolean);
return `<div class="wrap p-top">${crumbs(h)}<div class="p-title"><div><h1>${bdi(h.name)}</h1><p class="where">${t(h.type)} · ${t(h.area)}, ${t(h.city)}</p></div><div class="acts">${saveBtn(h)}${shareBtn()}</div></div>
<div class="mosaic n${n}">${S.slice(0,n).map(([s,c],i)=>`<button type="button" data-photo="${i}" aria-label="${t('See every photo')}: ${t(c)}"><img src="${s}" alt="${t(c)}" ${i?'loading="lazy"':'fetchpriority="high"'} width="1000" height="750"></button>`).join('')}<span class="m-all"><button type="button" class="btn" data-photo="0">${t('All {n} photos',{n:S.length})}</button></span></div></div>
<nav class="sub" aria-label="${t('On this page')}"><div class="wrap">${subs.map(([k,l])=>`<a href="#${k}">${t(l)}</a>`).join('')}</div></nav>
<div class="wrap p-grid"><div class="p-main">
<section id="about"><dl class="figs">${[...facts(h),['Developer',bdi(t(h.dev))]].map(([a,b])=>`<div><dt>${t(a)}</dt><dd>${b}</dd></div>`).join('')}</dl><h2>${t('About this home')}</h2><p class="blurb">${t(MORE[h.id].d)}</p><h3 class="h-has">${t('What comes with it')}</h3><ul class="has">${has(h).map(x=>`<li>${t(x)}</li>`).join('')}</ul></section>
${units(h).length>1?`<section id="units"><h2>${t('Choose a size')}</h2><p class="intro-p">${t('Pick one, and the payments and floor plan below change with it.')}</p><div class="units">${unitRows(h)}</div></section>`:''}
<section id="pay"><h2>${t(HEADS[kindOf(h)])}</h2><p class="intro-p" id="pay-for"></p><div id="pay-in"></div></section>
${hasPlan(h)?`<section id="plan" class="fp-sec"><h2>${planTitle(h)}</h2><p class="intro-p">${t('Tap a room to see how it could look finished.')}</p><div class="tour1"><div class="fp-plan">${planBlock(h)}</div><div class="fp-side">${roomFig()}<p class="fine">${t('A typical layout. We’ll send the exact plan for the home you choose.')}</p><button class="btn btn-line" type="button" data-sheet="floor">${t('Ask for the exact plan')}</button></div></div></section>`:''}
<section id="place"><h2>${t('Where it is')}</h2><div class="place1"><div id="map" aria-label="${t('Map')}"></div>${near(h)}</div></section>
<section id="faq"><h2>${t('Before you ask')}</h2>${faqs(h)}</section></div>
<aside class="side" id="enquire"><p class="price" id="s-price"></p><p class="where" id="s-start"></p>${h.plan?split(h):''}<div class="side-f"><h3>${main(h)}</h3><p class="fine">${subMain(h)}</p><p class="chosen"><span>${t('Interested in')}</span> <b id="s-unit"></b></p>${phoneForm(h)}<a class="btn btn-line wide-b" data-wa="unit" href="#">${icon('wa')}<span>${t('Ask on WhatsApp instead')}</span></a></div></aside></div>${more(h)}`}

function page2(h){const S=shots(h);
return `<section class="p-sky">${crumbs(h)}<h1>${bdi(h.name)}</h1><p class="p-sub">${t(h.type)} · ${t(h.area)}, ${t(h.city)}</p>
<div class="strip" id="strip" tabindex="0" aria-label="${t('Photos')}">${S.map(([s,c],i)=>`<button type="button" data-photo="${i}" aria-label="${t('See every photo')}: ${t(c)}"><img src="${s}" alt="${t(c)}" draggable="false" ${i>2?'loading="lazy"':''} width="1000" height="750"><span>${t(c)}</span></button>`).join('')}</div>
<div class="wrap strip-b"><p id="strip-n"></p><div class="acts">${saveBtn(h)}${shareBtn()}<button type="button" class="icon-btn" data-slide="-1" aria-label="${t('Previous photo')}">${icon('go')}</button><button type="button" class="icon-btn" data-slide="1" aria-label="${t('Next photo')}">${icon('go')}</button></div></div></section>
<section class="figs2"><div class="wrap"><dl class="figs">${facts(h).map(([a,b])=>`<div><dt>${t(a)}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>
<section class="sec say" id="about"><div class="wrap"><p class="blurb">${t(MORE[h.id].d)}</p><ul class="has">${has(h).map(x=>`<li>${t(x)}</li>`).join('')}</ul></div></section>
${units(h).length>1?`<section class="sec u-sec" id="units"><div class="wrap"><div class="duo"><h2>${t('Choose a size')}</h2><p>${t('Pick one, and the payments and floor plan below change with it.')}</p></div><div class="units">${unitRows(h)}</div></div></section>`:''}
<section class="sec plan" id="pay"><div class="wrap"><div class="mid"><h2>${t(HEADS[kindOf(h)])}</h2><p id="pay-for"></p></div><div id="pay-in"></div></div></section>
${hasPlan(h)?`<section class="sec feature" id="plan"><div class="wrap duo"><h2>${planTitle(h)}</h2><p>${t('Tap a room to see how it could look finished.')}</p></div><div class="tour">${roomFig()}<div class="tour-plan">${planBlock(h)}<p class="fine">${t('A typical layout. We’ll send the exact plan for the home you choose.')} <button class="txt" type="button" data-sheet="floor">${t('Ask for the exact plan')}</button></p></div></div></section>`:''}
<section class="place2" id="place"><div id="map" aria-label="${t('Map')}"></div><div class="wrap"><div class="near-c"><h2>${t('Where it is')}</h2><p>${t(AREAS.find(x=>x.a===h.area)?.t||'')||`${t(h.area)}, ${t(h.city)}`}</p>${near(h)}</div></div></section>
<section class="sec faq" id="faq"><div class="wrap"><h2>${t('Before you ask')}</h2><div class="faq-list">${faqs(h)}</div></div></section>
<section class="contact" id="enquire"><picture class="shore"><source media="(max-width:760px)" srcset="../img/shore-m.webp"><img src="../img/shore.webp" alt="" loading="lazy" width="2400" height="1600"></picture><div class="wrap contact-in"><div class="contact-t"><h2>${t('Ask about {n}',{n:bdi(h.name)})}</h2><p>${t('One adviser will reply in your language. No call unless you ask for one.')}</p><a class="btn btn-ink" data-wa="unit" href="#">${icon('wa')}<span>${t('Ask on WhatsApp instead')}</span></a></div><div class="p-form"><h3>${main(h)}</h3><p class="chosen"><span>${t('Interested in')}</span> <b id="s-unit"></b></p>${phoneForm(h)}</div></div></section>
${more(h)}`}

function sel(){ /* everything that follows the chosen size */
  const u=units(H)[U],p=bdi(money(u[2]));$$('.unit').forEach((b,i)=>{b.setAttribute('aria-pressed',i===U);$('i span',b).textContent=t(i===U?'Chosen':'Choose')});
  $$('#s-unit').forEach(e=>e.textContent=what(H));
  if($('#s-price')){$('#s-price').innerHTML=p+' '+rentSuffix(H);$('#s-start').innerHTML=H.plan?t(H.plan[1]?'First payment {x}':'Deposit {x}',{x:`<b>${bdi(money(u[2]*H.plan[0]/100))}</b>`}):t('{x} a month if paid monthly',{x:bdi(money(H.price/12,1))})}
  $('#dock-t').innerHTML=`<b>${bdi(H.name)}</b><span>${innerWidth<760?p:`${uname(u)} · ${p}`}</span>`;$('#dock-go').textContent=innerWidth<760&&H.mode==='off'?t('Get prices'):main(H);
  const c=$('#fp-tabs');if(c){const L=units(H).map((x,i)=>[i,x]).filter(([i])=>planFor(H,i));if(!planFor(H,U)){c.closest('section').classList.add('off')}else c.closest('section').classList.remove('off');c.innerHTML=L.length>1?L.map(([i,x])=>`<button type="button" data-unit="${i}" aria-pressed="${i===U}">${uname(x)}</button>`).join(''):''}
  if(planFor(H,U)||!c){room=Math.min(room,8);plan()}else if(c){const k=U;U=units(H).findIndex((_,i)=>planFor(H,i));plan();U=k}
  money2()}
function detail(){const h=H;document.title=`${h.name}, ${t(h.area)} | Plotline Properties`;$('#page').innerHTML=(V===1?page1:page2)(h);map=null;sel();
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();pmap()}},{rootMargin:'400px'}).observe($('#map'));
  if(V===2)strip();
  $$('.nav a[href*="mode="]').forEach(a=>a.toggleAttribute('data-on',a.href.includes('mode='+h.mode)));
  const steps=$$('.sub a');if(steps.length){spy?.disconnect();spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)steps.forEach(a=>{const on=a.hash==='#'+e.target.id;a.toggleAttribute('data-on',on);if(on){const w=a.parentElement;w.scrollTo({left:a.offsetLeft-w.clientWidth/2+a.offsetWidth/2,behavior:calm?'auto':'smooth'})}})}),{rootMargin:'-25% 0px -65%'});$$('.p-main>section').forEach(s=>spy.observe(s))}
  dock?.disconnect();dock=new IntersectionObserver(e=>document.body.classList.toggle('past',!e[0].isIntersecting&&e[0].boundingClientRect.top<0));dock.observe($(V===1?'.mosaic':'.strip'));
  end?.disconnect();end=new IntersectionObserver(e=>document.body.classList.toggle('at-form',e[0].isIntersecting||e[0].boundingClientRect.top<0),{threshold:.25});end.observe($('#enquire .form'))}
let spy,dock,end;
function pmap(){if(!window.L||map)return;map=L.map('map',{scrollWheelZoom:false,zoomControl:false});L.control.zoom({position:'bottomright'}).addTo(map);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',maxZoom:18}).addTo(map);
  map.setView(H.ll,14);if(V===2&&innerWidth>1000)map.panBy([lang==='ar'?220:-220,0],{animate:false});L.marker(H.ll,{icon:L.divIcon({className:'pin hot',html:`<span>${H.name}</span>`,iconSize:null}),alt:H.name}).addTo(map)}
function strip(){const s=$('#strip'),K=$$('button',s);let on=0,dx=0,down=null;
  const go=i=>{on=Math.max(0,Math.min(K.length-1,i));const b=K[on];s.scrollTo({left:b.offsetLeft-(s.clientWidth-b.offsetWidth)/2,behavior:calm?'auto':'smooth'})};
  const upd=()=>{const c=s.getBoundingClientRect(),mid=c.left+c.width/2;on=K.reduce((m,b,i)=>{const r=b.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-mid);return d<m[0]?[d,i]:m},[1e9,0])[1];K.forEach((b,i)=>b.classList.toggle('on',i===on));$('#strip-n').textContent=t('Photo {a} of {b}',{a:on+1,b:K.length})};
  s.addEventListener('scroll',upd,{passive:true});const b=K[0];s.scrollLeft=b.offsetLeft-(s.clientWidth-b.offsetWidth)/2;upd();
  $$('[data-slide]').forEach(x=>x.addEventListener('click',()=>go(on+ +x.dataset.slide)));
  s.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(on+(lang==='ar'?-d:d))}});
  s.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&!e.button){down=[e.clientX,s.scrollLeft];dx=0}});
  addEventListener('pointermove',e=>{if(!down)return;dx=e.clientX-down[0];if(Math.abs(dx)>4){s.classList.add('drag');s.scrollLeft=down[1]-dx}});
  addEventListener('pointerup',()=>{if(!down)return;down=null;if(Math.abs(dx)>4){s.classList.remove('drag');go(on+(Math.abs(dx)>60&&K[on].classList.contains('on')?0:0))}});
  s.addEventListener('click',e=>{if(Math.abs(dx)>4){e.stopPropagation();e.preventDefault();dx=0}},true)}
/* full-screen photos */
let ph=0;function photos(i){const S=shots(H),d=$('#photos');ph=(i+S.length)%S.length;$('#ph-img').src=S[ph][0];$('#ph-img').alt=t(S[ph][1]);$('#ph-cap').innerHTML=`<b>${t(S[ph][1])}</b> <span>${t('Photo {a} of {b}',{a:ph+1,b:S.length})}</span>`;
  $('#ph-th').innerHTML=S.map(([s,c],k)=>`<button type="button" data-photo="${k}" aria-label="${t(c)}" aria-current="${k===ph}"><img src="${s}" alt=""></button>`).join('');if(!d.open)d.showModal()}
$('#photos')?.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d)photos(ph+(lang==='ar'?-d:d))});

/* ---------- drawers ---------- */
function open(id){const d=$('#'+id);if(id==='shortlist')list();$$('dialog[open]').forEach(x=>x!==d&&x.close());if(!d.open)d.showModal();$('.d-body',d).scrollTop=0}
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]')||e.target.closest('.m-links a'))d.close()}));
function list(){const L=saved.map(byId),B=$('#sl-body'),Ft=$('#sl-foot');
  const row=(h,add)=>`<div class="li"><img src="${pic(h)}" alt=""><div><a class="txt" href="${url(h.id)}">${bdi(h.name)}</a><p>${t(h.area)}</p><p class="li-p">${bdi(money(h.price))} ${rentSuffix(h)}</p></div>${add?`<button type="button" class="btn btn-line sm" data-save="${h.id}">${t('Add')}</button>`:`<button type="button" class="icon-btn" data-save="${h.id}" aria-label="${t('Remove {n} from shortlist',{n:h.name})}">${icon('x')}</button>`}</div>`;
  const areas=L.map(h=>h.area),avg=L.length?L.reduce((s,h)=>s+h.price,0)/L.length:0,md=L[0]?.mode||'off';
  const sug=HOMES.filter(h=>!saved.includes(h.id)&&h.mode===md).sort((a,b)=>(areas.includes(b.area)-areas.includes(a.area))||(L.length?Math.abs(a.price-avg)-Math.abs(b.price-avg):b.n-a.n)).slice(0,3);
  const buy=L.filter(h=>h.plan);
  B.innerHTML=(L.length?`<div class="lis">${L.map(h=>row(h)).join('')}</div>`:`<div class="sl-0"><h3>${t('Save homes here to compare them')}</h3><p>${t('Tap the heart on any home. Then send the whole list to an adviser in one message.')}</p></div>`)
   +(buy.length>1?`<h4>${t('Side by side')}</h4><div class="cmp"><table><tr><td></td>${buy.map(h=>`<th scope="col">${bdi(h.name)}</th>`).join('')}</tr>${[['First payment',h=>bdi(short(first(h)))],['Handover',h=>h.q==='Ready'?t('Ready'):bdi(h.q)],['Sizes from',h=>t('{a} sq ft',{a:h.size[0].toLocaleString('en-US')})],['Per sq ft',h=>bdi(short(h.price/h.size[0]).replace(/\d+K$/,Math.round(h.price/h.size[0]*RATE[cur]).toLocaleString('en-US')))]].map(([l,f])=>`<tr><th scope="row">${t(l)}</th>${buy.map(h=>`<td>${f(h)}</td>`).join('')}</tr>`).join('')}</table></div>`:'')
   +(sug.length?`<h4>${t(L.length?'Buyers often compare these too':'Start with one of these')}</h4><div class="lis">${sug.map(h=>row(h,1)).join('')}</div>`:'');
  Ft.innerHTML=L.length?`<a class="btn btn-go" data-wa="list" href="#contact">${icon('wa')}<span>${t('Send my list on WhatsApp')}</span></a><button type="button" class="btn btn-line" data-sheet="list">${t('Get all the brochures')}</button>`:`<button type="button" class="btn btn-ink" data-close>${t('Keep looking')}</button>`}
function sync(){store.set('saved',saved);$$('[data-count]').forEach(b=>{b.textContent=saved.length;b.hidden=!saved.length});
  $$('.heart').forEach(b=>{const on=saved.includes(b.dataset.save);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',t(on?'Remove {n} from shortlist':'Save {n} to shortlist',{n:byId(b.dataset.save).name}))});$$('[data-lab]').forEach(b=>{const on=saved.includes(b.dataset.save);b.setAttribute('aria-pressed',on);$('span',b).textContent=t(on?'Saved':'Save')});if($('#shortlist').open)list()}
let tt;function toast(m){const e=$('#toast');e.innerHTML=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3800)}
const lead=(btn,about)=>`<form class="form" data-form="lead" data-about="${about}" novalidate><label class="full"><span>${t('Your name')}</span><input name="name" autocomplete="name" required></label><label class="full"><span>${t('Phone or WhatsApp')}</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+971" dir="ltr" required></label><button class="btn btn-go full" type="submit">${t(btn)}</button><p class="form-msg full" role="status"></p></form>`;
function sheet(k){const T={ask:['Tell us what you want','Area, size, budget, or just a feeling. An adviser will look for it.','Find it for me'],alert:['New homes that match','One message when a home like this is added. Nothing else.','Tell me first'],floor:['Your floor plan','We’ll send the exact layout with sizes and the current price.','Send me this floor plan'],home:[H.mode==='off'?'Get the prices and plans':'Book a viewing','We’ll send everything we have on this home.',H.mode==='off'?'Send them to me':'Contact me about this home'],list:['Brochures for your shortlist','One message with every brochure and price list you saved.','Send me the brochures']}[k];
  const sm=k==='alert'?`<div class="picked">${$$('#chips [data-clear]:not(.clr)').map(b=>`<span>${b.textContent}</span>`).join('')}</div>`:k==='floor'||k==='home'?`<div class="picked"><span>${bdi(H.name)}</span><span>${what(H)}</span></div>`:'';
  $('#sh-title').textContent=t(T[0]);$('#sh-body').innerHTML=(k==='floor'?`<div class="sh-plan">${$('#fp-svg').innerHTML.replace(/tabindex="0"|role="button"/g,'')}</div>`:'')+`<p class="lead">${t(T[1])}</p>${sm}`+lead(T[2],k);open('sheet')}

/* ---------- forms ---------- */
document.addEventListener('submit',e=>{const f=e.target;if(f.id==='search'){e.preventDefault();return}if(!f.dataset.form)return;e.preventDefault();
  let bad;$$('[required]',f).forEach(i=>{const v=i.value.trim(),ok=i.type==='tel'?(v.match(/\d/g)||[]).length>=7:v.length>1;i.setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=i});
  const m=$('.form-msg',f);if(bad){m.className='form-msg full err';m.textContent=t(bad.type==='tel'?'Add a phone number with the country code, so we can reach you.':'Add your name, so we know who to reply to.');bad.focus();return}
  const n=f.elements.name.value.trim().split(' ')[0];m.className='form-msg full ok';m.textContent=t('Thank you, {n}. This is a design preview, so nothing was sent. On the live site this goes to your CRM.',{n});f.querySelector('[type=submit]').disabled=true});
document.addEventListener('input',e=>{if(e.target.matches('[aria-invalid=true]'))e.target.removeAttribute('aria-invalid')});

/* ---------- clicks ---------- */
document.addEventListener('click',e=>{const g=s=>e.target.closest(s);let b;
  if(b=g('[data-wa]')){e.preventDefault();const k=b.dataset.wa,h=byId(k);const msg=k==='list'?t('Hi, I’d like details on these homes:')+'\n'+saved.map(i=>{const x=byId(i);return `• ${x.name}, ${x.area}, ${money(x.price)}`}).join('\n'):k==='unit'||(k==='hello'&&PAGE==='home')?t('Hi, I’d like details on this home: {n}, {u}, {a}.',{n:H.name,u:what(H),a:H.area}):h?t(h.mode==='off'?'Hi, I’d like the floor plans and prices for {n} in {a}.':'Hi, I’d like to view {n} in {a}.',{n:h.name,a:h.area}):t('Hi, I’m looking for a home in the UAE. Can you help?');window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank','noopener');return}
  if(b=g('[data-save]')){const id=b.dataset.save,i=saved.indexOf(id);i<0?saved.push(id):saved.splice(i,1);sync();if(!$('#shortlist').open)toast(i<0?`${t('Saved to your shortlist')} <button type="button" data-open="shortlist">${t('View')}</button>`:t('Removed from your shortlist'));return}
  if(b=g('[data-open]')){open(b.dataset.open);return}
  if(b=g('[data-photo]')){photos(+b.dataset.photo);return}
  if(b=g('[data-ph]')){photos(ph+ +b.dataset.ph);return}
  if(b=g('[data-share]')){const d={title:document.title,url:location.href};if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share(d).catch(()=>{});else(navigator.clipboard?.writeText(d.url)??Promise.reject()).then(()=>toast(t('Link copied')),()=>toast(`<bdi>${d.url}</bdi>`));return}
  if(b=g('[data-sheet]')){sheet(b.dataset.sheet);return}
  if(b=g('[data-lang]')){lang=lang==='ar'?'en':'ar';store.set('lang',lang);apply();return}
  if(b=g('[data-go]')){$('#notes').close();const s=$(b.dataset.go);if(!s)return;if(b.dataset.go==='.map-col'&&innerWidth<=1100)view('map');s.scrollIntoView({behavior:calm?'auto':'smooth',block:s.offsetHeight>innerHeight*.7?'start':'center'});s.classList.add('lit');setTimeout(()=>s.classList.remove('lit'),2200);return}
  if(PAGE==='list'){
    if(b=g('[data-mode]')){setMode(b.dataset.mode);render();return}
    if(b=g('[data-by]')){F.by=b.dataset.by;F.max=0;render();return}
    if(b=g('[data-clear]')){const k=b.dataset.clear;k==='all'?reset():F[k]=k==='max'?0:k==='visa'?false:'';render();return}
    if(b=g('.f-visa')){F.visa=!F.visa;render();return}
    if(b=g('[data-view]')){view(b.dataset.view);if(b.closest('.bar,.dock'))$('#lg').scrollIntoView({block:'start'});return}
    if(b=g('.f-more')){const on=$('#search').classList.toggle('all');b.setAttribute('aria-expanded',on);$('span',b).textContent=t(on?'Fewer filters':'More filters');return}
  }else{
    if(b=g('[data-unit]')){const tab=b.closest('#fp-tabs');U=+b.dataset.unit;sel();if(tab)$(`#fp-tabs [data-unit="${U}"]`)?.focus();return}
    if(b=g('[data-room]')){pickRoom(e);return}
    for(const k of['dep','yrs','ch'])if(b=g(`[data-${k}]`)){const v=+b.dataset[k];k==='ch'?CH=v:M[k]=v;money2();$(`[data-${k}="${v}"]`).focus();return}
    if(b=g('#dock-go')){const f=$('#enquire');if(V===1&&innerWidth<=1100||V===2)f.scrollIntoView({behavior:calm?'auto':'smooth'});else sheet('home');return}
  }});
if(PAGE==='list'){
  [['#f-area','area'],['#f-type','type'],['#f-beds','beds'],['#f-budget','max'],['#f-ho','ho'],['#sort','sort']].forEach(([s,k])=>$(s).addEventListener('change',e=>{F[k]=k==='max'?+e.target.value:e.target.value;render()}));
  $('#reset').addEventListener('click',()=>{reset();render()});
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting&&$('#map').offsetWidth){o.disconnect();initMap()}},{rootMargin:'500px'}).observe($('#lg'));
}
$$('[data-cur]').forEach(s=>s.addEventListener('change',()=>{cur=s.value;store.set('cur',cur);$$('[data-cur]').forEach(x=>x.value=cur);all()}));
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth===rw)return;rw=innerWidth;if(PAGE==='home'&&kindOf(H)==='stages')draw()});
const moved=()=>{document.body.classList.toggle('moved',scrollY>30);if(PAGE==='list')document.body.classList.toggle('past',scrollY>500)};addEventListener('scroll',moved,{passive:true});moved();

/* ---------- language ---------- */
const texts=[],attrs=[];
(()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeValue.trim()&&!n.parentElement.closest('[data-no],script,style,svg,#page,#cards,#chips,[data-dyn]')?1:2});while(w.nextNode())texts.push([w.currentNode,w.currentNode.nodeValue.trim()]);
$$('[aria-label],[alt]').forEach(e=>{if(e.closest('[data-no],#page,#cards,[data-dyn]'))return;['aria-label','alt'].forEach(a=>{const v=e.getAttribute(a);v&&attrs.push([e,a,v])})})})();
function all(){PAGE==='list'?render():detail();sync()}
function apply(){const h=document.documentElement;h.lang=lang;h.dir=lang==='ar'?'rtl':'ltr';texts.forEach(([n,s])=>{if(n.isConnected)n.nodeValue=t(s)});attrs.forEach(([e,a,s])=>e.setAttribute(a,t(s)));$$('[data-lang]').forEach(b=>{b.textContent=lang==='ar'?'English':'العربية';b.lang=lang==='ar'?'en':'ar'});$$('[data-cur]').forEach(s=>s.value=cur);all();map?.invalidateSize()}
window.__texts=()=>texts.map(x=>x[1]).concat(attrs.map(x=>x[2]));

$('#notes-body').innerHTML=`<p class="lead">The reason behind each part of this page.</p>`+PNOTES[V+PAGE].map(([k,h,p])=>`<section><h3>${h}</h3><p>${p}</p>${k?`<button type="button" class="txt" data-go="${k}">Show me</button>`:''}</section>`).join('');
if(Q.has('clean'))try{sessionStorage.setItem('plotline-clean',1)}catch{}
try{if(sessionStorage.getItem('plotline-clean'))$$('.why,.why-link').forEach(b=>b.remove())}catch{}
if(PAGE==='list')readUrl();
apply();
})();
