/* Custom Crumbs homepage. Cakes = CMS + Pro Gallery, cakes and cupcakes = Wix Stores, form = Wix Forms in the real build. */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],N=n=>`images/${n}.webp`,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* content */
const work=[['g-sweet','Sweet sixteen','Birthday','Pink buttercream, pearls, roses and gold lettering',.75,'Birthday'],['g-olive','Olive bows','Bows','Two tiers with satin ribbon',.834,'Wedding'],['g-winter','Cranberry wreath','Holiday','Rosemary and sugared cranberries',.72,'Holiday'],['g-cups','Wedding cupcakes','Wedding','Vanilla and sage green swirls',1.175,'Wedding'],
['g-boots','Boots and blue bows','Bows Birthday','Two tiers with ruffles and western details',.75,'Other'],['g-nut','The nutcracker','Holiday Bows','Red bows, piped garland and a winter scene',1,'Holiday'],['g-force','Air Force jet','Birthday','Navy ruffles, stars and a jet on top',.75,'Other'],['g-rams','Game day','Birthday','Football field topper with a name',.914,'Birthday'],['g-box','White roses','Wedding','Two tiers, boxed for the big day',.72,'Wedding']];
const heroes=[['h-sweet','Pink sweet sixteen cake with pearls, roses and gold lettering'],['h-olive','Two-tier white cake with olive satin bows'],['h-blue','White cake with blue bows and cowboy boots'],['h-nut','Holiday cake with a nutcracker and red bows']];
const sizes=[['Small','6 and 4 inch tiers',20,165],['Medium','8 and 6 inch tiers',35,240],['Large','10 and 8 inch tiers',60,360]];
const colors=[['olive','Olive','#4c4f2a','#d9e1c4'],['blue','Sky blue','#a9cde6','#c9dff0'],['red','Holiday red','#b3202c','#f3c0bc'],['blush','Blush','#efb4c0','#fbdbe2'],['plum','Plum','#74305a','#dcc0d6'],['black','Black','#2d2a30','#d3d0d4']];
const flavors=['Vanilla','Chocolate','Strawberry','Red velvet','Lemon'];
const P={cup:['Cupcakes','Box of 12, in your colors',42,'x-cups'],topper:['Gold name topper','Any name or number',14,'x-topper'],theme:['Themed toppers','Teams, hobbies, holidays',16,'i-nut'],berry:['Sugared berry wreath','Rosemary and cranberries',18,'x-berries']};

