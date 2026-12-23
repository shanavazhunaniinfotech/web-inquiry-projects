{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],I=n=>`images/${n}.webp`;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,money=n=>'$'+n;

/* ---- content (would live in the Wix CMS and Wix Stores) ---- */
const slides=[['hero-tarts-m','Strawberry tartlets'],['hero-croissant-m','Butter croissants'],['hero-bundt-m','Chocolate bundt']];
const services=[['night','Wedding cakes','Tiered cakes and dessert tables, designed around your day and set up by us.','from $480','Wedding'],['white','Celebration cakes','Birthdays, christenings and any other excuse for candles.','from $95','Birthday'],['slice','Patisserie','Layered slices, tarts and plated desserts for dinners and events.','from $6 each','Corporate event'],['viennois','Bread and pastry','Slow-risen loaves and all-butter croissants, baked before sunrise.','from $4 each','Something else']];
const work=[['trio','Three for the garden','Weddings','w7','Three single-tier cakes instead of one tall one, each with different flowers from the same garden.','Vanilla, almond, lemon','90 guests'],['berrywed','Winter berries','Weddings','w5','Soft ridged buttercream and a spill of sugared berries, made for a candlelit December dinner.','Vanilla bean, berry compote','70 guests'],['peony','Peony and meringue','Celebrations','w4','A blush buttercream cake with meringue kisses and one very large peony.','Raspberry, white chocolate','20 guests'],['pavlova','Raspberry pavlova','Patisserie','w4','Crisp outside, marshmallow inside, finished with pistachio and a drift of sugar.','Raspberry, rose, pistachio','12 guests'],['slicedark','Opera, after hours','Patisserie','w4','Six thin layers of coffee sponge, buttercream and dark chocolate glaze.','Coffee, dark chocolate','Individual slices'],['forest','Black forest, undone','Celebrations','w5','All the good parts of a black forest cake with none of the neatness.','Dark chocolate, cherry, cream','24 guests'],['candel','A table by candlelight','Weddings','w7','A full dessert table for an evening reception, with eleven different bakes.','Tarts, truffles, petits fours','180 guests']];
const products=[['swirls','Cinnamon swirls','Box of six',26],['macarons','Macarons','Twelve, six flavors',32],['hands','Summer fruit tart','Serves six',38],['cookies','Dark chocolate cookies','Box of eight',18],['caramel','Caramel cheesecake','Box of four slices',28],['donuts','Filled donuts','Box of four',22]];
const words=[['The room went quiet when it came out, and then nobody left a crumb.','Wedding cake'],['It looked too good to cut. We managed.','Fortieth birthday'],['Every single client asked who made the pastries.','Office breakfast']];
const by=id=>products.find(p=>p[0]===id);

/* header */
const h=$('header'),bg=$('.burger');const sc=()=>h.classList.toggle('on',scrollY>60);addEventListener('scroll',sc,{passive:true});sc();
const menu=o=>{h.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};bg.onclick=()=>menu(!h.classList.contains('open'));$('#nav').onclick=()=>menu(false);addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

/* hero slideshow */
$('#hnav').innerHTML=slides.map((s,i)=>`<button aria-pressed="${!i}" aria-label="Show ${s[1]}"><i></i>${s[1]}</button>`).join('');
const pics=$$('#slides picture'),hb=$$('#hnav button');let cur=0;
const go=i=>{cur=i;pics.forEach((p,j)=>{p.classList.toggle('on',i===j);if(i===j)p.querySelector('img').loading='eager'});hb.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))};
hb.forEach((b,i)=>{b.onclick=()=>go(i);b.querySelector('i').addEventListener('animationend',()=>go((cur+1)%3))});
const hero=$('.hero');hero.onpointerenter=e=>{if(e.pointerType==='mouse'&&e.target.closest('.hnav'))hero.classList.add('paused')};$('#hnav').onpointerenter=()=>hero.classList.add('paused');$('#hnav').onpointerleave=()=>hero.classList.remove('paused');

