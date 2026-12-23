{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a,b)=>Math.min(b,Math.max(a,v));
const N=n=>`images/${n}.webp`,O=n=>`../images/${n}.webp`;

/* content: CMS collections and Wix Stores products in the real build.
   cake: id, name, line, price, relative height, width/height, light colours, order online? */
const cakes=[
 ['forest','Black forest','Dark sponge, sour cherries. Serves 14, $110',110,.9,1.08,'#c4303a','#7d121c','#33050a',1],
 ['rose','White rose','Three tiers for 100 guests. From $560',560,1,.5,'#a3b59b','#5d7360','#26352b',0],
 ['drip','Chocolate drip','Milk chocolate and caramel. Serves 16, $95',95,.74,1.13,'#d99a5b','#96562a','#3a1b0b',1],
 ['ridge','The classic','Three tiers for 80 guests. From $480',480,.94,.78,'#f0b95a','#b9742a','#54290a',0],
 ['petal','Chocolate petal','Five shades of buttercream. Serves 18, $120',120,.94,.83,'#8fb3bd','#4a7480','#18323b',1],
 ['garden','Garden cake','Vanilla cream, fresh flowers. Serves 12, $95',95,.74,1.05,'#dd8f95','#a34a58','#431520',1]];
const layers=[['Sour cherries','Soaked for two days, then piled on top just before the cake leaves the kitchen.',.09],['Dark chocolate','Poured while it is still warm, so it runs down the sides on its own.',.27],['Whipped cream','Real cream, a little vanilla and very little sugar.',.46],['Cocoa sponge','Three soft layers, baked that morning and never frozen.',.76]];
const work=[[N('p-garden'),'Garden wedding','140 guests',.62,''],[N('p-laid'),'Afternoon table','90 guests',.66,'lo'],[O('peony'),'Peony cake','A 30th birthday',.56,'hi'],[N('p-rose'),'White rose wedding','100 guests',.72,''],[N('p-cherry'),'Cherry and white chocolate','Dinner for 60',.52,'lo'],[O('night'),'Evening reception','120 guests',.56,'hi'],[O('pavlova'),'Raspberry pavlova','Lunch for 12',.62,'']];
const P={donuts:[O('donuts'),'Filled donuts','Box of four',22],croissant:[N('croissant'),'Butter croissants','Box of six',24],tarts:[N('tarts'),'Strawberry tarts','Box of four',30],swirls:[O('swirls'),'Cinnamon swirls','Box of six',26],mac:[O('macarons'),'Macarons','Box of twelve',32]};
cakes.forEach(c=>{if(c[9])P[c[0]]=[N(c[0]),c[1]+' cake',c[2].split('. ')[0],c[3],c[6],c[7]]});
const pair={donuts:['croissant','swirls','drip'],croissant:['swirls','tarts','mac'],tarts:['mac','garden','croissant'],swirls:['croissant','donuts','mac'],mac:['tarts','garden','drip'],forest:['mac','tarts','donuts'],drip:['donuts','mac','swirls'],petal:['mac','donuts','tarts'],garden:['mac','tarts','croissant']};
const quotes=[['rose','Our guests took photos of the cake before they took photos of us.','Wedding cake, sample review'],['drip','My son asked if we could have two birthdays this year.','Birthday cake, sample review'],['forest','There was a line for seconds. At a board meeting.','Office order, sample review']];

/* header */
const h=$('header'),bg=$('.burger'),sc=()=>h.classList.toggle('on',scrollY>innerHeight*.6&&!($('#inside').getBoundingClientRect().top<60&&$('#inside').getBoundingClientRect().bottom>60));addEventListener('scroll',sc,{passive:true});sc();
const menu=o=>{h.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};bg.onclick=()=>menu(!h.classList.contains('open'));$('#nav').onclick=()=>menu(false);addEventListener('keydown',e=>e.key==='Escape'&&menu(false));

