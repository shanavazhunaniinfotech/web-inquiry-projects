(() => {
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pts=(x1,y1,x2,y2,n,s=0)=>Array.from({length:n},(_,i)=>{const t=(i+.5)/n;return[x1+(x2-x1)*t,y1+(y2-y1)*t+s]});

/* Bulbs along the gable of the hero film and the side cart */
const bulbs=(p,r)=>p.map(([x,y],i)=>`<circle class="b h" cx="${x}" cy="${y}" r="${r*2.6}" style="animation-delay:${-(i*.37)%3.4}s"/><circle class="b" cx="${x}" cy="${y}" r="${r}" style="animation-delay:${-(i*.37)%3.4}s"/>`).join('');
$('#wire').innerHTML='<path d="M-14 302 440 22 894 302" fill="none" stroke="#0a2f2e" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>'+bulbs([...pts(0,310,440,42,13),...pts(440,42,880,310,13)],7.5);
$('#cwire').innerHTML='<path d="M0 90 230 13 460 90" fill="none" stroke="#0a2f2e" stroke-width="5"/>'+bulbs([...pts(0,96,230,20,8),...pts(230,20,460,96,8)],4);

const film=$('#film'),pause=$('#pause');let held=calm;
const label=()=>pause.textContent=film.paused?'Play':'Pause';film.onplay=film.onpause=label;label();
pause.onclick=()=>{held=!film.paused;film.paused?film.play():film.pause()};
new IntersectionObserver(e=>{e[0].isIntersecting?held||film.play().catch(()=>{}):film.pause()}).observe(film);

/* What we light */
const I={
 roofline:['Permanent roofline lights','Up all year. Warm white or any color.','../images/white-farmhouse-roofline-lights.webp',['path','palms','garden']],
 palms:['Palm and tree lights','Uplights or wrapped trunks.','../images/palm-tree-lighting-path.webp',['path','garden','roofline']],
 christmas:['Christmas lights','Hung, taken down and stored.','../images/cottage-porch-lights.webp',['roofline','palms','path']],
 path:['Path and driveway lights','See where you\'re walking.','../images/landscape-lighting-garden-path.webp',['garden','palms','roofline']],
 garden:['Garden and patio lights','A soft glow around the yard.','../images/wrapped-trees-driveway.webp',['path','palms','roofline']],
 commercial:['Business lighting','Restaurants, shops, offices and condos.','../images/warehouse-commercial-lighting.webp',['roofline','palms','path']]};
$('#cards').innerHTML=Object.entries(I).map(([k,x])=>`<button class="card" type="button" data-add="${k}" aria-pressed="false"><img src="${x[2]}" alt="" loading="lazy"><div><strong>${x[0]}</strong><span>${x[1]}</span></div><i></i></button>`).join('');

/* A little house that lights up: used by the plans, steps and street */
const house=({roof,palm,path,xmas,plan,sky='#0d4a49',wall='#fff'})=>{const y='#ffdc4a',o='#5f8d88';
 const e=[...pts(64,86,130,38,6,3),...pts(130,38,196,86,6,3),...pts(196,98,276,98,7,5)];
 const n=roof===true?e.length:roof||0;
 return `<svg viewBox="0 0 340 200" aria-hidden="true"><rect width="340" height="200" fill="${sky}"/><path d="M0 172h340v28H0z" fill="#062b2a"/>
 <path d="M72 84 130 42l58 42v88H72zM188 100h80v72h-80z" fill="${plan?'none':wall}" ${plan?'stroke="#ffdc4a" stroke-width="2.5" stroke-dasharray="6 5"':''}/>
 <path d="M58 90 130 34l72 56M186 96h96" fill="none" stroke="${plan?'#ffdc4a':'#9fc9c3'}" stroke-width="${plan?2.5:6}" stroke-linejoin="round" stroke-linecap="round" ${plan?'stroke-dasharray="6 5"':''}/>
 <path d="M118 128h24v44h-24zM86 104h20v24H86zM154 104h20v24h-20zM204 118h20v26h-20zM236 118h20v26h-20z" fill="${n>8?'#ffb93d':'#37706c'}"/>
 <path d="M306 172c4-30 2-52-4-74" fill="none" stroke="${palm?y:o}" stroke-width="6" stroke-linecap="round"/><path d="M302 98c-14-14-26-10-32 0M302 98c-10-18-2-26 6-28M302 98c4-16 18-18 28-8M302 98c12-4 24 2 26 14M302 98c-14-2-22 6-24 16" fill="none" stroke="${palm?'#a9dfa0':o}" stroke-width="5" stroke-linecap="round"/>
 ${path?pts(20,184,300,184,7).map(([x,z])=>`<ellipse cx="${x}" cy="${z+3}" rx="13" ry="4" fill="#ffdc4a55"/><circle cx="${x}" cy="${z-4}" r="3.6" fill="${y}"/>`).join(''):''}
 ${e.slice(0,n).map(([x,z],i)=>`<circle cx="${x}" cy="${z}" r="8" fill="#ffdc4a40"/><circle cx="${x}" cy="${z}" r="3.8" fill="${xmas?['#ff6a5a','#5be08a'][i%2]:y}"/>`).join('')}</svg>`};

const P=[['The roofline','Permanent lights along the front of the house. The simplest way to stand out.',['Permanent roofline lights'],['roofline'],{roof:true}],
 ['Roofline and yard','The house glows and so does everything around it. A good fit for a front yard with palms.',['Permanent roofline lights','Palm and tree lights','Path and driveway lights'],['roofline','palms','path'],{roof:true,palm:true,path:true}],
 ['Christmas, handled','Lights up before the season, down after it, and stored until next year.',['Christmas lights','Take-down and storage'],['christmas'],{roof:true,xmas:true,sky:'#07302f'}]];
$('#plans').innerHTML=P.map((p,i)=>`<article class="plan">${house(p[4])}<h3>${p[0]}</h3><p>${p[1]}</p><ul>${p[2].map(x=>`<li>${x}</li>`).join('')}</ul><button class="btn" type="button" data-plan="${i}">Add this to my list</button></article>`).join('');
$('#steps').innerHTML=[['Say hello','Call or send the form. Tell us what you\'d love to see lit.',{}],['See the plan','We look at your place and show you what goes where, with one fixed price.',{plan:1}],['We install','We bring the lift, the lights and the team. You don\'t lift a thing.',{roof:9}],['Flip the switch','Come home to a house that glows. Anything not right? Call and we\'ll sort it.',{roof:true,palm:1,path:1}]].map(s=>`<li>${house(s[2])}<h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('');

/* Day and night */
const cmp=$('#cmp'),range=$('#range');let touched=false;
const setX=x=>{cmp.style.setProperty('--x',x+'%');$('.tag.l',cmp).style.opacity=x>12?1:0;$('.tag.r',cmp).style.opacity=x<88?1:0};
range.oninput=()=>{touched=true;setX(+range.value)};
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(calm)return;const s=performance.now();
 const f=n=>{if(touched)return;const k=Math.min(1,(n-s)/2800),x=96-(k<.6?84*(k/.6)**2*(3-2*k/.6):84-36*((k-.6)/.4)**2*(3-2*(k-.6)/.4));range.value=x;setX(x);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)},{threshold:.5}).observe(cmp);

/* Photo wall */
const G=[['wrapped-palms-lit-entry','Wrapped palms and a lit entry','Homes Trees','4/3'],['cottage-porch-lights','Cottage porch','Homes Christmas','3/4'],['multicolor-roofline-lights','Multicolor gables','Homes Christmas','4/3'],['landscape-lighting-garden-path','Garden path and palms','Trees','4/3'],['restaurant-commercial-lighting','Restaurant roofline','Business','4/3'],['brick-home-roofline-lights','Warm white on brick','Homes','1/1'],['warehouse-commercial-lighting','Business entrance','Business','3/4'],['brick-ranch-roofline-lights','Full roofline with wreaths','Homes Christmas','4/3'],['wrapped-trees-driveway','Trees by the drive','Trees','4/3'],['gable-lights-and-wreath','Two gables and a wreath','Homes Christmas','1/1'],['white-farmhouse-roofline-lights','White farmhouse at dusk','Homes','4/3']];
$('#wall').innerHTML=G.map((g,i)=>`<button type="button" data-i="${i}"><img src="../images/${g[0]}.webp" alt="${g[1]}, by Bright Nights" loading="lazy" style="--r:${g[3]}"><span>${g[1]}</span></button>`).join('');
let cat='All',cur=0;const lb=$('#lb'),vis=()=>G.map((g,i)=>i).filter(i=>cat=='All'||G[i][2].includes(cat));
$('#tabs').innerHTML=['All','Homes','Trees','Christmas','Business'].map((c,i)=>`<button type="button" aria-pressed="${!i}">${c}</button>`).join('');
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;cat=b.textContent;$$('#tabs button').forEach(x=>x.setAttribute('aria-pressed',x==b));$$('#wall button').forEach((x,i)=>x.hidden=!vis().includes(i))};
const show=i=>{cur=i;$('img',lb).src=`../images/${G[i][0]}.webp`;$('img',lb).alt=G[i][1];$('p',lb).textContent=G[i][1]};
$('#wall').onclick=e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);lb.showModal()}};
const go=d=>{const v=vis();show(v[(v.indexOf(cur)+d+v.length)%v.length])};
lb.onclick=e=>{if(e.target==lb||'x'in e.target.dataset)lb.close();else if(e.target.dataset.go)go(+e.target.dataset.go)};
lb.onkeydown=e=>{if(e.key=='ArrowRight')go(1);if(e.key=='ArrowLeft')go(-1)};

/* Quote list: side cart with upsells */
const cart=$('#cart');let list=[];try{list=JSON.parse(sessionStorage.bn30a2||'[]').filter(k=>I[k])}catch{}
const li=(k,b)=>`<li><img src="${I[k][2]}" alt=""><div><b>${I[k][0]}</b><small>${I[k][1]}</small></div>${b}</li>`;
const render=()=>{try{sessionStorage.bn30a2=JSON.stringify(list)}catch{}
 $$('[data-count]').forEach(e=>e.textContent=list.length);$('#empty').hidden=list.length>0;
 $('#items').innerHTML=list.map(k=>li(k,`<button type="button" data-rm="${k}" aria-label="Remove ${I[k][0]}">Remove</button>`)).join('');
 const up=[...new Set([...list].reverse().flatMap(k=>I[k][3]).concat('roofline','palms','path'))].filter(k=>!list.includes(k)).slice(0,2);
 $('#ups').hidden=!up.length;$('#ups h3').textContent=list.length?'Finish the look':'Popular places to start';$('#upl').innerHTML=up.map(k=>li(k,`<button type="button" data-up="${k}" aria-label="Add ${I[k][0]}">Add</button>`)).join('');
 $$('.card').forEach(b=>{const on=list.includes(b.dataset.add);b.classList.toggle('in',on);b.setAttribute('aria-pressed',on)});
 const p=$('#picked');p.hidden=!list.length;p.textContent='Your list: '+list.map(k=>I[k][0]).join(', ')};
const add=k=>{list.includes(k)||list.push(k);render()},rm=k=>{list=list.filter(x=>x!=k);render()},open=()=>cart.open||cart.showModal();
document.addEventListener('click',e=>{if(e.target==cart)return cart.close();const b=e.target.closest('[data-add],[data-plan],[data-up],[data-rm],[data-open],[data-close]');if(!b)return;const d=b.dataset;
 if(d.add){if(b.matches('.card.in'))rm(d.add);else{add(d.add);open()}}else if(d.plan){P[d.plan][3].forEach(add);open()}else if(d.up){add(d.up);$('.chead button').focus({preventScroll:true})}else if(d.rm){rm(d.rm);$('.chead button').focus()}else if('open'in d)open();else cart.close()});
render();

/* Towns, street and forms */
const T=['Fort Walton Beach','Destin','Miramar Beach','Santa Rosa Beach','Seaside','Niceville','Crestview','DeFuniak Springs'],C=['#0c6f6b','#ff7352','#07403f','#2f9c94','#ffffff','#0c6f6b','#ff7352','#07403f'],Hh=[150,175,140,185,160,172,145,165];
$$('[data-towns]').forEach(s=>{T.forEach(t=>s.add(new Option(t)));s.add(new Option('Somewhere else nearby','other'))});
const town=$('#town'),st=$('#st'),lit=()=>$$('#street a').forEach(a=>a.classList.toggle('lit',a.dataset.t==town.value));
$('#street').innerHTML=T.map((t,i)=>{const h=Hh[i],y=66;return `<a href="#quote" data-t="${t}">${t}<svg viewBox="0 0 160 ${h}" aria-hidden="true"><path d="M14 ${y} 80 14l66 ${y-14}V${h}H14z" fill="${C[i]}"/><path d="M4 74 80 13l76 61" fill="none" stroke="#0a2f2e" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path class="w" d="M66 ${h-46}h28v46H66zM32 ${y+18}h24v26H32zM104 ${y+18}h24v26h-24z"/>${[...pts(6,82,80,23,6),...pts(80,23,154,82,6)].map(p=>`<circle class="bu" cx="${p[0]}" cy="${p[1]}" r="4.2"/>`).join('')}</svg></a>`}).join('');
$('#street').onclick=e=>{const a=e.target.closest('a');if(a){town.value=a.dataset.t;lit()}};town.onchange=lit;
$$('[data-town]').forEach(a=>a.onclick=()=>{town.value=a.dataset.town;lit()});
/* Footer skyline: a row of roofs with their lights on */
{let x=0,d='M0 131',b='';for(const[w,h]of[[210,92],[150,60],[240,104],[170,70],[200,88],[260,112],[150,58],[220,96],[180,72],[200,90]]){const y=124-h,m=x+w/2;d+=`L${x} 124L${m} ${y}L${x+w} 124`;const n=Math.round(w/26);b+=bulbs([...pts(x+5,118,m,y+2,n),...pts(m,y+2,x+w-5,118,n)],3.6);x+=w}
$('#sky').innerHTML=`<path d="${d}V131z" fill="#0a2f2e"/>`+b}
$('#start').onsubmit=e=>{e.preventDefault();if(st.value)town.value=st.value;lit();$('#quote').scrollIntoView();$('#form input').focus({preventScroll:true})};
$('#form').onsubmit=e=>{e.preventDefault();const bad=$$('[required]',e.target).filter(f=>{const b=!f.value.trim()||!f.checkValidity();f.setAttribute('aria-invalid',b);return b});
 if(bad.length){$('#err').textContent='Please check the highlighted boxes so we can reach you.';bad[0].focus();return}
 e.target.hidden=true;const d=$('#done');d.hidden=false;d.focus()};
})();
