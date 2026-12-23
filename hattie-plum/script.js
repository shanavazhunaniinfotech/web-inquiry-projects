{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const small=matchMedia('(max-width:820px)');
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const money=n=>'$'+n.toLocaleString('en-US');

/* ---------- content: swap for the bakery's own ---------- */
const work=[
 ['rose','g-wedding-rose','The Rosalind','Weddings','hugeT','Four blush tiers with fresh garden roses, wired by hand on the morning of the wedding.','Lemon sponge, elderflower buttercream','120 guests','from $820'],
 ['croissant','g-croissant','Saturday croissants','Bread & pastry','wide','Three days of folding for eleven seconds of eating. Dusted at the very last minute.','All butter, or almond','Boxes of 6','from $24'],
 ['chocolate','g-chocolate','Midnight Drip','Birthdays','','Four layers of dark chocolate, one very shiny ganache, no apologies.','Dark chocolate, salted caramel','24 guests','from $160'],
 ['cupcakes','g-cupcakes','Strawberry clouds','Small bakes','','Whipped strawberry icing, white chocolate ribbon and one good berry.','Vanilla, strawberry','Boxes of 12','from $42'],
 ['lavender','g-wedding-lavender','Bare & Lavender','Weddings','tall','A barely iced cake that lets the layers show, finished with roses and wild lavender.','Vanilla bean, raspberry jam','90 guests','from $620'],
 ['lilac','g-lilac','Lilac & Bramble','Celebrations','tall','A soft, imperfect cake for a spring christening, with lilac from the garden next door.','Vanilla sponge, blackberry, mascarpone','25 guests','from $165'],
 ['cone','g-cone','The Dropped Cone','Birthdays','tall','For a seven-year-old who asked for ice cream and cake and saw no reason to choose.','Funfetti sponge, strawberry drip','20 guests','from $155'],
 ['cherry','g-cherry','Cherry Soda','Birthdays','tall','Pink drip, sprinkle skirt and a cherry for each decade.','Vanilla sponge, cherry compote','20 guests','from $150'],
 ['garden','g-wedding-garden','The Orchard Tier','Weddings','tall','Peonies, eucalyptus and summer berries for a long table outdoors.','Almond sponge, summer berries','140 guests','from $940'],
 ['lemon','g-lemon','Lemon Riot','Birthdays','tall','Macarons, meringue kisses and a cone on top, because the brief said "more".','Lemon curd, dark chocolate','30 guests','from $210'],
 ['cookies','g-cookies','Petal cookies','Small bakes','wide','Iced rounds topped with fruit and edible flowers, set out like a paintbox.','Shortbread, passion fruit icing','Boxes of 16','from $48'],
 ['loaf','g-loaf','Seeded rye','Bread & pastry','wide','A dark, slow loaf with a crackled crust. It makes excellent toast for a week.','Rye, sunflower, molasses','1 loaf','from $11'],
].map(a=>({id:a[0],img:`images/${a[1]}.webp`,name:a[2],cat:a[3],size:a[4],text:a[5],flavor:a[6],serves:a[7],price:a[8]}));
const table=[
 {img:'berry',h:27,ar:924/529,sw:44,ov:-3.500,g:'#C5DDAE',name:'Plain Jane',t:'Vanilla, mascarpone and blueberries. For people who like cake to taste of cake.',w:'lilac'},
 {img:'stripe',h:48,ar:642/823,sw:43,ov:-3.500,over:1,tall:1,g:'#FFB3C4',name:'Macaron Parade',t:'Hand-striped buttercream with a white chocolate drip. Serves 24.',w:'cherry'},
 {img:'mint',h:70,ar:888/1000,g:'#FFB07C',name:'Pink Rosettes',t:'Mint icing, a dozen rosettes and a great many sprinkles. Serves 30.',w:'chocolate'},
 {img:'wedding',h:100,ar:855/1100,g:'#FFD772',name:'The Rosalind',t:'Four blush tiers, lemon and elderflower, fresh garden roses. Serves 120.',w:'rose',on:1},
 {img:'cone',h:59,ar:643/900,sw:36,ov:-3.500,g:'#C9BCEB',name:'The Dropped Cone',t:'Funfetti layers, strawberry drip and one upside-down ice cream. Serves 20.',w:'cone',low:1},
 {img:'lemon',h:53,ar:723/900,sw:46,ov:-3,tall:1,g:'#FFC9B0',name:'Lemon Riot',t:'Lemon curd, dark chocolate, macarons and meringue. Serves 30.',w:'lemon'}];
const steps=[
 ['sift','6 weeks before','We talk','Send a date and a rough idea. You get a sketch, a flavor plan and a fixed price within two days.'],
 ['fill','4 weeks before','You taste','Choose four flavors for a tasting box. Its cost comes off your cake when you book.'],
 ['ice','The week of','We bake','Everything is baked fresh in the 48 hours before your party. Nothing is frozen, nothing is rushed.'],
 ['finish','The day','You cut','We deliver, set up and add the last flowers. All you need is a knife and somebody to sing.']];
const products=[
 {id:'taste',img:'images/p-slice.webp',name:'Tasting box',price:38,d:'Four flavors, two slices of each. Comes off your cake when you book.',up:'Try before you book'},
 {id:'swirls',img:'images/p-swirls.webp',name:'Cinnamon swirls',price:26,d:'Six sticky swirls with pearl sugar. Best warm, rarely left.',up:'Goes with coffee'},
 {id:'macarons',img:'images/p-macarons.webp',name:'Macarons',price:32,d:'A dozen in six flavors, crisp outside and soft in the middle.',up:'A dozen, six flavors'},
 {id:'tarts',img:'images/p-tarts.webp',name:'Citrus tarts',price:30,d:'Four crumbly tarts with vanilla cream, orange and blackberry.',up:'Bright and sharp'},
 {id:'velvet',img:'images/p-velvet.webp',name:'Red velvet cupcakes',price:34,d:'',up:'Box of six',extra:1},
 {id:'choc',img:'images/p-choc.webp',name:'Rubble cookies',price:18,d:'',up:'Six, dark chocolate',extra:1},
 {id:'candles',svg:'candles',name:'Tall candles',price:9,d:'',up:'Ten, plum and butter',extra:1}];
const qa=[
 ['How far ahead should I book?','Six weeks is comfortable for a birthday or celebration cake, and four to six months for a wedding. If your date is closer, ask anyway. We sometimes have a gap.'],
 ['How much does a cake cost?','Single tiers start at $140 and three-tier wedding cakes at around $560. The cake designer above gives a guide price, and we confirm a fixed one before you pay anything.'],
 ['Can you bake around allergies?','We can make gluten-free, egg-free and vegan versions of most flavors. Our kitchen handles nuts, wheat, eggs and milk, so we cannot promise any bake is free of traces.'],
 ['Do you deliver?','Yes, within 30 miles, and we set up tiered cakes ourselves. Small bakes can be collected on Saturdays, with free local delivery over $75.'],
 ['What if my plans change?','Move your date for free up to three weeks before. After that we will do our best, but the butter may already be bought.']];

/* ---------- header ---------- */
const hd=$('header'),mb=$('.menubtn');
const onScroll=()=>hd.classList.toggle('on',scrollY>40);addEventListener('scroll',onScroll,{passive:true});onScroll();
const menu=o=>{hd.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};
mb.onclick=()=>menu(!hd.classList.contains('open'));$('#nav').onclick=()=>menu(false);
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

/* ---------- hero table ---------- */
const stand=(tall)=>{const h=tall?86:52;return `<svg class="stand" viewBox="0 0 200 ${h+18}" aria-hidden="true"><path d="M88 14h24c-2 ${h*.35} 0 ${h*.45} 12 ${h*.62}q22 8 26 ${h*.38-4}H50q4-${h*.38-12} 26-${h*.38-4}c12-${h*.17} 14-${h*.27} 12-${h*.62}z" fill="#FFFCF5"/><path d="M103 14h9c-2 ${h*.35} 0 ${h*.45} 12 ${h*.62}q22 8 26 ${h*.38-4}h-30c-4-${h*.4}-17-${h*.4}-17-${h}z" fill="#4A1230" opacity=".13"/><ellipse cx="100" cy="12" rx="99" ry="11" fill="#EBDCCB"/><ellipse cx="100" cy="9" rx="99" ry="9" fill="#FFFCF5"/></svg>`};
const stage=$('#stage');
stage.innerHTML=table.map((c,i)=>`<button class="item${c.over?' over':''}" style="--h:${c.h};--i:${Math.abs(i-3)};${c.sw?`--sw:${c.sw};--ov:${c.ov}`:''}" aria-pressed="false" aria-label="${c.name}. ${c.t}"><img src="images/cut-${c.img}.webp" alt="" width="${Math.round(c.ar*500)}" height="500">${c.sw?stand(c.tall):''}</button>`).join('');
const items=$$('.item');let cur=-1;
const pick=i=>{if(i===cur)return;cur=i;const c=table[i];items.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('#hero').style.setProperty('--g',c.g);$('#cap').innerHTML=`<strong>${c.name}</strong>${c.t}`};
items.forEach((b,i)=>{b.onpointerenter=e=>{if(e.pointerType==='mouse')pick(i)};b.onfocus=()=>pick(i);b.onclick=()=>{pick(i);if(small.matches)b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});else openWork(table[i].w)}});
$('#capbtn').onclick=()=>openWork(table[cur].w);
pick(3);
const center=()=>{if(small.matches){const b=items[3];stage.scrollLeft=b.offsetLeft+b.offsetWidth/2-stage.clientWidth/2}};
center();addEventListener('load',center);
stage.addEventListener('scroll',()=>{if(!small.matches)return;const m=stage.scrollLeft+stage.clientWidth/2;let best=0,d=1e9;items.forEach((b,i)=>{const x=Math.abs(b.offsetLeft+b.offsetWidth/2-m);if(x<d){d=x;best=i}});pick(best)},{passive:true});