/* turntable */
const tb=$('#table'),disc=$('.disc'),n=cakes.length,step=Math.PI*2/n;let rot=still?0:-step*1.6,goal=0,cur=-1,raf=0,G;
$('#ambs').innerHTML=cakes.map(c=>`<div class="amb" style="--a:${c[6]};--b:${c[7]};--c:${c[8]}"></div>`).join('');
tb.insertAdjacentHTML('beforeend',cakes.map((c,i)=>`<div class="ck" data-i="${i}"><img src="${N(c[0])}" alt="${c[1]} cake" draggable="false"></div>`).join(''));
const cks=$$('.ck');
const size=()=>{const W=tb.clientWidth,H=tb.clientHeight,m=W<=900,top=$('.htop').offsetTop+$('.htop').offsetHeight,bar=$('.hbar').offsetHeight,R=m?Math.min(W*.44,330):Math.min(W*.31,H*.66),ry=R*(m?.2:.19),base=H-bar-ry*.62-(m?26:34),cy=base-ry*.86;
 let hh=base-top-(m?14:20);hh=Math.min(hh,m?W*1.15:H*.62);G={W,R,ry,cy,hh,m};
 disc.style.cssText=`left:${W/2-R*1.32}px;top:${cy-ry*1.5}px;width:${R*2.64}px;height:${ry*3}px`;
 cks.forEach((e,i)=>{let ch=hh*cakes[i][4],w=ch*cakes[i][5];const mx=m?W*.74:R*1.3;if(w>mx){ch*=mx/w;w=mx}e.style.width=w+'px';e.style.height=ch+'px';e.w=w;e.h=ch});draw()};
const draw=()=>{cks.forEach((e,i)=>{const a=i*step+rot,d=(Math.cos(a)+1)/2,s=.4+.6*d**1.7;e.style.transform=`translate(${G.W/2+G.R*Math.sin(a)-e.w/2}px,${G.cy+G.ry*Math.cos(a)-e.h}px) scale(${s})`;e.style.zIndex=Math.round(d*100);e.firstChild.style.filter=d>.985?'none':`brightness(${(.5+.5*d**1.3).toFixed(2)})`})};
let last=0;const tick=t=>{const dt=last?Math.min(120,t-last):16;last=t;rot+=(goal-rot)*(1-Math.exp(-dt/210));if(Math.abs(goal-rot)<.0006){rot=goal;raf=last=0;draw();return}draw();raf=requestAnimationFrame(tick)};
const go=()=>{if(still){rot=goal;draw()}else raf=raf||requestAnimationFrame(tick)};
const label=()=>{const i=((Math.round(-goal/step)%n)+n)%n;if(i===cur)return;cur=i;const c=cakes[i];$$('#ambs div').forEach((d,j)=>d.classList.toggle('on',i===j));$('#hname').innerHTML=`<h2>${c[1]}</h2><p>${c[2]}</p>`;$('#hact').innerHTML=c[9]?`<button class="btn" data-add="${c[0]}">Add this cake to your box</button>`:`<button class="btn" data-ask="I would like to ask about the ${c[1].toLowerCase()} cake.">Ask about this cake</button>`};
const turn=k=>{goal=Math.round(goal/step)*step-k*step;label();go()};
let auto=still?0:setInterval(()=>{if(document.hidden||scrollY>innerHeight*.5)return;turn(1);if(cur===0)stop()},4200);const stop=()=>{clearInterval(auto);auto=0};
$$('[data-t]').forEach(b=>b.onclick=()=>{stop();turn(+b.dataset.t)});
let px=null,p0=0,g0=0;tb.onpointerdown=e=>{stop();px=p0=e.clientX;g0=goal};addEventListener('pointermove',e=>{if(px===null)return;px=e.clientX;goal=g0+(px-p0)/G.R*.9;go()});
const up=e=>{if(px===null)return;const moved=Math.abs(px-p0)>8;px=null;if(!moved&&e.type==='pointerup'){const k=[...cks].filter(c=>{const r=c.getBoundingClientRect();return e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom}).sort((a,b)=>b.style.zIndex-a.style.zIndex)[0];if(k){let d=(+k.dataset.i-cur+n)%n;if(d>n/2)d-=n;goal=g0;turn(d);return}}goal=Math.round(goal/step)*step;label();go()};addEventListener('pointerup',up);addEventListener('pointercancel',up);
size();label();go();addEventListener('resize',size);document.fonts?.ready.then(size);