/* a morning in the kitchen: hover, tap or focus a time to change the photo */
const am=$$('#morning li'),shots=$$('#stage img');
const hour=i=>am.forEach((l,j)=>{l.classList.toggle('on',i===j);l.firstElementChild.setAttribute('aria-pressed',i===j);shots[j].classList.toggle('on',i===j)});
am.forEach((l,i)=>{const b=l.firstElementChild;b.onclick=()=>hour(i);b.onfocus=()=>hour(i);l.onpointerenter=e=>{if(e.pointerType==='mouse')hour(i)}});

/* services */
$('#svcs').innerHTML=services.map(s=>`<a class="svc" href="#contact" data-occ="${s[4]}"><img src="${I(s[0])}" alt="" loading="lazy"><div><h3>${s[1]}</h3><div class="d"><div><p>${s[2]}</p><strong>${s[3]}</strong></div></div></div></a>`).join('');
document.addEventListener('click',e=>{const a=e.target.closest('[data-occ]');if(a)$('#o').value=a.dataset.occ;const c=e.target.closest('[data-close]');if(c)c.closest('dialog').close()});

/* portfolio */
let list=work;$('#tabs').innerHTML=['All','Weddings','Celebrations','Patisserie'].map((c,i)=>`<button aria-pressed="${!i}">${c}</button>`).join('');
const draw=()=>{$('#work').innerHTML=list.map(w=>`<button class="pj ${w[3]}" data-w="${w[0]}"><div class="im"><img src="${I(w[0])}" alt="" loading="lazy"></div><div class="cap"><h3>${w[1]}</h3><span>${w[2]}</span></div></button>`).join('')};draw();
$('#tabs').onclick=e=>{if(e.target.tagName!=='BUTTON')return;$$('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b===e.target));const c=e.target.textContent;list=c==='All'?work:work.filter(w=>w[2]===c);$('#work').classList.toggle('f',c!=='All');draw()};
const view=$('#view');let vi=0;
const show=()=>{const w=list[vi];$('#vin').innerHTML=`<img src="${I(w[0])}" alt="${w[1]}"><div class="vt"><div class="vb"><button class="more" data-v="-1">Previous</button><button class="more" data-v="1">Next</button><button class="more" data-close>Close</button></div><h2>${w[1]}</h2><p>${w[4]}</p><dl><dt>Type</dt><dd>${w[2]}</dd><dt>Flavors</dt><dd>${w[5]}</dd><dt>Made for</dt><dd>${w[6]}</dd></dl><button class="btn red" data-like>Request something similar</button></div>`};
$('#work').onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;vi=list.findIndex(w=>w[0]===b.dataset.w);show();view.showModal()};
view.onclick=e=>{const d=e.target.dataset;if(e.target===view)view.close();if(d.v){vi=(vi+ +d.v+list.length)%list.length;show();$(`#vin [data-v="${d.v}"]`).focus()}if('like'in d){view.close();$('#m').value=`Something similar to "${list[vi][1]}".`;$('#contact').scrollIntoView();$('#n').focus({preventScroll:true})}};

/* shop */
$('#rail').innerHTML=products.map(p=>`<article class="pr"><div class="im"><img src="${I(p[0])}" alt="${p[1]}" loading="lazy"><button class="add" data-add="${p[0]}" aria-label="Add ${p[1]} to order">Add to order</button></div><div class="cap"><div><h3>${p[1]}</h3><p>${p[2]}</p></div><span>${money(p[3])}</span></div></article>`).join('');
const rail=$('#rail');$$('[data-s]').forEach(b=>b.onclick=()=>rail.scrollBy({left:b.dataset.s*(rail.firstChild.offsetWidth+24)*2,behavior:still?'auto':'smooth'}));
rail.onclick=e=>{const id=e.target.dataset.add;if(id){bag[id]=(bag[id]||0)+1;openCart()}};

/* cart: maps to the Wix Stores side cart plus an upsell app */
const cart=$('#cart'),FREE=75,bag={};
const pairs={swirls:['cookies','donuts'],macarons:['hands','caramel'],hands:['macarons','caramel'],cookies:['swirls','caramel'],caramel:['macarons','cookies'],donuts:['swirls','cookies']};
const render=()=>{const ids=Object.keys(bag),sum=ids.reduce((s,i)=>s+bag[i]*by(i)[3],0);$('#count').textContent=ids.reduce((s,i)=>s+bag[i],0);
 $('#prog').innerHTML=`${sum>=FREE?'Your local delivery is free.':sum?`${money(FREE-sum)} away from free local delivery`:`Free local delivery over ${money(FREE)}`}<div class="bar"><i style="width:${Math.min(100,sum/FREE*100)}%"></i></div>`;
 $('#lines').innerHTML=ids.map(i=>{const p=by(i);return `<div class="ln"><img src="${I(i)}" alt=""><div><h3>${p[1]}</h3><p>${p[2]}</p><div class="q"><button data-q="${i}" data-n="-1" aria-label="One fewer">&minus;</button><span>${bag[i]}</span><button data-q="${i}" data-n="1" aria-label="One more">+</button><button class="rm" data-rm="${i}">Remove</button></div></div><b>${money(p[3]*bag[i])}</b></div>`}).join('')||`<div class="empty"><h3>Nothing here yet</h3><p>These two are a good place to start.</p></div>`;
 const last=ids[ids.length-1],ups=[...new Set([...(pairs[last]||[]),...products.map(p=>p[0])])].filter(i=>!bag[i]).slice(0,2);
 $('#ups').hidden=!ups.length;$('#ups').innerHTML=`<h3>${last?'Lovely with '+by(last)[1].toLowerCase():'Weekend favorites'}</h3><div class="ug">${ups.map(i=>{const p=by(i);return `<div class="up"><div class="im"><img src="${I(i)}" alt=""></div><strong>${p[1]}</strong><small>${p[2]}</small><button data-up="${i}" aria-label="Add ${p[1]}, ${money(p[3])}">Add, ${money(p[3])}</button></div>`}).join('')}</div>`;
 $('#giftw').hidden=!ids.length;$('#cf').hidden=!ids.length;$('#cf').innerHTML=`<div><span>Subtotal</span><span>${money(sum)}</span></div><button class="btn red" data-out>Checkout</button>`};
const openCart=()=>{render();if(!cart.open)cart.showModal()};$('[data-cart]').onclick=openCart;
cart.onclick=e=>{const d=e.target.dataset;if(e.target===cart)cart.close();if(d.q){bag[d.q]+=+d.n;if(bag[d.q]<1)delete bag[d.q];render();$(`#cart [data-q="${d.q}"][data-n="${d.n}"]`)?.focus()}if(d.rm){delete bag[d.rm];render()}if(d.up){bag[d.up]=1;render();$('.cb').scrollTo({top:0,behavior:still?'auto':'smooth'})}if('out'in d){cart.close();toast('Design preview. Checkout is not connected.')}};
render();

/* reviews over film */
let r=0;const say=()=>{const q=$('#quote');q.textContent=words[r][0];$('#who').textContent=`${words[r][1]}. Sample review.`;q.classList.remove('fadein');void q.offsetWidth;q.classList.add('fadein')};say();$$('[data-r]').forEach(b=>b.onclick=()=>{r=(r+ +b.dataset.r+3)%3;say()});
/* every film plays only while it is on screen */
if(!still){const fo=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:o})=>o?v.play().catch(()=>{}):v.pause()),{threshold:.1});$$('main video').forEach(v=>fo.observe(v))}

/* forms */
let tt;const toast=t=>{const o=$('#toast');o.textContent=t;o.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>o.classList.remove('on'),3600)};
$('#form').onsubmit=e=>{e.preventDefault();const n=$('#n'),m=$('#e'),b=!n.value.trim()?[n,'Please add your name.']:!m.value||!m.checkValidity()?[m,'Please add a valid email address.']:0;$('#err').textContent=b?b[1]:'';if(b)return b[0].focus();e.target.reset();toast('Design preview. In the live site this request is sent to you.')};
$('#news').onsubmit=e=>{e.preventDefault();e.target.reset();toast('Design preview. Sign-up is not connected.')};

/* reveals */
if(!still){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pre');io.unobserve(e.target)}}),{threshold:.08});
 $$('.rv,.stage,.aimg').forEach(x=>{if(x.getBoundingClientRect().top>innerHeight){x.classList.add('pre');io.observe(x)}})}
}