/* ---------- portfolio ---------- */
const cats=['All',...new Set(work.map(w=>w.cat))];let shown=work;
$('#filters').innerHTML=cats.map((c,i)=>`<button aria-pressed="${!i}">${esc(c)}</button>`).join('');
const drawGrid=()=>{$('#grid').innerHTML=shown.map(w=>`<button class="tile ${w.size}" data-w="${w.id}"><img src="${w.img}" alt="" loading="lazy"><span>${w.name}</span></button>`).join('')};drawGrid();
$('#filters').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));const c=b.textContent;shown=c==='All'?work:work.filter(w=>w.cat===c);$('#grid').classList.toggle('f',c!=='All');drawGrid()};
$('#grid').onclick=e=>{const b=e.target.closest('[data-w]');if(b)openWork(b.dataset.w)};
const view=$('#view');
function openWork(id){let list=shown.some(w=>w.id===id)?shown:work,i=list.findIndex(w=>w.id===id);
 const draw=()=>{const w=list[i];$('#vin').innerHTML=`<img src="${w.img}" alt="${esc(w.name)}"><div class="vtext"><nav aria-label="Browse"><button class="x" data-s="-1">Previous</button><button class="x" data-s="1">Next</button><button class="x" data-close>Close</button></nav><h2>${w.name}</h2><p>${w.text}</p><dl><dt>Made for</dt><dd>${esc(w.cat)}</dd><dt>Flavor</dt><dd>${w.flavor}</dd><dt>Serves</dt><dd>${w.serves}</dd><dt>Guide price</dt><dd>${w.price}</dd></dl><button class="btn" data-like>Ask for something like this</button></div>`};
 $('#vin').onclick=e=>{const s=e.target.dataset.s;if(s){i=(i+ +s+list.length)%list.length;draw();$(`#vin [data-s="${s}"]`).focus()}
  if('like' in e.target.dataset){const w=list[i];view.close();addIdea({name:w.name,desc:'Inspired by our portfolio, '+w.price,img:w.img})}};
 draw();if(!view.open)view.showModal()}