/* look inside */
$('#layers').innerHTML=layers.map((l,i)=>`<li><button data-l="${i}">${l[0]}</button><div><p>${l[1]}</p></div></li>`).join('');
const cut=$('#inside'),big=$('#big'),lis=$$('#layers li'),pt=$('#portfolio'),track=$('#track');
$$('[data-l]').forEach(b=>b.onclick=()=>scrollTo({top:cut.offsetTop+(cut.offsetHeight-innerHeight)*(+b.dataset.l+.4)/layers.length,behavior:still?'auto':'smooth'}));

/* portfolio */
track.innerHTML=`<div class="t0"><h2>Our portfolio</h2><p>Some of the tables we have baked for. Every one of these started with a short message.</p></div>`+work.map(w=>`<figure class="${w[4]}" style="--r:${w[3]}"><img src="${w[0]}" alt="${w[1]}" loading="lazy"><figcaption><b>${w[1]}</b><span>${w[2]}</span></figcaption></figure>`).join('')+`<div class="t9"><h2>Yours could be next</h2><a class="btn red" href="#contact">Start your order</a></div>`;
let run=0;const wide=()=>innerWidth>900;
const lay=()=>{run=wide()?Math.max(0,track.scrollWidth-innerWidth):0;pt.style.height=run?`calc(100svh + ${run}px)`:'';scene()};
const scene=()=>{const r=cut.getBoundingClientRect(),f=cl(-r.top/(r.height-innerHeight),0,1),k=f*layers.length,i=Math.min(layers.length-1,Math.floor(k)),q=cl((k-i-.65)/.35,0,1),e=q*q*(3-2*q),a=layers[i][2],b=layers[Math.min(i+1,layers.length-1)][2],at=a+(b-a)*e;
 if(r.top<innerHeight&&r.bottom>0){big.style.transform=`translateY(${innerHeight*(wide()?.5:.34)-at*big.offsetHeight}px)`;lis.forEach((l,j)=>l.classList.toggle('on',i===j))}
 if(run)track.style.transform=`translateX(${-cl(-pt.getBoundingClientRect().top,0,run)}px)`};
let sq=0;addEventListener('scroll',()=>sq||(sq=requestAnimationFrame(()=>{sq=0;scene()})),{passive:true});addEventListener('resize',lay);addEventListener('load',lay);document.fonts?.ready.then(lay);lay();$('#big img').addEventListener('load',scene);
track.addEventListener('focusin',e=>{if(run&&e.target.closest('.t9'))scrollTo({top:pt.offsetTop+run})});

/* shop */
$('#mosaic').innerHTML=[['donuts','tall'],['croissant','wide'],['tarts','tall'],['swirls',''],['mac','']].map(([i,c])=>{const p=P[i];return `<article class="${c}"><img src="${p[0]}" alt="${p[1]}" loading="lazy"><div><div><h3>${p[1]}</h3><p>${p[2]}</p></div><button class="add" data-add="${i}" aria-label="Add ${p[1]}, $${p[3]}">Add, $${p[3]}</button></div></article>`}).join('');

/* reviews */
$('#qs').innerHTML=quotes.map((q,i)=>`<figure${i?'':' class="on"'}><img src="${N(q[0])}" alt="" loading="lazy"><div><blockquote>${q[1]}</blockquote><p>${q[2]}</p><button class="btn" data-n>Next review</button></div></figure>`).join('');
$$('[data-n]').forEach((b,i)=>b.onclick=()=>{const f=$$('#qs figure'),j=(i+1)%f.length;f.forEach((x,k)=>x.classList.toggle('on',k===j));f[j].querySelector('button').focus({preventScroll:true})});

