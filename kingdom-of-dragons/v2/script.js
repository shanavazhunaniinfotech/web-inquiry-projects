(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store={get(k,d){try{return JSON.parse(localStorage.getItem('kod3b-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('kod3b-'+k,JSON.stringify(v))}catch{}}};

/* ---------- edit house names, quotes and genres here ---------- */
const H={
 fire:{n:'Fire',d:'Ignar',c:'#f0502e',q:'Show me the story that keeps you up at night.',t:'Bold, stubborn, never backs down.',g:'Action, battles, sports'},
 water:{n:'Water',d:'Maresh',c:'#2f8fd0',q:'Come in slowly. The deep ones are worth the wait.',t:'Gentle on top, deep underneath.',g:'Romance, drama, family'},
 earth:{n:'Earth',d:'Garrund',c:'#6b9a35',q:'Sit down, traveler. Good stories grow slowly.',t:'Patient, loyal, hard to move.',g:'Adventure, history, slice of life'},
 wind:{n:'Wind',d:'Sylvane',c:'#1fa597',q:'Quick, turn the page before it blows away.',t:'Restless, curious, always laughing.',g:'Poetry, comedy, coming of age'},
 light:{n:'Light',d:'Solenne',c:'#ee8a33',q:'There you are. I left a light on for you.',t:'Warm, honest, first to forgive.',g:'Hopeful tales, all ages'},
 dark:{n:'Darkness',d:'Umbrax',c:'#2b272e',q:'Do not be afraid. Only the endings bite.',t:'Quiet, watchful, secretly kind.',g:'Horror, mystery, thriller'},
 aether:{n:'Aether',d:'Ethrael',c:'#4a4fae',q:'I have read your story already. You will love it.',t:'Dreams of worlds that do not exist yet.',g:'Fantasy, science fiction, epics'}};
const B={'fire':'#fed128','water':'#a3e4f4','earth':'#c3e093','wind':'#30beb0','light':'#feb56f','dark':'#fd83a1','aether':'#cec5f9'};
const K=Object.keys(H),cut=h=>`img/${h}.webp`,sm=h=>`../img/${h}-s.webp`;
const art=(h,z,alt,x='')=>`<img src="${cut(h)}" srcset="img/${h}-m.webp 480w, ${cut(h)} 920w" sizes="${z}" width="920" height="920" alt="${alt?`${H[h].d}, the ${H[h].n.toLowerCase()} dragon`:''}" ${x}>`;

/* ---------- crests, drawn in the style of Japanese family crests ---------- */
const rot=(n,p,o=0)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${o+i*360/n})">${p}</g>`).join('');
const star=(x,y,r)=>`<path d="M${x} ${y-r}Q${x+r*.12} ${y-r*.12} ${x+r} ${y}Q${x+r*.12} ${y+r*.12} ${x} ${y+r}Q${x-r*.12} ${y+r*.12} ${x-r} ${y}Q${x-r*.12} ${y-r*.12} ${x} ${y-r}z"/>`;
const pt=(k,r)=>{const a=k*2*Math.PI/7-Math.PI/2;return`${(Math.cos(a)*r).toFixed(1)} ${(Math.sin(a)*r).toFixed(1)}`};
const M={
 earth:rot(3,'<path d="M-17-11-6-35 0-26 5-31 17-11z"/><path d="M-3-29l3 5 2.500-3 3 9-5-4-4 5-4-3z" fill="var(--cut,#fff)"/>')+'<circle r="5"/>',
 wind:'<g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round">'+rot(3,'<path d="M0-3C13-9 17-26 4-33-9-38-18-25-10-18-4-14 2-20-2-25"/>')+'</g>',
 fire:rot(5,'<path d="M0-9C13-14 12-26 1-38 2-29-5-26-8-19-10-13-6-10 0-9z"/><path d="M1-14C6-17 5-22 2-27 1-22-4-20-3-16-2-14 0-13 1-14z" fill="var(--cut,#fff)"/>')+'<circle r="5"/>',
 water:rot(3,'<path d="M-18-8C-17-28 1-39 17-31 6-32 1-24 5-19 8-15 15-17 14-22 20-11 9-5 0-6-7-7-13-5-18-8z"/>'),
 light:rot(16,'<path d="M-2.800-15-5-32A5 5 0 0 1 5-32L2.800-15z"/>')+'<circle r="10"/>',
 dark:'<path d="M12-35A37 37 0 1 0 35 12 29 29 0 1 1 12-35z"/>'+star(12,-11,17),
 aether:'<g fill="none" stroke="currentColor" stroke-width="3.400" stroke-linejoin="miter">'+`<path d="M${[0,3,6,2,5,1,4].map(k=>pt(k,35)).join('L')}z"/></g><circle r="5.500"/>`+Array.from({length:7},(_,k)=>`<circle r="2.600" cx="${pt(k+.5,33).split(' ')[0]}" cy="${pt(k+.5,33).split(' ')[1]}"/>`).join('')};
const em=h=>`<svg viewBox="-50 -50 100 100" fill="currentColor" aria-hidden="true"><circle r="46.500" fill="none" stroke="currentColor" stroke-width="4"/><circle r="41.500" fill="none" stroke="currentColor" stroke-width="1"/>${M[h]}</svg>`;


/* ---------- opening: the cast ---------- */
const CAST=['earth','light','water','fire','wind','dark','aether'];
$('#cast').innerHTML=CAST.map((h,i)=>`<button class="d${i}" data-h="${h}" aria-label="Meet ${H[h].d}, the ${H[h].n.toLowerCase()} dragon">${art(h,'(max-width:860px) 56vw, 34vw',0,'fetchpriority="high" draggable="false"')}</button>`).join('');
let lead=null;
function meet(h,x){if(h===lead)return;const hero=$('#hero'),r=hero.getBoundingClientRect(),b=$(`#cast [data-h=${h}]`),q=b.getBoundingClientRect(),cx=q.left+q.width/2-r.left,cy=q.top+q.height*.4-r.top;
 $$('#cast button').forEach(e=>{e.classList.toggle('on',e===b);e.setAttribute('aria-pressed',e===b)});
 if(lead!==null||x){const f=$('#flood');f.style.background=B[h];if(!still)f.animate([{clipPath:`circle(0 at ${cx}px ${cy}px)`},{clipPath:`circle(${Math.hypot(r.width,r.height)}px at ${cx}px ${cy}px)`}],{duration:750,easing:'cubic-bezier(.3,.7,.2,1)'}).onfinish=()=>{hero.style.backgroundColor=B[h];if(lead===h)f.style.background='none'};else hero.style.backgroundColor=B[h]}
 lead=h;const s=$('#say');s.innerHTML=`<p><b>${H[h].d}, House of ${H[h].n}</b>“${H[h].q}”</p>`;const w=s.offsetWidth;s.style.setProperty('--x',Math.max(34,Math.min(w-34,cx-(r.width-w)/2))+'px')}
$('#cast').onclick=e=>{const b=e.target.closest('button');if(b)meet(b.dataset.h,1)};
if(matchMedia('(hover:hover)').matches){let t;$('#cast').onpointerover=e=>{const b=e.target.closest('button');clearTimeout(t);if(b)t=setTimeout(()=>meet(b.dataset.h,1),90)};$('#cast').onpointerleave=()=>clearTimeout(t)}

/* ---------- houses ---------- */
$('#hs').innerHTML=K.map(h=>{const o=H[h];return`<article data-h="${h}" style="--b:${B[h]}"><button aria-expanded="false" aria-controls="i-${h}">${art(h,'(max-width:860px) 92vw, 620px',1,'loading="lazy"')}<span>${o.n}</span></button><div class="inf" id="i-${h}"><div><i class="crest" style="--cut:${B[h]}">${em(h)}</i><h3>House of ${o.n}</h3><p class="q">“${o.q}”</p><dl><div><dt>Dragon</dt><dd>${o.d}</dd></div><div><dt>Nature</dt><dd>${o.t}</dd></div><div><dt>Stories</dt><dd>${o.g}</dd></div></dl><a class="btn" href="#test">Is this my house?</a></div></div></article>`}).join('');
function house(h){$$('#hs article').forEach(a=>{const on=a.dataset.h===h;a.classList.toggle('on',on);$('button',a).setAttribute('aria-expanded',on);$('.inf',a).inert=!on})}
$('#hs').onclick=e=>{const b=e.target.closest('article>button');if(!b)return;const a=b.parentNode,y=b.getBoundingClientRect().top;house(a.dataset.h);if(innerWidth<861&&y>0){const keep=()=>scrollBy({top:b.getBoundingClientRect().top-y,behavior:'instant'});keep()}};house('fire');

/* ---------- products: edit titles, prices and covers here ---------- */
const PR=[
 {id:'ashes',n:'Ashes of the Ninth Gate',s:'Manga, volume 1',p:14,h:'fire',t:'Books',tc:'#a81f10',tag:'New'},
 {id:'tide',n:'Letters to the Tide',s:'Graphic novel',p:22,h:'water',t:'Books',tc:'#17406b'},
 {id:'lantern',n:'The Hollow Lantern',s:'Manhwa, season 1',p:18,h:'dark',t:'Books',tc:'#17151a'},
 {id:'wander',n:'Wander, Softly',s:'Poetry collection',p:16,h:'wind',t:'Books',tc:'#0f5a51'},
 {id:'set',n:'Starter set',s:'Two books and a pin',p:39,h:'fire',t:'Merch',v:'set',tag:'Save $5'},
 {id:'print',n:'Solenne art print',s:'12 x 15 in, ready to frame',p:28,h:'light',t:'Merch',v:'frame'},
 {id:'cards',n:'Seven dragons card set',s:'Seven art cards',p:15,h:'aether',t:'Merch',v:'fan'},
 {id:'pin',n:'House of Fire pin',s:'Enamel, gold finish',p:12,h:'fire',t:'Merch',v:'pin'}];
const by=id=>PR.find(p=>p.id===id),$m=n=>'$'+n.toFixed(2);
const cov=p=>`<div class="cv" style="background-image:url(../img/${p.id}.webp);--t:${p.tc}"><b>${p.n}</b></div>`,pin=h=>`<div class="pin" style="--cut:var(--red)"><i>${em(h)}</i></div>`;
const pic=p=>p.v==='set'?`<div class="set">${cov(by('ashes'))}${cov(by('lantern'))}${pin('fire')}</div>`:p.v==='frame'?`<div class="frame" style="background-image:url(../img/light.webp)"></div>`:p.v==='pin'?pin(p.h):p.v==='fan'?`<div class="fan">${['water','dark','fire','wind','aether'].map((h,n)=>`<i style="--n:${n};background-image:url(../img/${h}.webp)"></i>`).join('')}</div>`:cov(p);
const thumb=p=>`<div class="th">${pic(p)}</div>`;

const tint=p=>B[{cards:'dark',lantern:'aether',pin:'earth',set:'light',print:'water'}[p.id]||p.h];
let filt='All';
const LAY={All:[['ashes','tide','lantern','wander','pin','set','print','cards'],'ashes','set'],Books:[['ashes','tide','lantern','wander'],'ashes','wander'],Merch:[['set','print','cards','pin'],'set','pin']};
function shop(){$('#filters').innerHTML=Object.keys(LAY).map(x=>`<button aria-pressed="${x===filt}">${x}</button>`).join('');const[l,big,wide]=LAY[filt];
 $('#goods').innerHTML=l.map(by).map(p=>`<article class="good ${p.id===big?'big':p.id===wide?'wide':''}" style="--b:${tint(p)}"><div class="pic">${pic(p)}</div><div class="gi"><h3>${p.n}</h3><p>${p.tag?`<b class="tag">${p.tag}</b>`:''}${p.s}</p><div class="b"><strong>${$m(p.p)}</strong><button class="btn" data-add="${p.id}" aria-label="Add ${p.n} to cart">Add<span> to cart</span></button></div></div></article>`).join('')}
$('#filters').onclick=e=>{const b=e.target.closest('button');if(b){filt=b.textContent;shop();$('#filters [aria-pressed=true]').focus()}};shop();

/* ---------- character test: numbers are points for each house ---------- */
const Q=[
 ['You find a door in the forest that was not there yesterday.',[['Kick it open',{fire:3,wind:1}],['Knock, and wait',{earth:3,light:1}],['Study the markings first',{aether:3,dark:1}],['Put an ear to the wood and listen',{water:2,dark:2}]]],
 ['Your best friend is in trouble. You are the one who...',[['Gets there first',{wind:3,fire:1}],['Stays all night',{water:3,earth:2}],['Tells them the hard truth',{light:3,fire:1}],['Quietly deals with whoever caused it',{dark:3,earth:1}]]],
 ['Pick a scene to live in for one chapter.',[['The final battle, everyone watching',{fire:3,light:1}],['A storm rolling in at midnight',{water:2,dark:2}],['The sky above an unfamiliar country',{wind:3,aether:1}],['A garden where the plants are awake',{earth:3,aether:1}]]],
 ['What scares you most?',[['Being forgotten',{light:2,aether:2}],['Standing still',{wind:3,fire:1}],['Losing the people I love',{water:3,earth:1}],['Nothing. I scare it back',{dark:3,fire:1}]]],
 ['The last page. How does your story end?',[['With a promise kept',{earth:3,light:1}],['With a sunrise',{light:3,wind:1}],['With one more fight ahead',{fire:3,dark:1}],['With a door to another world',{aether:3,wind:1}]]]];
const first={fire:'ashes',water:'tide',dark:'lantern',wind:'wander',earth:'wander',light:'tide',aether:'ashes'};
const QB=['wind','water','dark','light','aether'];
let step=0,score={},past=[],mine=store.get('house',null);if(!H[mine])mine=null;
function quiz(f){const q=$('#quiz'),T=$('#test');
 if(step<5){T.style.backgroundColor=B[QB[step]];q.className='wrap ask';q.innerHTML=`<div class="qh"><h2>Which dragon are you?</h2><p>Five quick questions. No sign up needed.</p>${art(QB[step],'(max-width:860px) 150px, 460px',0)}</div><div class="qq"><p class="cnt"><i>${[0,1,2,3,4].map(i=>`<b class="${i<=step?'on':''}"></b>`).join('')}</i>Question ${step+1} of 5</p><h3 tabindex="-1">${Q[step][0]}</h3><div class="ans">${Q[step][1].map((a,i)=>`<button data-a="${i}">${a[0]}</button>`).join('')}</div>${step?'<button class="back" data-back>Go back</button>':''}</div>`}
 else{const s=K.map(h=>[h,score[h]||0]).sort((a,b)=>b[1]-a[1]).slice(0,3).filter(x=>x[1]),tot=s.reduce((a,b)=>a+b[1],0),h=s[0][0],o=H[h],pc=s.map(x=>Math.floor(x[1]/tot*100));pc[0]+=100-pc.reduce((a,b)=>a+b);mine=h;store.set('house',h);renderCart();const b=by(first[h]);T.style.backgroundColor=B[h];q.className='wrap res';
  q.innerHTML=`<div class="rt"><h2 tabindex="-1">You are House of ${o.n}</h2><p class="ld">${o.d} is your guide. ${o.t}${s[1]?` You also carry a little ${s.slice(1).map(x=>H[x[0]].n).join(' and ')}.`:''}</p><div class="orbs">${s.map((x,i)=>`<div style="--s:${Math.sqrt(pc[i]/pc[0]).toFixed(2)};--b:${B[x[0]]}"><i><img src="${sm(x[0])}" alt=""></i><strong>${pc[i]}%</strong>${H[x[0]].n}</div>`).join('')}</div><div class="pick">${thumb(b)}<div><p>Read this first</p><h4>${b.n}</h4><p>${b.s}, ${$m(b.p)}</p></div><button class="btn" data-add="${b.id}">Add to cart</button></div><button class="back" data-again>Try again</button></div><div class="rd">${art(h,'(max-width:860px) 92vw, 640px',1)}</div>`}
 if(f){$('[tabindex]',q)?.focus({preventScroll:true});const r=(step<5&&innerWidth<861?$('.qq'):T).getBoundingClientRect();if(r.top<0||step===5||innerWidth<861)scrollTo({top:scrollY+r.top-(innerWidth>860?22:step===5?0:14),behavior:still?'auto':'smooth'})}}
const tally=()=>{score={};past.forEach((a,i)=>{const p=Q[i][1][a][1];for(const k in p)score[k]=(score[k]||0)+p[k]})};
$('#quiz').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('again'in b.dataset){step=0;past=[];quiz(1)}else if('back'in b.dataset){past.pop();step--;quiz(1)}else if(b.dataset.a){past.push(+b.dataset.a);tally();step++;quiz(1)}};

/* ---------- genres ---------- */
const GN={
 Romance:[['fire','Strong passion and desire'],['water','Love that ebbs and flows'],['earth','Steadfast ground']],
 Adventure:[['wind','The pull of the horizon'],['earth','Friends who hold the line'],['light','A reason to come home']],
 Mystery:[['dark','What somebody is hiding'],['water','Motives under the surface'],['light','The moment it makes sense']],
 'Dark fantasy':[['dark','A danger nobody names'],['aether','A world with its own laws'],['fire','The will to fight']],
 Poetry:[['wind','Rhythm and breath'],['water','Honest feeling'],['aether','What words leave out']]};
$('#gen').innerHTML=Object.keys(GN).map(x=>`<button>${x}</button>`).join('');
function genre(n){$$('#gen button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===n));$('#mix').innerHTML=GN[n].map(([h,t],i)=>`<article class="p${i}"><div style="background-color:${B[h]}">${art(h,'(max-width:860px) 92vw, 460px',1,'loading="lazy"')}</div><p><b>${H[h].n}</b>${t}</p></article>`).join('')}
$('#gen').onclick=e=>{const b=e.target.closest('button');if(b)genre(b.textContent)};genre('Romance');

/* ---------- works in progress ---------- */
const WK=[{n:'What the Mountain Kept',h:'earth',s:'Coloring',v:75,q:'Nearly grown. Color is going on now.'},{n:'Seven Names for Heaven',h:'aether',s:'Inking',v:50,q:'The stars are inked. Next, the moon.'},{n:'The Long Way to Morning',h:'light',s:'Pencils',v:25,q:'First light. The story has begun.'}];
const ST=['Pencils','Inking','Coloring','Ready'];
$('#works').innerHTML=WK.map(w=>{const k=ST.indexOf(w.s);return`<article><img src="${sm(w.h)}" alt="${H[w.h].d}" width="72" height="72" loading="lazy"><h3>${w.n}</h3><p>“${w.q}”</p><ol style="--b:${B[w.h]}">${ST.map((x,i)=>`<li class="${i<=k?'on':''}"${i===k?' aria-current="step"':''}>${x}</li>`).join('')}</ol></article>`}).join('');
$('.rv input').oninput=e=>e.target.parentNode.style.setProperty('--v',e.target.value);

/* ---------- footer crests ---------- */
$('#crests').innerHTML=K.map(h=>`<a href="#houses" data-house="${h}"><i style="--b:${B[h]};--cut:${B[h]}">${em(h)}</i>${H[h].n}</a>`).join('');
$('footer').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(a.dataset.house)house(a.dataset.house);if(a.dataset.filter){filt=a.dataset.filter;shop()}});

/* ---------- side cart ---------- */
const FREE=50;let cart=store.get('cart',{}),back=null;for(const k in cart)if(!by(k))delete cart[k];
function renderCart(){store.set('cart',cart);const ids=Object.keys(cart),n=ids.reduce((a,k)=>a+cart[k],0),sub=ids.reduce((a,k)=>a+cart[k]*by(k).p,0);
 $$('.count').forEach(c=>{c.textContent=n;c.classList.toggle('on',!!n)});const g=mine||(ids[0]?by(ids[0]).h:'aether');$('#cartHead').style.background=B[g];$('#cartHead img').src=`img/${g}-m.webp`;$('#runner').src=sm(g);$('#sub').textContent=$m(sub);$('#checkout').disabled=!n;$('#shipMsg').textContent=sub>=FREE?'Your order ships free.':`${$m(FREE-sub)} away from free shipping`;$('#ship').style.setProperty('--p',Math.min(1,sub/FREE));
 $('#lines').innerHTML=n?ids.map(k=>{const p=by(k);return`<div class="ln">${thumb(p)}<div><h3>${p.n}</h3><small>${p.s}</small><div class="qty"><button data-q="${k}" data-d="-1" aria-label="One less ${p.n}">−</button><span>${cart[k]}</span><button data-q="${k}" data-d="1" aria-label="One more ${p.n}">+</button><button class="rm" data-q="${k}" data-d="0">Remove</button></div></div><strong>${$m(cart[k]*p.p)}</strong></div>`}).join(''):`<div class="empty"><h3>Your cart is empty</h3><p>Here are some good first picks.</p></div>`;
 const hs=ids.map(k=>by(k).h),book=ids.some(k=>by(k).t==='Books');
 const why=p=>hs.includes(p.h)?`Also from the House of ${H[p.h].n}`:p.h===mine?`From your house, ${H[p.h].n}`:sub<FREE&&sub+p.p>=FREE&&n?'Gets you free shipping':p.t==='Merch'?'Goes with your books':'Something new to read';
 const u=PR.filter(p=>!cart[p.id]&&!(p.id==='set'&&(cart.ashes||cart.lantern))).map(p=>[p,(hs.includes(p.h)?4:0)+(p.h===mine?3:0)+(n&&sub<FREE&&sub+p.p>=FREE?1.5:0)+((p.t==='Merch')===book?2:0)-p.p/100]).sort((a,b)=>b[1]-a[1]).slice(0,4);
 $('#ups').innerHTML=u.length?`<h3>${n?'Goes well with your order':'Popular picks'}</h3>`+`<div class="upr" tabindex="-1">${u.map(([p])=>`<div class="up" style="--b:${tint(p)}">${thumb(p)}<h4>${p.n}</h4><p>${why(p)}</p><div><b>${$m(p.p)}</b><button class="btn" data-add="${p.id}" aria-label="Add ${p.n}">Add</button></div></div>`).join('')}</div>`:''}
$('#lines').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const k=b.dataset.q,d=+b.dataset.d;cart[k]=d?cart[k]+d:0;if(cart[k]<1)delete cart[k];renderCart();($(`#lines [data-q="${k}"][data-d="${d}"]`)||$('#cartClose')).focus()};
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a){const id=a.dataset.add;cart[id]=(cart[id]||0)+1;renderCart();$('#cart').classList.contains('open')?$('#cartClose').focus():openCart(a)}});
function openCart(f){back=f||document.activeElement;$('#cart').inert=false;$('#cart').classList.add('open');$('#shade').hidden=false;document.body.style.overflow='hidden';$('#cartClose').focus()}
function closeCart(){$('#cart').classList.remove('open');$('#cart').inert=true;$('#shade').hidden=true;document.body.style.overflow='';back&&back.isConnected&&back.focus({preventScroll:true})}
$$('.cartOpen').forEach(b=>b.onclick=()=>openCart(b));$('#cartClose').onclick=$('#shade').onclick=closeCart;
addEventListener('keydown',e=>{if(!$('#cart').classList.contains('open'))return;if(e.key==='Escape')closeCart();if(e.key==='Tab'){const f=$$('button:not(:disabled)',$('#cart')),a=f[0],z=f.at(-1);if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
$('#checkout').onclick=()=>$('#coMsg').textContent='In the finished site this opens the secure payment page.';
$('#joinForm').onsubmit=e=>{e.preventDefault();$('#joinMsg').textContent='Welcome in. (Sample form, nothing was sent.)';e.target.reset()};
const dock=()=>$('.dock').classList.toggle('show',scrollY>160);addEventListener('scroll',dock,{passive:true});dock();
renderCart();quiz();
requestAnimationFrame(()=>meet('fire'));
})();