/* ---------- cake designer ---------- */
const D={tiers:3,color:'#FFB3C4',finish:'Drip',top:'Cherries',flavor:'Pistachio & raspberry'};
const colors={'Blush':'#FFB3C4','Butter':'#FFE08A','Mint':'#A9DDC6','Cream':'#FFF6E3','Lilac':'#CDBDEB','Cocoa':'#6A3A2B'};
const inside={'Lemon & elderflower':['#F6DC8C','#FFF8E0','#F0BB2C'],'Chocolate & cherry':['#5B2C20','#FFEDE4','#B0173A'],'Pistachio & raspberry':['#B7C57A','#FFF3EC','#D62F5D'],'Vanilla & strawberry':['#F5DCA6','#FFF9F0','#F0697E'],'Carrot & walnut':['#C67F3F','#FFF6E4','#8C5226']};
const guests=[0,20,50,90,130],base=[0,140,320,560,820],fin={Smooth:0,Stripes:20,Drip:25,Petals:45},tops={Cherries:15,Macarons:35,Roses:60,Berries:30};
const price=()=>base[D.tiers]+fin[D.finish]*D.tiers+tops[D.top];
const chips=(k,o,l)=>`<fieldset><legend>${l}</legend><div class="chips">${o.map(v=>`<button type="button" data-k="${k}" data-v="${esc(v)}">${esc(k==='tiers'?v+(v>1?' tiers':' tier'):v)}</button>`).join('')}</div></fieldset>`;
$('#opts').innerHTML=chips('tiers',[1,2,3,4],'Tiers')+`<fieldset><legend>Icing color</legend><div class="sw">${Object.entries(colors).map(([n,c])=>`<button type="button" style="--c:${c}" data-k="color" data-v="${c}" aria-label="${n}" title="${n}"></button>`).join('')}</div></fieldset>`+chips('finish',Object.keys(fin),'Finish')+chips('top',Object.keys(tops),'On top')+chips('flavor',Object.keys(inside),'Inside');
const mix=(h,t,a)=>{const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const A=p(h),B=p(t);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*a).toString(16).padStart(2,'0')).join('')};
const topper=(cx,cy,w)=>{let o='';const n=D.top==='Roses'?5:7;
 const pts=[...Array(n)].map((_,i)=>{const a=Math.PI*(2*i/n)+.3;return[cx+Math.cos(a)*w*.36,cy+Math.sin(a)*w*.075]}).sort((a,b)=>a[1]-b[1]);
 for(const[x,y]of pts){
  if(D.top==='Cherries')o+=`<path d="M${x-17} ${y+3}q3-12 17-17 14 5 17 17-17 9-34 0z" fill="#FFFCF5"/><path d="M${x} ${y-20}q2-20 13-27" stroke="#5E8A4A" stroke-width="2.500" fill="none"/><circle cx="${x}" cy="${y-18}" r="10.500" fill="#C8163F"/><circle cx="${x-3.500}" cy="${y-22}" r="2.800" fill="#FFB3C4"/>`;
  if(D.top==='Macarons')o+=`<g transform="rotate(${(x-cx)/4} ${x} ${y-15})"><circle cx="${x+5}" cy="${y-15}" r="18" fill="#D98A9C"/><circle cx="${x+2.500}" cy="${y-15}" r="17.500" fill="#FFFCF5"/><circle cx="${x-2}" cy="${y-15}" r="18" fill="#FF9DB3"/><ellipse cx="${x-7}" cy="${y-22}" rx="5" ry="3.500" fill="#FFD3DD"/></g>`;
  if(D.top==='Roses')o+=`<path d="M${x-28} ${y-4}q14-18 28-4 14-14 28 4-14 12-28 4-14 8-28-4z" fill="#5E8A4A"/><circle cx="${x}" cy="${y-16}" r="22" fill="#F08FA8"/><path d="M${x-22} ${y-16}a22 22 0 0 0 44 0q-10 12-22 10-12 2-22-10z" fill="#E0708D"/><circle cx="${x}" cy="${y-19}" r="13" fill="#FFB3C4"/><path d="M${x-7} ${y-19}q7-9 13-1-4 9-10 4" stroke="#C8506F" stroke-width="2.500" fill="none"/>`;
  if(D.top==='Berries')o+=`<circle cx="${x-10}" cy="${y-8}" r="11" fill="#3B3F78"/><circle cx="${x+10}" cy="${y-7}" r="11" fill="#2C2F60"/><circle cx="${x}" cy="${y-20}" r="11.500" fill="#C8163F"/><circle cx="${x-4}" cy="${y-24}" r="3" fill="#F2708D"/><circle cx="${x-13}" cy="${y-12}" r="3" fill="#7A80BE"/>`;}
 return o};
