{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const O=n=>`../images/${n}.webp`,N=n=>`images/${n}.webp`;

/* content: CMS collections and Wix Stores products in the real build */
const work=[[N('garden'),'Garden party','Weddings','Five tiers for 140 guests','.72'],[N('strawberry'),'Chocolate fence','Birthdays','One tier for 16 guests','1.15'],[N('cherry'),'Cherry mirror','Pastry','Plated dessert for 60','.72'],[N('baby'),'All white','Weddings','Meringue tower for 90','1.4'],[O('peony'),'Pink peony','Birthdays','One tier for 20 guests','.75'],[N('table'),'The long table','Weddings','Dessert table for 110','.72'],[O('pavlova'),'Raspberry crown','Pastry','Pavlova for 12','.8'],[O('berrywed'),'December berries','Weddings','Two tiers for 70 guests','.75']];
const flavors=[[O('forest'),'Black forest','Dark sponge, sour cherries and far too much cream.','50% 32%'],[O('slice'),'Raspberry pistachio','Pistachio sponge, fresh raspberries, a little rose.','50% 45%'],[N('fudge'),'Chocolate fudge','The one everybody asks for. Soft, dark and sticky.','50% 45%'],[O('slicedark'),'Coffee opera','Six thin layers, strong espresso, glossy chocolate.','50% 58%'],[O('white'),'Vanilla cream','Real vanilla, light sponge, whipped buttercream.','50% 60%']];
const P={sat:[N('box'),'The Saturday box','Twelve pastries, chosen by the bakers',48],swirls:[O('swirls'),'Cinnamon swirls','Box of six',26],macarons:[O('macarons'),'Macarons','Twelve, six flavors',32],cookies:[O('cookies'),'Chocolate cookies','Box of eight',18],donuts:[O('donuts'),'Filled donuts','Box of four',22],taste:[O('slice'),'Tasting box','Five cake flavors',24],caramel:[O('caramel'),'Caramel cheesecake','Four slices',28]};
/* turntable cake: id, name, line, price, relative height, width/height, light colours, order online? */
const cakes=[
 ['forest','Black forest','Dark sponge, sour cherries. Serves 14, $110',110,.9,1.08,'#c4303a','#7d121c','#33050a',1],
 ['rose','White rose','Three tiers for 100 guests. From $560',560,1,.5,'#a3b59b','#5d7360','#26352b',0],
 ['drip','Chocolate drip','Milk chocolate and caramel. Serves 16, $95',95,.74,1.13,'#d99a5b','#96562a','#3a1b0b',1],
 ['ridge','The classic','Three tiers for 80 guests. From $480',480,.94,.78,'#f0b95a','#b9742a','#54290a',0],
 ['petal','Chocolate petal','Five shades of buttercream. Serves 18, $120',120,.94,.83,'#8fb3bd','#4a7480','#18323b',1],
 ['garden','Garden cake','Vanilla cream, fresh flowers. Serves 12, $95',95,.74,1.05,'#dd8f95','#a34a58','#431520',1]];
cakes.forEach(c=>{if(c[9])P[c[0]]=[N('c-'+c[0]),c[1]+' cake',c[2].split('. ')[0],c[3],c[6],c[7]]});
const with_={sat:['taste','macarons'],swirls:['cookies','donuts'],macarons:['caramel','taste'],cookies:['swirls','caramel'],donuts:['swirls','cookies'],taste:['macarons','sat'],caramel:['cookies','macarons'],forest:['macarons','taste'],drip:['donuts','cookies'],petal:['macarons','swirls'],garden:['macarons','caramel']};

/* header */
const h=$('header'),bg=$('.burger'),sc=()=>h.classList.toggle('on',scrollY>innerHeight*.7);addEventListener('scroll',sc,{passive:true});sc();
const menu=o=>{h.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};bg.onclick=()=>menu(!h.classList.contains('open'));$('#nav').onclick=()=>menu(false);addEventListener('keydown',e=>e.key==='Escape'&&menu(false));

/* turntable */
let stop=()=>{};
{
const tb=$('#table'),disc=$('.disc'),n=cakes.length,step=Math.PI*2/n;let rot=still?0:-step*1.6,goal=0,cur=-1,raf=0,G;
$('#ambs').innerHTML=cakes.map(c=>`<div class="amb" style="--a:${c[6]};--b:${c[7]};--c:${c[8]}"></div>`).join('');
tb.insertAdjacentHTML('beforeend',cakes.map((c,i)=>`<div class="ck" data-i="${i}"><img src="${N('c-'+c[0])}" alt="${c[1]} cake" draggable="false"></div>`).join(''));
const cks=$$('.ck');
const size=()=>{const W=tb.clientWidth,H=tb.clientHeight,m=W<=900,top=$('.htop').offsetTop+$('.htop').offsetHeight,bar=$('.hbar').offsetHeight,R=m?Math.min(W*.44,330):Math.min(W*.31,H*.66),ry=R*(m?.19:H<760?.14:.17),base=H-bar-ry*.62-(m?26:34),cy=base-ry*.86;
 let hh=base-top-(m?14:20);hh=Math.min(hh,m?W*1.15:H*.62);G={W,R,ry,cy,hh,m};
 disc.style.cssText=`left:${W/2-R*1.32}px;top:${cy-ry*1.5}px;width:${R*2.64}px;height:${ry*3}px`;
 cks.forEach((e,i)=>{let ch=hh*cakes[i][4],w=ch*cakes[i][5];const mx=m?W*.74:R*1.3;if(w>mx){ch*=mx/w;w=mx}e.style.width=w+'px';e.style.height=ch+'px';e.w=w;e.h=ch});draw()};
const draw=()=>{cks.forEach((e,i)=>{const a=i*step+rot,d=(Math.cos(a)+1)/2,s=.4+.6*d**1.7;e.style.transform=`translate(${G.W/2+G.R*Math.sin(a)-e.w/2}px,${G.cy+G.ry*Math.cos(a)-e.h}px) scale(${s})`;e.style.zIndex=Math.round(d*100);e.firstChild.style.filter=d>.985?'none':`brightness(${(.5+.5*d**1.3).toFixed(2)})`})};
let last=0;const tick=t=>{const dt=last?Math.min(120,t-last):16;last=t;rot+=(goal-rot)*(1-Math.exp(-dt/210));if(Math.abs(goal-rot)<.0006){rot=goal;raf=last=0;draw();return}draw();raf=requestAnimationFrame(tick)};
const go=()=>{if(still){rot=goal;draw()}else raf=raf||requestAnimationFrame(tick)};
const label=()=>{const i=((Math.round(-goal/step)%n)+n)%n;if(i===cur)return;cur=i;const c=cakes[i];$$('#ambs div').forEach((d,j)=>d.classList.toggle('on',i===j));$('#hname').innerHTML=`<h2>${c[1]}</h2><p>${c[2]}</p>`;$('#hact').innerHTML=c[9]?`<button class="btn" data-add="${c[0]}">Add this cake to your box</button>`:`<button class="btn" data-ask="I would like to ask about the ${c[1].toLowerCase()} cake.">Ask about this cake</button>`};
const turn=k=>{goal=Math.round(goal/step)*step-k*step;label();go()};
let auto=still?0:setInterval(()=>{if(document.hidden||scrollY>innerHeight*.5)return;turn(1);if(cur===0)stop()},4200);stop=()=>{clearInterval(auto);auto=0};
$$('[data-t]').forEach(b=>b.onclick=()=>{stop();turn(+b.dataset.t)});
let px=null,p0=0,g0=0;tb.onpointerdown=e=>{stop();px=p0=e.clientX;g0=goal};addEventListener('pointermove',e=>{if(px===null)return;px=e.clientX;goal=g0+(px-p0)/G.R*.9;go()});
const up=e=>{if(px===null)return;const moved=Math.abs(px-p0)>8;px=null;if(!moved&&e.type==='pointerup'){const k=[...cks].filter(c=>{const r=c.getBoundingClientRect();return e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom}).sort((a,b)=>b.style.zIndex-a.style.zIndex)[0];if(k){let d=(+k.dataset.i-cur+n)%n;if(d>n/2)d-=n;goal=g0;turn(d);return}}goal=Math.round(goal/step)*step;label();go()};addEventListener('pointerup',up);addEventListener('pointercancel',up);
size();label();go();addEventListener('resize',size);document.fonts?.ready.then(size);
}

/* portfolio reel */
const reel=$('#reel'),bar=$('#reelbar');
const draw=c=>{reel.innerHTML=work.filter(w=>c==='All'||w[2]===c).map(w=>`<figure><div class="im" style="--r:${w[4]}"><img src="${w[0]}" alt="${w[1]}, ${w[3].toLowerCase()}" loading="lazy" draggable="false"></div><figcaption><div><h3>${w[1]}</h3><p>${w[3]}</p></div><a href="#contact" data-ask="something like &quot;${w[1]}&quot;">I want this</a></figcaption></figure>`).join('');reel.scrollLeft=0;prog()};
const prog=()=>{const f=Math.min(1,reel.clientWidth/reel.scrollWidth);bar.style.width=f*100+'%';bar.style.marginLeft=reel.scrollLeft/reel.scrollWidth*100+'%'};
reel.addEventListener('scroll',prog,{passive:true});addEventListener('resize',prog);
$('#tabs').innerHTML=['All','Weddings','Birthdays','Pastry'].map((c,i)=>`<button aria-pressed="${!i}">${c}</button>`).join('');
$('#tabs').onclick=e=>{if(e.target.tagName==='BUTTON'){$$('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b===e.target));draw(e.target.textContent)}};draw('All');
$$('[data-s]').forEach(b=>b.onclick=()=>reel.scrollBy({left:b.dataset.s*innerWidth*.55,behavior:still?'auto':'smooth'}));
let dx=null,moved=0;reel.onpointerdown=e=>{if(e.pointerType==='mouse'&&!e.target.closest('a')){dx=e.clientX+reel.scrollLeft;reel.classList.add('drag')}};addEventListener('pointermove',e=>{if(dx!==null)reel.scrollLeft=dx-e.clientX});addEventListener('pointerup',()=>{dx=null;reel.classList.remove('drag')});

/* flavors */
$('#flav').innerHTML=flavors.map((f,i)=>`<div${i?'':' class="on"'}><button aria-expanded="${!i}">${f[1]}<span>${i?'':'Our favorite'}</span><i></i></button><div class="fx"><div><img src="${f[0]}" alt="${f[1]} cake" loading="lazy" style="object-position:${f[3]}"><div class="fd"><p>${f[2]}</p><button class="txt" data-ask="a ${f[1].toLowerCase()} cake">Order this flavor</button></div></div></div></div>`).join('');
const rows=$$('#flav>div');rows.forEach(r=>r.firstChild.onclick=()=>rows.forEach(x=>{const o=x===r&&!r.classList.contains('on');x.classList.toggle('on',o);x.firstChild.setAttribute('aria-expanded',o)}));

/* shop and cart */
$('#shopg').innerHTML=['sat','swirls','macarons','cookies','donuts'].map(i=>{const p=P[i];return `<article class="pr"><div class="im"><img src="${p[0]}" alt="${p[1]}" loading="lazy"></div><div class="pc"><div><h3>${p[1]}</h3><p>${p[2]}</p></div><button class="add" data-add="${i}" aria-label="Add ${p[1]}, $${p[3]}">Add, $${p[3]}</button></div></article>`}).join('');
const pic=i=>`<img src="${P[i][0]}" alt=""${P[i][4]?` class="cutp" style="background:radial-gradient(circle at 50% 40%,${P[i][4]},${P[i][5]})"`:''}>`;
const bag={},cart=$('#cart'),FREE=75;
const render=()=>{const k=Object.keys(bag),sum=k.reduce((s,i)=>s+bag[i]*P[i][3],0);$('#count').textContent=k.reduce((s,i)=>s+bag[i],0);
 $('#prog').innerHTML=(sum>=FREE?'Local delivery is on us.':`Spend $${FREE-sum} ${sum?'more ':''}for free local delivery`)+`<div><i style="width:${Math.min(100,sum/FREE*100)}%"></i></div>`;
 $('#lines').innerHTML=k.map(i=>{const p=P[i];return `<div class="ln">${pic(i)}<div><h3>${p[1]}</h3><p>${p[2]}</p><div class="q"><button data-q="${i}" data-n="-1" aria-label="One fewer ${p[1]}">&minus;</button><span>${bag[i]}</span><button data-q="${i}" data-n="1" aria-label="One more ${p[1]}">+</button></div></div><b>$${p[3]*bag[i]}</b></div>`}).join('')||'<div class="em"><h3>It is empty in here.</h3><p>The bakers suggest one of these to start.</p></div>';
 const last=k[k.length-1],u=[...new Set([...(with_[last]||[]),'sat','swirls','macarons','cookies','taste'])].filter(i=>!bag[i]).slice(0,2);
 $('#ups').innerHTML=`<h3>${last?'Goes well with '+P[last][1].toLowerCase().replace('saturday','Saturday'):'Start with these'}</h3>`+u.map(i=>`<div class="up">${pic(i)}<div><span><strong>${P[i][1]}</strong><small>${P[i][2]}</small></span><button data-up="${i}" aria-label="Add ${P[i][1]}, $${P[i][3]}">Add, $${P[i][3]}</button></div></div>`).join('');
 const f=$('#cf'),g=$('#gift')?.checked;f.hidden=!k.length;f.innerHTML=`<label><input type="checkbox" id="gift"${g?' checked':''}>It is a gift. Add a handwritten note, free.</label><div><span>Total</span><span>$${sum}</span></div><button class="btn" data-out>Checkout</button>`};
const open=()=>{render();cart.open||cart.showModal()};$('[data-cart]').onclick=open;render();
document.addEventListener('click',e=>{const t=e.target.closest('[data-add],[data-ask],[data-close]');if(!t)return;const d=t.dataset;stop();if(d.add){bag[d.add]=(bag[d.add]||0)+1;open()}if(d.ask){$('#m').value=/^I /.test(d.ask)?d.ask:`I would like ${d.ask}.`;if(t.tagName==='BUTTON')$('#contact').scrollIntoView({behavior:still?'auto':'smooth'})}if('close' in d)cart.close()});
cart.onclick=e=>{const d=e.target.dataset;if(e.target===cart)cart.close();if(d.q){bag[d.q]+=+d.n;if(bag[d.q]<1)delete bag[d.q];render();$(`[data-q="${d.q}"][data-n="${d.n}"]`)?.focus()}if(d.up){bag[d.up]=1;render()}if('out' in d){cart.close();toast('Design preview. Checkout is not connected.')}};

/* forms */
let tt;const toast=t=>{const o=$('#toast');o.textContent=t;o.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>o.classList.remove('on'),3600)};
$('#form').onsubmit=e=>{e.preventDefault();const n=$('#n'),m=$('#e'),b=!n.value.trim()?[n,'Please add your name.']:!m.value||!m.checkValidity()?[m,'Please add a valid email address.']:0;$('#err').textContent=b?b[1]:'';if(b)return b[0].focus();e.target.reset();toast('Design preview. On the live site this goes to the bakery.')};
$('#news').onsubmit=e=>{e.preventDefault();e.target.reset();toast('Design preview. Sign-up is not connected.')};

if(!still){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pre');io.unobserve(e.target)}}),{threshold:.05});$$('.rv').forEach(x=>{if(x.getBoundingClientRect().top>innerHeight){x.classList.add('pre');io.observe(x)}})}
}
