{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const N=n=>`images/${n}.webp`,O=n=>`../images/${n}.webp`;

/* content: CMS collections and Wix Stores products in the real build */
const cakes=[
 ['ridge','The Classic','Three tiers of vanilla sponge under soft, hand-combed buttercream. Simple, and beautiful in any room.','80 to 120','$480','4 months','62% 60%'],
 ['blossom','The Blossom','Two tiers with a band of fresh lilies, matched to your bouquet. Lemon sponge and elderflower cream.','40 to 60','$280','6 weeks','50% 40%'],
 ['peony','The Peony','A blush buttercream cake with meringue kisses, berries and one very large flower.','16 to 20','$120','1 week','50% 90%'],
 ['butter','The Butter Cream','Our simplest cake and our most ordered. Smooth, light and finished with a single ribbon of cream.','12 to 16','$95','1 week','40% 70%']];
const work=[[['garden','Garden wedding','Five tiers for 140 guests',.72],['laid','Afternoon table','Small bites for a wedding of 90',1.15,'50% 60%'],['rose','White roses','Three tiers for 100 guests',.82,'50% 20%']],
 [['cherry','Cherry and white chocolate','Plated dessert for a dinner of 60',1.02],['ruby','Raspberry and pistachio','Plated dessert for a dinner of 24',.78],['pavlova','Raspberry pavlova','A 30th birthday',.78],['counter','Morning pastry','A breakfast for 40',.82]]];
const P={mac:[N('macarons'),'Macarons','Twelve, in six flavors',32],ecl:[N('eclairs'),'Vanilla eclairs','Box of six',28],tart:[N('hands'),'Fresh fruit tart','Serves six',38],cro:[N('croissants'),'Butter croissants','Box of six',24],taste:[N('butter'),'Tasting box','Five cake flavors',24],loaf:[N('loaf'),'Country loaf','Baked this morning',9]};
const pair={mac:['ecl','taste'],ecl:['mac','cro'],tart:['cro','mac'],cro:['loaf','tart'],taste:['mac','ecl'],loaf:['cro','tart']};
const quotes=[['It was the first thing everyone asked about, and the only thing with nothing left.','Wedding cake, sample review','rose'],['They made my daughter exactly the cake she drew. Even the wobbly flowers.','Birthday cake, sample review','peony'],['Two hundred eclairs, right on time, and not one came back to the kitchen.','Launch party, sample review','eclairs']];

/* header */
const h=$('header'),bg=$('.burger'),sc=()=>h.classList.toggle('on',scrollY>80);addEventListener('scroll',sc,{passive:true});sc();
const menu=o=>{h.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};bg.onclick=()=>menu(!h.classList.contains('open'));$('#nav').onclick=()=>menu(false);addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
if(!still&&scrollY<50)$('.hero').classList.add('go');

/* price planner */
const price=()=>{const g=+$('#pg').value,o=$('#po').value;const v=o==='wed'?Math.max(280,g*6):o==='cel'?Math.max(95,Math.round(g*5.5/5)*5):g*14;$('#pp').textContent='$'+v.toLocaleString('en-US');return v};
$('#plan').onchange=price;price();
const ask=t=>{$('#m').value=t;$('#contact').scrollIntoView({behavior:still?'auto':'smooth'})};
$('#plan').onsubmit=e=>{e.preventDefault();$('#o').value=$('#po').value;$('#d').value=$('#pd').value;ask(`I am planning ${$('#po').selectedOptions[0].text.toLowerCase()} for ${$('#pg').value} guests.`)};

/* cake collection */
$('#cstage').innerHTML=cakes.map((c,i)=>`<img src="${N(c[0])}" alt="${c[1]}" loading="lazy" style="object-position:${c[6]}">`).join('');
$('#cthumbs').innerHTML=cakes.map((c,i)=>`<button data-c="${i}"><div class="im"><img src="${N(c[0])}" alt="" loading="lazy" style="object-position:${c[6]}"></div>${c[1]}</button>`).join('');
const pick=(i,go)=>{const c=cakes[i];$$('#cstage img').forEach((x,j)=>x.classList.toggle('on',i===j));$$('#cthumbs button').forEach((x,j)=>x.setAttribute('aria-pressed',i===j));const f=$('#cinfo');f.innerHTML=`<h3>${c[1]}</h3><p>${c[2]}</p><dl><dt>Serves</dt><dd>${c[3]}</dd><dt>From</dt><dd>${c[4]}</dd><dt>Order ahead</dt><dd>${c[5]}</dd></dl><button class="btn" data-ask="I would like to order ${c[1]}.">Ask about this cake</button>`;f.classList.remove('sw');if(go){void f.offsetWidth;f.classList.add('sw')}};
$$('#cthumbs button').forEach((b,i)=>b.onclick=()=>pick(i,1));pick(0);

/* portfolio and viewer */
const src=n=>n==='pavlova'?O(n):N(n),all=work.flat(),view=$('#view');let at=0;
$('#just').innerHTML=work.map(r=>`<div>${r.map(w=>`<button data-w="${all.indexOf(w)}"${['laid','cherry'].includes(w[0])?' class="w"':''} style="--r:${w[3]};--p:${w[4]||'50% 50%'}"><img src="${src(w[0])}" alt="${w[1]}" loading="lazy"><span><strong>${w[1]}</strong>${w[2]}</span></button>`).join('')}</div>`).join('');
const show=i=>{at=(i+all.length)%all.length;const w=all[at];$('#vi').src=src(w[0]);$('#vi').alt=w[1];$('#vt').textContent=w[1];$('#vd').textContent=w[2]};
$$('[data-w]').forEach(b=>b.onclick=()=>{show(+b.dataset.w);view.showModal()});$$('[data-v]').forEach(b=>b.onclick=()=>show(at+ +b.dataset.v));
view.addEventListener('click',e=>e.target===view&&view.close());view.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)});