let last='';
const drawCake=()=>{const n=D.tiers,cx=265,c=D.color,dk=mix(c,'#4A1230',.2),lt=mix(c,'#FFFFFF',.38),dripC=c==='#6A3A2B'?'#FFF6E3':'#5B2C20';
 const ws=[0,[300],[310,205],[330,240,152],[350,266,186,112]][n],hs=[0,[190],[160,140],[130,118,104],[112,104,92,80]][n];
 let y=520,o=`<defs><linearGradient id="sh"><stop stop-color="#4A1230" stop-opacity=".16"/><stop offset=".3" stop-color="#fff" stop-opacity=".2"/><stop offset=".62" stop-color="#4A1230" stop-opacity="0"/><stop offset="1" stop-color="#4A1230" stop-opacity=".27"/></linearGradient></defs>
 <ellipse cx="300" cy="622" rx="300" ry="15" fill="#4A1230" opacity=".13"/>
 <path d="M240 540h50q-3 38 22 52 40 8 44 28H174q4-20 44-28 25-14 22-52z" fill="#FFFCF5"/><path d="M270 540h20q-3 38 22 52 40 8 44 28h-62q-24-30-24-80z" fill="#4A1230" opacity=".12"/>
 <ellipse cx="${cx}" cy="534" rx="215" ry="32" fill="#E2CFC0"/><ellipse cx="${cx}" cy="526" rx="215" ry="32" fill="#FFFCF5"/>`;
 ws.forEach((w,i)=>{const h=hs[i],r=w/2,ry=w*.092,x=cx-r,t=y-h;const body=`M${x} ${t}v${h}a${r} ${ry} 0 0 0 ${w} 0v-${h}z`;
  let g=`<clipPath id="k${i}"><path d="${body}"/></clipPath><ellipse cx="${cx}" cy="${y+5}" rx="${r+7}" ry="${ry+3}" fill="#4A1230" opacity=".18"/><path d="${body}" fill="${c}"/><g clip-path="url(#k${i})">`;
  if(D.finish==='Stripes')for(let q=t+16;q<y+ry;q+=24)g+=`<path d="M${x} ${q}a${r} ${ry} 0 0 0 ${w} 0" fill="none" stroke="${mix(c,c==='#FFF6E3'?'#FFB3C4':'#FFFFFF',.72)}" stroke-width="10"/>`;
  if(D.finish==='Petals'){const s=26,rows=Math.ceil((h+ry)/s)+1;for(let q=0;q<rows;q++){const m=Math.round(w/s)+1;for(let p=0;p<=m;p++){const px=x+(p-.5*(q%2))*s,k=(px-cx)/r,ey=t+q*s+(Math.abs(k)<1?Math.sqrt(1-k*k)*ry:0);g+=`<circle cx="${px}" cy="${ey}" r="16" fill="${mix(c,'#4A1230',.03+q/rows*.3)}" stroke="${mix(c,'#4A1230',.16+q/rows*.3)}" stroke-width="1.500"/>`}}}
  g+=`<path d="${body}" fill="url(#sh)"/></g><ellipse cx="${cx}" cy="${t}" rx="${r}" ry="${ry}" fill="${lt}"/>`;
  if(D.finish==='Drip'){const m=Math.max(7,Math.round(w/27)),L=[.3,.52,.2,.6,.36,.18,.46,.28,.56];let d=`M${x} ${t}`;const st=w/m;
   for(let p=0;p<m;p++){const a=x+p*st,yy=u=>{const k=(u-cx)/r;return t+Math.sqrt(Math.max(0,1-k*k))*ry};const l=h*L[(p+i*2)%9];const a1=a+st*.2,a2=a+st*.8;d+=`L${a} ${yy(a)+5}Q${a1} ${yy(a1)+6} ${a1} ${yy(a1)+16}V${yy(a1)+l}a${st*.3} ${st*.3} 0 0 0 ${st*.6} 0V${yy(a2)+16}Q${a2} ${yy(a2)+6} ${a+st} ${yy(a+st)+5}`}
   g+=`<path d="${d}L${x+w} ${t}z" fill="${dripC}"/><ellipse cx="${cx}" cy="${t}" rx="${r}" ry="${ry}" fill="${dripC}"/><ellipse cx="${cx-r*.2}" cy="${t-ry*.2}" rx="${r*.6}" ry="${ry*.5}" fill="#fff" opacity=".13"/>`}
  else if(i<n-1||D.finish!=='Drip'){const m=Math.round(w/17);for(let p=0;p<=m;p++){const a=Math.PI*p/m;g+=`<circle cx="${cx-Math.cos(a)*r}" cy="${y+Math.sin(a)*ry}" r="6.500" fill="${lt}" stroke="${dk}" stroke-width="1"/>`}}
  if(i===n-1)g+=topper(cx,t,w);
  o+=`<g class="tierg" style="${last===n+''?'animation:none':`animation-delay:${i*90}ms`}">${g}</g>`;y=t});
 const[s,cr,jam]=inside[D.flavor];/* the slice */
 o+=`<g><ellipse cx="535" cy="606" rx="104" ry="17" fill="#E2CFC0"/><ellipse cx="535" cy="601" rx="104" ry="17" fill="#FFFCF5"/><path d="M455 470 610 452v136L455 602z" fill="${s}"/>`;
 const band=(a,b,col)=>`<path d="M455 ${470+132*a}L610 ${452+136*a}V${452+136*b}L455 ${470+132*b}z" fill="${col}"/>`;
 for(const q of[.27,.6])o+=band(q,q+.05,cr)+band(q+.05,q+.1,jam)+band(q+.1,q+.14,cr);
 for(let i=0;i<46;i++){const u=((i*47)%97)/97,v=((i*31)%89)/89;if((v>.24&&v<.44)||(v>.57&&v<.77)||v>.95||v<.05)continue;o+=`<circle cx="${460+u*142}" cy="${470-u*18+v*132}" r="${1.300+i%3*.6}" fill="#4A1230" opacity=".16"/>`}
 o+=`<path d="M610 452l18-10v136l-18 10z" fill="${dk}"/><path d="M455 470 610 452l18-10-34-14z" fill="${D.finish==='Drip'?dripC:lt}"/><path d="M455 470 610 452v9L455 479z" fill="${D.finish==='Drip'?dripC:c}"/></g>`;
 last=n+'';$('#cake').innerHTML=o;$('#cake').setAttribute('aria-label',`${n} tier cake, ${D.finish.toLowerCase()} finish, ${D.top.toLowerCase()} on top, ${D.flavor.toLowerCase()} inside`);
 $('#estname').textContent=`${n} tier${n>1?'s':''}, ${D.flavor.toLowerCase()}, serves ${guests[n]}`;$('#estprice').textContent='from '+money(price());
 $$('#opts [data-k]').forEach(b=>b.setAttribute('aria-pressed',String(D[b.dataset.k])===b.dataset.v))};