/* hero: four real cakes, one tap each */
const hero=$('#hero');$('#cake').innerHTML=heroes.map((h,i)=>`<img src="${N(h[0])}" alt="${h[1]}"${i?' aria-hidden="true"':' class="on"'}>`).join('');
$('#pick').innerHTML=heroes.map((h,i)=>`<button data-hero="${i}" aria-pressed="${!i}" aria-label="Show: ${h[1]}"><img src="${N(h[0])}" alt=""></button>`).join('');
const pickHero=k=>{hero.dataset.k=k;$$('#cake img').forEach((m,i)=>{m.classList.toggle('on',i===k);i===k?m.removeAttribute('aria-hidden'):m.setAttribute('aria-hidden','true')});$$('#pick button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k))};

/* collection: justified rows */
let shown=work,open_=0;const gal=$('#gal'),cats=[['All','All'],['Birthday','Birthdays and parties'],['Wedding','Weddings'],['Holiday','Holidays'],['Bows','Bows']];
$('#tabs').innerHTML=cats.map(([k,t],i)=>`<button data-cat="${k}" aria-pressed="${!i}">${t}</button>`).join('');
const lay=()=>{const W=gal.clientWidth,g=W<700?8:14,H=W<700?250:Math.min(470,W*.33),B=[...gal.children],sum=shown.reduce((a,w)=>a+w[4],0),n=Math.max(1,Math.round(sum*H/W)),per=sum/n;let rows=[[]],acc=0;
shown.forEach((w,i)=>{if(rows.length<n&&acc+w[4]/2>per*rows.length&&rows.at(-1).length)rows.push([]);rows.at(-1).push(i);acc+=w[4]});
let y=0;rows.forEach(r=>{const a=r.reduce((s,i)=>s+shown[i][4],0),h=Math.min((W-g*(r.length-1))/a,W<700?420:620);let x=0;const k=(W-g*(r.length-1))/(a*h);r.forEach(i=>{const w=h*shown[i][4]*Math.min(k,1.25);B[i].style.cssText+=`;left:${x}px;top:${y}px;width:${w}px;height:${h}px`;x+=w+g});y+=h+g});gal.style.height=y-g+'px'};
const show=k=>{shown=work.filter(w=>k==='All'||w[2].split(' ').includes(k));gal.innerHTML=shown.map((w,i)=>`<button data-open="${i}" style="animation-delay:${i*50}ms"><img src="${N(w[0])}" alt="${w[1]}, ${w[3]}" loading="lazy"><span>${w[1]}</span></button>`).join('');lay()};
show('All');new ResizeObserver(lay).observe(gal.parentElement);
const pic=i=>{open_=(i+shown.length)%shown.length;const w=shown[open_];$('#bi').innerHTML=`<img src="${N(w[0])}" alt="${w[1]}">`;$('#bn').textContent=w[1];$('#bd').textContent=w[3]};

/* size guide */
const st={z:1,c:0};$('#cakebox').innerHTML=colors.map(c=>`<img src="${N('b-'+c[0])}" alt="Two-tier cake with ${c[1].toLowerCase()} bows" loading="lazy">`).join('');
$('#sizes').innerHTML=sizes.map((s,i)=>`<button data-size="${i}">${s[0]}</button>`).join('');$('#sw').innerHTML=colors.map((c,i)=>`<button data-color="${i}" style="--c:${c[2]}" aria-label="${c[1]}"></button>`).join('');$('#flavor').innerHTML=flavors.map(f=>`<option>${f}</option>`).join('');
const guide=()=>{const s=sizes[st.z],c=colors[st.c];$('.stage').style.setProperty('--s',[72,86,100][st.z]);$('#bows').style.setProperty('--bg',c[3]);$('#rule span').textContent=s[1];$('#price').textContent='$'+s[3];$('#feeds').textContent=`Feeds about ${s[2]}`;$('#cname').textContent=c[1];$$('#cakebox img').forEach((m,i)=>m.classList.toggle('on',i===st.c));$$('#sizes button').forEach((b,i)=>b.setAttribute('aria-pressed',i===st.z));$$('#sw button').forEach((b,i)=>b.setAttribute('aria-pressed',i===st.c))};guide();

/* cupcakes: pick icing and count, the table fills up */
const ice=[['blush','Blush','#f3b6c2','#fce3e7'],['vanilla','Vanilla','#f6ead0','#f7efdf'],['sage','Sage','#b5c17c','#e6ecd3'],['blue','Sky blue','#acd0e8','#dcebf6'],['mix','A mix','conic-gradient(#f3b6c2 0 25%,#f6ead0 0 50%,#b5c17c 0 75%,#acd0e8 0)','#fbeee6']],many=[12,24,36],cu={c:0,n:1};
$('#icing').innerHTML=ice.map((c,i)=>`<button data-ice="${i}" style="--c:${c[2]}" aria-label="${c[1]}"></button>`).join('');$('#many').innerHTML=many.map((n,i)=>`<button data-many="${i}">${n}</button>`).join('');
$('#table').innerHTML=Array.from({length:36},(_,i)=>`<img alt="" width="300" height="340" style="--i:${i%12}">`).join('');
const cups=()=>{const c=ice[cu.c],n=many[cu.n];$('#cupcakes').style.setProperty('--bg',c[3]);$('#iname').textContent=c[1];$('#cprice').textContent='$'+n/12*42;$$('#table img').forEach((m,i)=>{const on=i<n;m.classList.toggle('off',!on);m.src=N('c-'+(c[0]==='mix'?ice[(i*3+(i/12|0))%4][0]:c[0])+((i*2+(i/6|0))%3+1))});$$('#icing button').forEach((b,i)=>b.setAttribute('aria-pressed',i===cu.c));$$('#many button').forEach((b,i)=>b.setAttribute('aria-pressed',i===cu.n))};

/* seasons: tall panels that open */
const seas=[['g-sweet','Spring','Soft pink, fresh roses and pearls','Birthday','50% 42%'],['g-boots','Summer','Blue bows, ruffles and cowboy boots','Other','50% 45%'],['g-olive','Fall','Olive satin on smooth buttercream','Wedding','50% 40%'],['g-winter','Winter','Rosemary and sugared cranberries','Holiday','50% 50%'],['g-nut','The holidays','A nutcracker, red bows and a piped garland','Holiday','50% 60%']];
$('#acc').innerHTML=seas.map((s,i)=>`<article data-n="${i}">${s[0]==='g-winter'?`<video id="film" src="images/winter.mp4" poster="${N(s[0])}" muted loop playsinline preload="none"></video>`:`<img src="${N(s[0])}" alt="" loading="lazy" style="object-position:${s[4]}">`}<button data-sea="${i}"><span>${s[1]}</span></button><div class="sin"><h3>${s[1]}</h3><p>${s[2]}</p><a class="btn cream" href="#order" data-occ="${s[3]}">I’d like one like this</a></div></article>`).join('');
const sea=k=>$$('#acc article').forEach((a,i)=>{a.classList.toggle('on',i===k);a.querySelector('button').setAttribute('aria-expanded',i===k);a.querySelector('.sin').inert=i!==k});sea(3);

cups();
/* order drawer */
const bag=new Map(),FREE=200;let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3600)};
const add=(id,q=1)=>{const n=(bag.get(id)||0)+q;n>0?bag.set(id,n):bag.delete(id);draw()};
const draw=()=>{const L=[...bag],n=L.reduce((a,[,q])=>a+q,0),t=L.reduce((a,[i,q])=>a+q*P[i][2],0),cake=L.some(([i])=>i.startsWith('cake'));$('#count').textContent=n;$('.cw').classList.toggle('none',!n);$('#tot').textContent='$'+t;
$('#ship').textContent=!n?'Your box is waiting to be filled.':t>=FREE?'Local delivery is free.':`$${FREE-t} more for free local delivery`;$('#cn').innerHTML=[1,2,3].map(i=>`<i class="${t>=FREE*i/3?'lit':''}"></i>`).join('');
$('#lines').innerHTML=n?L.map(([i,q])=>`<div class="ln"><img src="${N(P[i][3])}" alt=""${i.startsWith('cake')?' class="ct"':i.startsWith('cup-')?' class="ct"':''}><div><h3>${P[i][0]}</h3><p>${P[i][1]}</p><div class="qt"><button data-q="-1" data-id="${i}" aria-label="Remove one ${P[i][0]}">−</button><span>${q}</span><button data-q="1" data-id="${i}" aria-label="Add one ${P[i][0]}">+</button></div></div><strong>$${q*P[i][2]}</strong></div>`).join(''):'<div class="empty"><h3>Nothing here yet</h3><p>Start with a cake, or pick a small extra below.</p></div>';
const U=(cake?['cup','topper','berry','theme']:n?['topper','berry','theme']:['cup','topper','berry']).filter(i=>!bag.has(i)&&!(i==='cup'&&L.some(([x])=>x.startsWith('cup')))).slice(0,3);$('#ups').innerHTML=U.length?`<h3>${cake?'Finish your cake':n?'Goes well together':'Easy favorites'}</h3><div class="ug">${U.map(i=>`<button data-up="${i}"><img src="${N(P[i][3])}" alt=""><span>${P[i][0]}</span><b>Add, $${P[i][2]}</b></button>`).join('')}</div>`:'';
const f=$('#fromcart');f.hidden=!n;f.textContent=n?'In your order: '+L.map(([i,q])=>`${q} × ${P[i][0]}`).join(', ')+`. Estimate $${t}.`:''};draw();
const cart=$('#cart'),box=$('#box'),openCart=()=>{if(!cart.open)cart.showModal()},go=()=>{$('#order').scrollIntoView({behavior:still?'auto':'smooth'})};
$('#addcake').onclick=()=>{const s=sizes[st.z],c=colors[st.c],f=$('#flavor').value,id=`cake-${st.z}-${st.c}-${flavors.indexOf(f)}`;P[id]=[`${s[0]} bow cake`,`${f}, ${c[1].toLowerCase()} ribbon`,s[3],'b-'+c[0]];add(id);openCart()};
$('#addcup').onclick=()=>{const c=ice[cu.c],id='cup-'+c[0];P[id]=['Cupcakes, box of 12',c[0]==='mix'?'A mix of icing colors':c[1]+' icing',42,'c-'+(c[0]==='mix'?'blush':c[0])+'1'];add(id,many[cu.n]/12);openCart()};
const occ=v=>{$('#o').value=v;occase()},hc={Birthday:0,Wedding:1,Holiday:3,Other:2};$('#ocake').innerHTML=heroes.map(h=>`<img src="${N(h[0])}" alt="" loading="lazy">`).join('');const occase=()=>{const v=$('#o').value;$('#order').dataset.o=v;$$('#ocake img').forEach((m,i)=>m.classList.toggle('on',i===hc[v]))};$('#o').onchange=occase;occase();
const grow=()=>{const m=$('#m');m.style.height='auto';m.style.height=m.scrollHeight+'px'};$('#m').oninput=grow;addEventListener('resize',grow);
$('#req').onclick=()=>{cart.close();if($('#card').checked&&!/card/.test($('#m').value))$('#m').value=($('#m').value+' And a handwritten card, please.').trim();grow();go();$('#n').focus({preventScroll:true})};
$('#bask').onclick=()=>{const w=shown[open_];box.close();$('#m').value=`a cake like "${w[1]}": ${w[3].toLowerCase()}.`;occ(w[5]);grow();go()};
document.addEventListener('click',e=>{if(e.target===cart||e.target===box)return e.target.close();const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
if(d.hero)pickHero(+d.hero);if(d.occ)occ(d.occ);if('cart'in d)openCart();if('close'in d)b.closest('dialog').close();if(d.add){add(d.add);openCart()}if(d.up){add(d.up);toast(P[d.up][0]+' added')}if(d.q)add(d.id,+d.q);if(d.size){st.z=+d.size;guide()}if(d.color){st.c=+d.color;guide()}if(d.ice){cu.c=+d.ice;cups()}if(d.many){cu.n=+d.many;cups()}if(d.sea)sea(+d.sea);if(d.cat){$$('#tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));show(d.cat)}if(d.open){pic(+d.open);box.showModal()}if(d.go)pic(open_+ +d.go);if(b.matches('header nav a'))menu(false)});
box.addEventListener('keydown',e=>{if(e.key==='ArrowRight')pic(open_+1);if(e.key==='ArrowLeft')pic(open_-1)});

/* form, menu, header, reveals */
$('#p').onchange=e=>{$('#pn').textContent=e.target.files[0]?.name||'Add a photo you like'};
$('#form').onsubmit=e=>{e.preventDefault();const n=$('#n'),m=$('#e'),bad=!n.value.trim()?[n,'Please add your name.']:!/^\S+@\S+\.\S+$/.test(m.value)?[m,'Please check your email address.']:null;$('#err').textContent=bad?bad[1]:'';if(bad)return bad[0].focus();toast('Design preview. On the live site this goes to the baker.')};
const hd=$('header'),bg=$('.burger'),menu=o=>{hd.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};bg.onclick=()=>menu(!hd.classList.contains('open'));addEventListener('keydown',e=>e.key==='Escape'&&menu(false));addEventListener('resize',()=>innerWidth>900&&menu(false));
$$('.stack li').forEach((l,i)=>l.style.setProperty('--n',i));
const sc=()=>hd.classList.toggle('on',scrollY>60);addEventListener('scroll',sc,{passive:true});sc();
if(!still){let wait=$$('h2,.stage,.acc,.by,.strip img').filter(e=>!e.closest('dialog')&&e.getBoundingClientRect().top>innerHeight);wait.forEach(e=>{e.classList.add('pre');requestAnimationFrame(()=>e.classList.add('rv'))});
const look=()=>{wait=wait.filter(e=>{if(e.getBoundingClientRect().top>innerHeight*.94)return true;e.classList.remove('pre');return false})};addEventListener('scroll',look,{passive:true});addEventListener('resize',look)}
/* film plays only while it is on screen */
const film=$('#film');if(!still)new IntersectionObserver(([e])=>e.isIntersecting?film.play().catch(()=>{}):film.pause(),{threshold:.2}).observe(film);
