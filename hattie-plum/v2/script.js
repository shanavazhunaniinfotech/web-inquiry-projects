{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const O=n=>`../images/${n}.webp`,N=n=>`images/${n}.webp`;

/* content: CMS collections and Wix Stores products in the real build */
const work=[[N('garden'),'Garden party','Weddings','Five tiers for 140 guests','.72'],[N('strawberry'),'Chocolate fence','Birthdays','One tier for 16 guests','1.15'],[N('cherry'),'Cherry mirror','Pastry','Plated dessert for 60','.72'],[N('baby'),'All white','Weddings','Meringue tower for 90','1.4'],[O('peony'),'Pink peony','Birthdays','One tier for 20 guests','.75'],[N('table'),'The long table','Weddings','Dessert table for 110','.72'],[O('pavlova'),'Raspberry crown','Pastry','Pavlova for 12','.8'],[O('berrywed'),'December berries','Weddings','Two tiers for 70 guests','.75']];
const flavors=[[O('forest'),'Black forest','Dark sponge, sour cherries and far too much cream.','50% 32%'],[O('slice'),'Raspberry pistachio','Pistachio sponge, fresh raspberries, a little rose.','50% 45%'],[N('fudge'),'Chocolate fudge','The one everybody asks for. Soft, dark and sticky.','50% 45%'],[O('slicedark'),'Coffee opera','Six thin layers, strong espresso, glossy chocolate.','50% 58%'],[O('white'),'Vanilla cream','Real vanilla, light sponge, whipped buttercream.','50% 60%']];
const P={sat:[N('box'),'The Saturday box','Twelve pastries, chosen by the bakers',48],swirls:[O('swirls'),'Cinnamon swirls','Box of six',26],macarons:[O('macarons'),'Macarons','Twelve, six flavors',32],cookies:[O('cookies'),'Chocolate cookies','Box of eight',18],donuts:[O('donuts'),'Filled donuts','Box of four',22],taste:[O('slice'),'Tasting box','Five cake flavors',24],caramel:[O('caramel'),'Caramel cheesecake','Four slices',28]};
const with_={sat:['taste','macarons'],swirls:['cookies','donuts'],macarons:['caramel','taste'],cookies:['swirls','caramel'],donuts:['swirls','cookies'],taste:['macarons','sat'],caramel:['cookies','macarons']};

/* header */
const h=$('header'),bg=$('.burger'),sc=()=>h.classList.toggle('on',scrollY>innerHeight*.75);addEventListener('scroll',sc,{passive:true});sc();
const menu=o=>{h.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};bg.onclick=()=>menu(!h.classList.contains('open'));$('#nav').onclick=()=>menu(false);addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
if(!still&&scrollY<50)$('.hero').classList.add('go');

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
$('#flav').innerHTML=flavors.map((f,i)=>`<div${i?'':' class="on"'}><button aria-expanded="${!i}">${f[1]}<span>${i?'Look inside':'Our favorite'}</span></button><div class="fx"><div><img src="${f[0]}" alt="${f[1]} cake" loading="lazy" style="object-position:${f[3]}"><p>${f[2]}</p></div></div></div>`).join('');
const rows=$$('#flav>div');rows.forEach(r=>r.firstChild.onclick=()=>rows.forEach(x=>{const o=x===r&&!r.classList.contains('on');x.classList.toggle('on',o);x.firstChild.setAttribute('aria-expanded',o)}));

/* shop and cart */
$('#shopg').innerHTML=['sat','swirls','macarons','cookies','donuts'].map(i=>{const p=P[i];return `<article class="pr"><div class="im"><img src="${p[0]}" alt="${p[1]}" loading="lazy"></div><div class="pc"><div><h3>${p[1]}</h3><p>${p[2]}</p></div><button class="add" data-add="${i}" aria-label="Add ${p[1]}, $${p[3]}">Add, $${p[3]}</button></div></article>`}).join('');
const bag={},cart=$('#cart'),FREE=75;
const render=()=>{const k=Object.keys(bag),sum=k.reduce((s,i)=>s+bag[i]*P[i][3],0);$('#count').textContent=k.reduce((s,i)=>s+bag[i],0);
 $('#prog').innerHTML=(sum>=FREE?'Local delivery is on us.':`Spend $${FREE-sum} ${sum?'more ':''}for free local delivery`)+`<div><i style="width:${Math.min(100,sum/FREE*100)}%"></i></div>`;
 $('#lines').innerHTML=k.map(i=>{const p=P[i];return `<div class="ln"><img src="${p[0]}" alt=""><div><h3>${p[1]}</h3><p>${p[2]}</p><div class="q"><button data-q="${i}" data-n="-1" aria-label="One fewer ${p[1]}">&minus;</button><span>${bag[i]}</span><button data-q="${i}" data-n="1" aria-label="One more ${p[1]}">+</button></div></div><b>$${p[3]*bag[i]}</b></div>`}).join('')||'<div class="em"><h3>It is empty in here.</h3><p>The bakers suggest one of these to start.</p></div>';
 const last=k[k.length-1],u=[...new Set([...(with_[last]||[]),'sat','swirls','macarons','cookies','taste'])].filter(i=>!bag[i]).slice(0,2);
 $('#ups').innerHTML=`<h3>${last?'Goes well with '+P[last][1].toLowerCase().replace('saturday','Saturday'):'Start with these'}</h3>`+u.map(i=>`<div class="up"><img src="${P[i][0]}" alt=""><div><span><strong>${P[i][1]}</strong><small>${P[i][2]}</small></span><button data-up="${i}" aria-label="Add ${P[i][1]}, $${P[i][3]}">Add, $${P[i][3]}</button></div></div>`).join('');
 const f=$('#cf'),g=$('#gift')?.checked;f.hidden=!k.length;f.innerHTML=`<label><input type="checkbox" id="gift"${g?' checked':''}>It is a gift. Add a handwritten note, free.</label><div><span>Total</span><span>$${sum}</span></div><button class="btn" data-out>Checkout</button>`};
const open=()=>{render();cart.open||cart.showModal()};$('[data-cart]').onclick=open;render();
document.addEventListener('click',e=>{const t=e.target.closest('[data-add],[data-ask],[data-close]');if(!t)return;const d=t.dataset;if(d.add){bag[d.add]=(bag[d.add]||0)+1;open()}if(d.ask)$('#m').value=`I would like ${d.ask}.`;if('close' in d)cart.close()});
cart.onclick=e=>{const d=e.target.dataset;if(e.target===cart)cart.close();if(d.q){bag[d.q]+=+d.n;if(bag[d.q]<1)delete bag[d.q];render();$(`[data-q="${d.q}"][data-n="${d.n}"]`)?.focus()}if(d.up){bag[d.up]=1;render()}if('out' in d){cart.close();toast('Design preview. Checkout is not connected.')}};

/* forms */
let tt;const toast=t=>{const o=$('#toast');o.textContent=t;o.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>o.classList.remove('on'),3600)};
$('#form').onsubmit=e=>{e.preventDefault();const n=$('#n'),m=$('#e'),b=!n.value.trim()?[n,'Please add your name.']:!m.value||!m.checkValidity()?[m,'Please add a valid email address.']:0;$('#err').textContent=b?b[1]:'';if(b)return b[0].focus();e.target.reset();toast('Design preview. On the live site this goes to the bakery.')};
$('#news').onsubmit=e=>{e.preventDefault();e.target.reset();toast('Design preview. Sign-up is not connected.')};

if(!still){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pre');io.unobserve(e.target)}}),{threshold:.05});$$('.rv').forEach(x=>{if(x.getBoundingClientRect().top>innerHeight){x.classList.add('pre');io.observe(x)}})}
}