/* reviews */
$('#qs').innerHTML=quotes.map(q=>`<figure><blockquote>${q[0]}</blockquote><figcaption>${q[1]}</figcaption></figure>`).join('');$('#qn').innerHTML=quotes.map((q,i)=>`<button aria-label="Review ${i+1}"><img src="${N(q[2])}" alt="" loading="lazy"></button>`).join('');
const say=i=>{$$('#qs figure').forEach((f,j)=>f.classList.toggle('on',i===j));$$('#qn button').forEach((f,j)=>f.setAttribute('aria-pressed',i===j))};$$('#qn button').forEach((b,i)=>b.onclick=()=>say(i));say(0);

/* shop and cart */
$('#prods').innerHTML=['mac','ecl','tart','cro'].map(i=>{const p=P[i];return `<article><div class="im"><img src="${p[0]}" alt="${p[1]}" loading="lazy"></div><h3>${p[1]}</h3><p>${p[2]}</p><button class="btn line" data-add="${i}" aria-label="Add ${p[1]}, $${p[3]}"><span>Add to order</span><span>$${p[3]}</span></button></article>`}).join('');
const bag={},cart=$('#cart'),FREE=75;
const render=()=>{const k=Object.keys(bag),sum=k.reduce((s,i)=>s+bag[i]*P[i][3],0);$('#count').textContent=k.reduce((s,i)=>s+bag[i],0);
 $('#prog').innerHTML=(sum>=FREE?'Local delivery is free on this order.':`Spend $${FREE-sum} ${sum?'more ':''}for free local delivery`)+`<div><i style="width:${Math.min(100,sum/FREE*100)}%"></i></div>`;
 $('#lines').innerHTML=k.map(i=>{const p=P[i];return `<div class="ln"><img src="${p[0]}" alt=""><div><h3>${p[1]}</h3><p>${p[2]}</p><div class="q"><button data-q="${i}" data-n="-1" aria-label="One fewer ${p[1]}">&minus;</button><span>${bag[i]}</span><button data-q="${i}" data-n="1" aria-label="One more ${p[1]}">+</button></div></div><b>$${p[3]*bag[i]}</b></div>`}).join('')||'<div class="em"><h3>Nothing here yet</h3><p>Start with one of our favorites.</p></div>';
 const last=k[k.length-1],u=[...new Set([...(pair[last]||[]),'mac','taste','ecl','cro','tart','loaf'])].filter(i=>!bag[i]).slice(0,2);
 $('#ups').innerHTML=u.length?`<h3>${last?'Lovely with your '+P[last][1].toLowerCase():'Our favorites'}</h3>`+u.map(i=>`<div class="up"><img src="${P[i][0]}" alt=""><div><span><strong>${P[i][1]}</strong><small>${P[i][2]}</small></span><button data-up="${i}" aria-label="Add ${P[i][1]}, $${P[i][3]}">Add $${P[i][3]}</button></div></div>`).join(''):'<h3>You have one of everything. Good choice.</h3>';
 const f=$('#cf'),g=$('#gift')?.checked;f.hidden=!k.length;f.innerHTML=`<label><input type="checkbox" id="gift"${g?' checked':''}>This is a gift. Add a handwritten card, free.</label><div><span>Total</span><span>$${sum}</span></div><button class="btn" data-out>Checkout</button>`};
const open=()=>{render();cart.open||cart.showModal()};$('[data-cart]').onclick=open;render();
document.addEventListener('click',e=>{const t=e.target.closest('[data-add],[data-ask],[data-close]');if(!t)return;const d=t.dataset;if(d.add){bag[d.add]=(bag[d.add]||0)+1;open()}if(d.ask)ask(d.ask);if('close' in d)t.closest('dialog').close()});
cart.onclick=e=>{const d=e.target.dataset;if(e.target===cart)cart.close();if(d.q){bag[d.q]+=+d.n;if(bag[d.q]<1)delete bag[d.q];render();$(`[data-q="${d.q}"][data-n="${d.n}"]`)?.focus()}if(d.up){bag[d.up]=1;render()}if('out' in d){cart.close();toast('Design preview. Checkout is not connected.')}};

/* forms */
let tt;const toast=t=>{const o=$('#toast');o.textContent=t;o.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>o.classList.remove('on'),3600)};
$('#form').onsubmit=e=>{e.preventDefault();const n=$('#n'),m=$('#e'),b=!n.value.trim()?[n,'Please add your name.']:!m.value||!m.checkValidity()?[m,'Please add a valid email address.']:0;$('#err').textContent=b?b[1]:'';if(b)return b[0].focus();e.target.reset();toast('Design preview. On the live site this goes to the bakery.')};
$('#news').onsubmit=e=>{e.preventDefault();e.target.reset();toast('Design preview. Sign-up is not connected.')};

/* motion */
const vid=$('video');new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&!still?vid.play().catch(()=>{}):vid.pause())).observe(vid);
if(!still){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pre');io.unobserve(e.target)}}),{threshold:.05});$$('.rv').forEach(x=>{if(x.getBoundingClientRect().top>innerHeight){x.classList.add('pre');io.observe(x)}});
 const ps=$$('[data-par]');let q=0;const mv=()=>{q=0;ps.forEach(p=>{const r=p.parentElement.getBoundingClientRect();p.style.translate=innerWidth>900?`0 ${((r.top+r.height/2-innerHeight/2)*p.dataset.par).toFixed(1)}px`:''})};addEventListener('scroll',()=>q||(q=requestAnimationFrame(mv)),{passive:true})}
}