/* side cart */
const bag={},cart=$('#cart'),FREE=75,pic=i=>{const p=P[i];return `<div class="pic${p[4]?' c':''}" style="--a:${p[4]||'#24100C'};--b:${p[5]||'#24100C'}"><img src="${p[0]}" alt=""></div>`};
const render=()=>{const k=Object.keys(bag),sum=k.reduce((s,i)=>s+bag[i]*P[i][3],0);$('#count').textContent=k.reduce((s,i)=>s+bag[i],0);
 $('#prog').innerHTML=(sum>=FREE?'Local delivery is on us.':`Spend $${FREE-sum} ${sum?'more ':''}for free local delivery`)+`<div><i style="width:${Math.min(100,sum/FREE*100)}%"></i></div>`;
 $('#lines').innerHTML=k.map(i=>{const p=P[i];return `<div class="ln">${pic(i)}<div><h3>${p[1]}</h3><p>${p[2]}</p><div class="q"><button data-q="${i}" data-d="-1" aria-label="One fewer ${p[1]}">&minus;</button><span>${bag[i]}</span><button data-q="${i}" data-d="1" aria-label="One more ${p[1]}">+</button></div></div><b>$${p[3]*bag[i]}</b></div>`}).join('')||'<div class="em"><h3>An empty box is a sad box.</h3><p>Start with one of these.</p></div>';
 const last=k[k.length-1],u=[...new Set([...(pair[last]||[]),'drip','mac','tarts','swirls','croissant','donuts','forest'])].filter(i=>!bag[i]).slice(0,3);
 $('#uh').textContent=last?'Room for one more?':'Our favorites';$('#ups').innerHTML=u.map(i=>`<button class="up" data-up="${i}" aria-label="Add ${P[i][1]}, $${P[i][3]}">${pic(i)}<strong>${P[i][1]}</strong><em>Add, $${P[i][3]}</em></button>`).join('');
 const f=$('#cf'),g=$('#gift')?.checked;f.hidden=!k.length;f.innerHTML=`<label><input type="checkbox" id="gift"${g?' checked':''}>It is a gift. Add a handwritten note, free.</label><button class="btn red" data-out><span>Checkout</span><span>$${sum}</span></button>`};
const open=()=>{render();cart.open||cart.showModal()};$('[data-cart]').onclick=open;render();
document.addEventListener('click',e=>{const t=e.target.closest('[data-add],[data-ask],[data-close]');if(!t)return;const d=t.dataset;stop();if(d.add){bag[d.add]=(bag[d.add]||0)+1;open()}if(d.ask){$('#m').value=d.ask;$('#contact').scrollIntoView({behavior:still?'auto':'smooth'})}if('close' in d)cart.close()});
cart.onclick=e=>{if(e.target===cart)return cart.close();const t=e.target.closest('button'),d=t?.dataset;if(!d)return;if(d.q){bag[d.q]+=+d.d;if(bag[d.q]<1)delete bag[d.q];render();$(`[data-q="${d.q}"][data-d="${d.d}"]`)?.focus()}if(d.up){bag[d.up]=1;render()}if('out' in d){cart.close();toast('Design preview. Checkout is not connected.')}};

/* forms */
let tt;const toast=t=>{const o=$('#toast');o.textContent=t;o.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>o.classList.remove('on'),3600)};
$('#form').onsubmit=e=>{e.preventDefault();const a=$('#n'),m=$('#e'),b=!a.value.trim()?[a,'Please add your name.']:!m.value||!m.checkValidity()?[m,'Please add a valid email address.']:0;$('#err').textContent=b?b[1]:'';if(b)return b[0].focus();e.target.reset();toast('Design preview. On the live site this goes to the bakery.')};
$('#news').onsubmit=e=>{e.preventDefault();e.target.reset();toast('Design preview. Sign-up is not connected.')};
}