$('#opts').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;D[b.dataset.k]=b.dataset.k==='tiers'?+b.dataset.v:b.dataset.v;drawCake()};
drawCake();
const colorName=()=>Object.keys(colors).find(k=>colors[k]===D.color).toLowerCase();
$('#bform').onsubmit=e=>{e.preventDefault();addIdea({name:`Your ${D.tiers}-tier cake`,desc:`${D.flavor}, ${colorName()} icing, ${D.finish.toLowerCase()}, ${D.top.toLowerCase()}. Guide price ${money(price())}`,svg:$('#cake').innerHTML.replaceAll('class="tierg"','').replace(/id="(k\d|sh)"/g,'id="c$1"').replace(/url\(#(k\d|sh)\)/g,'url(#c$1)')})};

/* ---------- process films ---------- */
$('#steps').innerHTML=steps.map((s,i)=>`<button class="step${i===2?' on':''}" aria-pressed="${i===2}"><video src="media/${s[0]}.mp4" poster="media/${s[0]}.jpg" muted loop playsinline preload="none"></video><div><small>${s[1]}</small><h3>${s[2]}</h3><p>${s[3]}</p></div></button>`).join('');
const st=$$('.step');const vis=new Set();
const films=()=>st.forEach(s=>{const v=s.firstChild;if(!still&&vis.has(s)&&(small.matches||s.classList.contains('on')))v.play().catch(()=>{});else v.pause()});
const act=s=>{st.forEach(x=>{x.classList.toggle('on',x===s);x.setAttribute('aria-pressed',x===s)});films()};
st.forEach(s=>{s.onclick=s.onfocus=()=>act(s);s.onpointerenter=e=>{if(e.pointerType==='mouse')act(s)}});
const filmIO=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));films()},{threshold:.25});st.forEach(s=>filmIO.observe(s));

/* ---------- shop, faq ---------- */
$('#shelf').innerHTML=products.filter(p=>!p.extra).map(p=>`<article class="prod"><div class="pimg"><img src="${p.img}" alt="${p.name}" loading="lazy"></div><h3>${p.name}</h3><p>${p.d}</p><button class="add" data-add="${p.id}" aria-label="Add ${p.name} to box, ${money(p.price)}"><span>Add to box</span><span>${money(p.price)}</span></button></article>`).join('');
$('#qa').innerHTML=qa.map((q,i)=>`<details name="qa"${i?'':' open'}><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('');

/* ---------- side cart ---------- */
const cart=$('#cart'),FREE=75;let bag={},ideas=[];
const candles='<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#C5DDAE"/>'+[[24,'#4A1230',46],[43,'#FFD772',34],[62,'#C8163F',42],[81,'#FFFCF5',30],[100,'#4A1230',48]].map(([x,c,y])=>`<rect x="${x-5}" y="${y}" width="10" height="${120-y}" fill="${c}"/><path d="M${x} ${y-22}q9 11 0 18-9-7 0-18z" fill="#F58A1F"/>`).join('')+'</svg>';
const pic=p=>p.svg==='candles'?candles:`<img src="${p.img}" alt="">`;
const get=id=>products.find(p=>p.id===id);
const drawCart=()=>{const ids=Object.keys(bag),sum=ids.reduce((s,i)=>s+bag[i]*get(i).price,0),n=ids.reduce((s,i)=>s+bag[i],0)+ideas.length;$('#count').textContent=n;
 $('#prog').innerHTML=(sum>=FREE?'Free local delivery is yours.':sum?`${money(FREE-sum)} more for free local delivery`:`Free local delivery over ${money(FREE)}`)+`<div class="bar"><i style="width:${Math.min(100,sum/FREE*100)}%"></i></div>`;
 $('#lines').innerHTML=n?ideas.map((d,i)=>`<div class="line">${d.svg?`<svg viewBox="30 20 480 610" aria-hidden="true">${d.svg}</svg>`:`<img src="${d.img}" alt="">`}<div><h3>${esc(d.name)}</h3><p>${esc(d.desc)}</p><button class="rm" style="margin-left:0" data-ri="${i}">Remove</button></div><b>Inquiry</b></div>`).join('')+ids.map(i=>{const p=get(i);return `<div class="line">${pic(p)}<div><h3>${p.name}</h3><div class="qty"><button data-q="${i}" data-n="-1" aria-label="One fewer ${p.name}">&minus;</button><span>${bag[i]}</span><button data-q="${i}" data-n="1" aria-label="One more ${p.name}">+</button></div><button class="rm" data-rm="${i}">Remove</button></div><b>${money(p.price*bag[i])}</b></div>`}).join(''):`<div class="empty"><img src="images/cut-stripe.webp" alt=""><h3>Nothing in here yet</h3><p>Start with a tasting box, or design a cake of your own.</p></div>`;
 const order=ideas.length?['taste','candles','macarons','velvet','tarts','swirls','choc']:bag.swirls?['choc','tarts','macarons','velvet','taste','candles']:['macarons','choc','velvet','candles','swirls','tarts','taste'];
 const ups=(n?order:['taste','swirls','macarons','velvet','choc']).filter(i=>!bag[i]).slice(0,5);
 $('#ups').innerHTML=ups.length?`<h3>${ideas.length?'Goes well with your cake':n?'There is room in the box':'People often start with'}</h3><div class="uprow">${ups.map(i=>{const p=get(i);return `<div class="up">${pic(p)}<strong>${p.name}</strong><small>${p.up}</small><button data-up="${i}" aria-label="Add ${p.name}, ${money(p.price)}">Add ${money(p.price)}</button></div>`}).join('')}</div>`:'';
 $('#notewrap').hidden=!ids.length;
 $('#cfoot').hidden=!n;$('#cfoot').innerHTML=(ids.length?`<button class="btn" data-out>Check out, ${money(sum)}</button>`:'')+(ideas.length?(ids.length?`<p><button class="link" data-enq>Send cake inquiry</button></p>`:`<button class="btn" data-enq>Send cake inquiry</button><p>Nothing to pay until we have agreed your design.</p>`):'')};
const openCart=()=>{drawCart();if(!cart.open)cart.showModal()};
const bump=()=>{const b=$('.bagbtn');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')};
const addTo=(id,from)=>{bag[id]=(bag[id]||0)+1;sprinkle(from);bump();setTimeout(openCart,still?0:450)};
function addIdea(d){ideas.unshift(d);openCart();bump()}
$$('[data-cart]').forEach(b=>b.onclick=openCart);
$('#shelf').onclick=e=>{const b=e.target.closest('[data-add]');if(b)addTo(b.dataset.add,b)};
cart.addEventListener('click',e=>{const d=e.target.dataset;
 if(e.target===cart)cart.close();
 if(d.q){bag[d.q]+=+d.n;if(bag[d.q]<1)delete bag[d.q];drawCart();$(`#cart [data-q="${d.q}"][data-n="${d.n}"]`)?.focus()}
 if(d.rm){delete bag[d.rm];drawCart()} if(d.ri){ideas.splice(+d.ri,1);drawCart()}
 if(d.up){bag[d.up]=(bag[d.up]||0)+1;drawCart();bump()}
 if('out' in d){cart.close();toast('This is a design concept, so checkout is switched off')}
 if('enq' in d){cart.close();$('#f-msg').value='I would love to talk about:\n'+ideas.map(i=>`- ${i.name}. ${i.desc}`).join('\n');$('#contact').scrollIntoView();$('#f-name').focus({preventScroll:true})}});
view.addEventListener('click',e=>{if(e.target===view)view.close()});
document.addEventListener('click',e=>{if(e.target.closest('[data-close]'))e.target.closest('dialog').close()});
function sprinkle(el){if(still||!el)return;const r=el.getBoundingClientRect(),c=['#C8163F','#FFD772','#FFB3C4','#7FA36B','#C9BCEB'];
 for(let i=0;i<26;i++){const s=document.createElement('i');s.className='spr';s.style.cssText=`left:${r.left+r.width/2}px;top:${r.top}px;background:${c[i%5]}`;document.body.append(s);const x=(Math.random()-.5)*300;
 s.animate([{transform:'none'},{transform:`translate(${x*.7}px,${-90-Math.random()*140}px) rotate(${x*2}deg)`,easing:'ease-in',offset:.4},{transform:`translate(${x}px,320px) rotate(${x*5}deg)`,opacity:0}],{duration:1100+Math.random()*500,easing:'ease-out'}).onfinish=()=>s.remove()}}
let tt;function toast(t){const o=$('#toast');o.textContent=t;o.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>o.classList.remove('on'),3600)}
drawCart();

/* ---------- contact ---------- */
$('#occ').innerHTML=['Wedding','Birthday','Christening','Work event','Just because'].map((o,i)=>`<button type="button" aria-pressed="${i===1}">${o}</button>`).join('');
$('#occ').onclick=e=>{const b=e.target.closest('button');if(b)$$('#occ button').forEach(x=>x.setAttribute('aria-pressed',x===b))};
$('#f-guests').oninput=e=>$('#gout').textContent=e.target.value;
$('#cform').onsubmit=e=>{e.preventDefault();const n=$('#f-name'),m=$('#f-mail'),bad=!n.value.trim()?[n,'Please add your name.']:!m.value||!m.checkValidity()?[m,'Please add an email address we can reply to.']:0;
 if(bad){$('#ferr').textContent=bad[1];bad[0].focus();return}
 e.target.classList.add('done');e.target.innerHTML=`<div tabindex="-1"><h3>Thank you, ${esc(n.value.trim().split(' ')[0])}.</h3><p>This is where your customers will see their confirmation. The page is a design concept, so nothing has been sent.</p></div>`;e.target.firstChild.focus()};
}
