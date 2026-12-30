/* Hattie Plum, version 3. Collection = CMS + Pro Gallery, treats = Wix Stores, form = Wix Forms in the real build. */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],N=n=>`images/${n}.webp`,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* content */
const work=[['g-floral','Roses and pearls','Birthday','8 inch, vanilla and raspberry',.75],['g-party','Sprinkle party','Birthday','10 inch, confetti cake',1.5],['g-petals','Garden petals','Birthday','8 inch, strawberry',.667],['g-candles','Three candles','Birthday','6 inch, lemon and vanilla',.923],
['g-roses','Sugar roses','Wedding','Four tiers, 120 guests',1.5],['g-bear','Sleepy bears','Baby','Two tiers, 35 guests',.75],['g-shower','Teddy bear table','Baby','Cake and 40 treats',1.267],['g-piped','Chapter 24','Birthday','8 inch, red velvet',.667],
['g-baby','Hello, baby','Baby','10 inch, vanilla',.667],['g-tall','White and green','Wedding','Three tiers, 100 guests',0],['g-garden','Garden wedding','Wedding','Five tiers, 140 guests',0]];
const sizes=[[6,10,95],[7,15,120],[8,22,145],[9,30,170],[10,40,195],[12,50,255]];
const colors=[['blush','Blush','#f3bfc9'],['pistachio','Pistachio','#c9dccb'],['vanilla','Vanilla','#fbeccb'],['sky','Sky','#bcd4e6'],['lilac','Lilac','#d3c4e6'],['cocoa','Cocoa','#7a4e3e']];
const flavors=['Vanilla bean','Strawberry','Chocolate fudge','Red velvet','Lemon and raspberry','Cookies and cream'];
const P={cup:['Cupcakes','Box of 12, any flavor',48,'cupcake'],cookie:['Painted cookies','Box of 12, wrapped one by one',66,'cookies'],pop:['Cake pops','Box of 12, in your colors',42,'pops'],taste:['Tasting box','Six cupcakes, six flavors',28,'dozen'],candle:['Gold candles','Set of three',6,'x-candles'],topper:['Name topper','Hand lettered',14,'x-topper']};
const quotes=[['The cake was gone before I could take a second photo.','Birthday cake, sample review'],['She drew my late grandma’s garden on it. Everyone cried, then had seconds.','Anniversary cake, sample review'],['My daughter asked if Hattie can live with us now.','Birthday cupcakes, sample review']];

/* hero candles */
const hero=$('#hero');
$('#blow').onclick=()=>{const o=hero.classList.toggle('out');$('#blow span').textContent=o?'Light them again':'Blow out the candles';if(o&&!still){const c=['#a01f48','#f1bcc3','#ffcf6b','#a9cbb0','#bcd4e6','#fff'];for(let i=0;i<70;i++){const s=document.createElement('i');s.className='spr';s.style.cssText=`left:${Math.random()*100}%;background:${c[i%6]};--dx:${Math.random()*120-60}px;--r:${Math.random()*900}deg;animation-duration:${2.4+Math.random()*2.2}s;animation-delay:${.3+Math.random()*.9}s`;s.onanimationend=()=>s.remove();hero.append(s)}}};

/* collection: justified rows */
let shown=work,open_=0;const gal=$('#gal'),cats=[['All','All'],['Birthday','Birthdays'],['Wedding','Weddings'],['Baby','Baby showers']];
work.forEach(w=>{if(!w[4])w[4]=.75});
$('#tabs').innerHTML=cats.map(([k,t],i)=>`<button data-cat="${k}" aria-pressed="${!i}">${t}</button>`).join('');
const lay=()=>{const W=gal.clientWidth,g=W<700?8:14,H=W<700?250:Math.min(470,W*.33),B=[...gal.children],sum=shown.reduce((a,w)=>a+w[4],0),n=Math.max(1,Math.round(sum*H/W)),per=sum/n;let rows=[[]],acc=0;
shown.forEach((w,i)=>{if(rows.length<n&&acc+w[4]/2>per*rows.length&&rows.at(-1).length)rows.push([]);rows.at(-1).push(i);acc+=w[4]});
let y=0;rows.forEach(r=>{const a=r.reduce((s,i)=>s+shown[i][4],0),h=Math.min((W-g*(r.length-1))/a,W<700?420:620);let x=0;const k=(W-g*(r.length-1))/(a*h);r.forEach(i=>{const w=h*shown[i][4]*Math.min(k,1.25);B[i].style.cssText+=`;left:${x}px;top:${y}px;width:${w}px;height:${h}px`;x+=w+g});y+=h+g});gal.style.height=y-g+'px'};
const show=k=>{shown=work.filter(w=>k==='All'||w[2]===k);gal.innerHTML=shown.map((w,i)=>`<button data-open="${i}" style="animation-delay:${i*50}ms"><img src="${N(w[0])}" alt="${w[1]}, ${w[3]}" loading="lazy"><span>${w[1]}</span></button>`).join('');lay()};
show('All');new ResizeObserver(lay).observe(gal.parentElement);
const pic=i=>{open_=(i+shown.length)%shown.length;const w=shown[open_];$('#bi').innerHTML=`<img src="${N(w[0])}" alt="${w[1]}">`;$('#bn').textContent=w[1];$('#bd').textContent=w[3]};

/* size guide */
const st={z:2,c:0};$('#cakebox').innerHTML=colors.map(c=>`<img src="${N('c-'+c[0])}" alt="" loading="lazy">`).join('');
$('#sizes').innerHTML=sizes.map((s,i)=>`<button data-size="${i}" aria-label="${s[0]} inch, feeds up to ${s[1]}">${s[0]}"</button>`).join('');$('#sw').innerHTML=colors.map((c,i)=>`<button data-color="${i}" style="--c:${c[2]}" aria-label="${c[1]}"></button>`).join('');$('#flavor').innerHTML=flavors.map(f=>`<option>${f}</option>`).join('');
const guide=()=>{const s=sizes[st.z],c=colors[st.c];$('.stage').style.setProperty('--s',(innerWidth<901?52+(s[0]-6)*6:58+(s[0]-6)*7));$('#rule span').textContent=s[0]+' inches';$('#price').textContent='$'+s[2];$('#feeds').textContent=`Feeds up to ${s[1]} people`;$('#cname').textContent=c[1];$$('#cakebox img').forEach((m,i)=>m.classList.toggle('on',i===st.c));$$('#sizes button').forEach((b,i)=>b.setAttribute('aria-pressed',i===st.z));$$('#sw button').forEach((b,i)=>b.setAttribute('aria-pressed',i===st.c))};guide();

/* treats + reviews */
$('#tr').innerHTML=['cup','cookie','pop','taste'].map(i=>`<article><div class="im"><img src="${N(P[i][3])}" alt="${P[i][0]}" loading="lazy"></div><div class="tx"><h3>${P[i][0]}</h3><button class="add" data-add="${i}" aria-label="Add ${P[i][0]}, $${P[i][2]}">+</button><p>${P[i][1]}, $${P[i][2]}</p></div></article>`).join('');
let qi=0;const quote=()=>{$('#q').textContent=quotes[qi][0];$('#qb').textContent=quotes[qi][1]};quote();$('#qn').onclick=()=>{qi=(qi+1)%quotes.length;quote()};

/* order drawer */
const bag=new Map(),FREE=200;let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3600)};
const add=(id,q=1)=>{const n=(bag.get(id)||0)+q;n>0?bag.set(id,n):bag.delete(id);draw()};
const draw=()=>{const L=[...bag],n=L.reduce((a,[,q])=>a+q,0),t=L.reduce((a,[i,q])=>a+q*P[i][2],0),cake=L.some(([i])=>i.startsWith('cake'));$('#count').textContent=n;$('.cw').classList.toggle('none',!n);$('#tot').textContent='$'+t;
$('#ship').textContent=!n?'Your box is waiting to be filled.':t>=FREE?'Local delivery is free.':`$${FREE-t} more for free local delivery`;$('#cn').innerHTML=[1,2,3].map(i=>`<i class="${t>=FREE*i/3?'lit':''}"></i>`).join('');
$('#lines').innerHTML=n?L.map(([i,q])=>`<div class="ln"><img src="${N(P[i][3])}" alt=""${i.startsWith('cake')?' class="ct"':''}><div><h3>${P[i][0]}</h3><p>${P[i][1]}</p><div class="qt"><button data-q="-1" data-id="${i}" aria-label="Remove one ${P[i][0]}">−</button><span>${q}</span><button data-q="1" data-id="${i}" aria-label="Add one ${P[i][0]}">+</button></div></div><strong>$${q*P[i][2]}</strong></div>`).join(''):'<div class="empty"><h3>Nothing here yet</h3><p>Start with a cake, or pick a small treat below.</p></div>';
const U=(cake?['candle','topper','cookie','cup','pop']:n?['cookie','cup','pop','taste','candle']:['taste','cup','cookie']).filter(i=>!bag.has(i)).slice(0,3);$('#ups').innerHTML=U.length?`<h3>${cake?'Finish your cake':n?'Goes well together':'Easy favorites'}</h3><div class="ug">${U.map(i=>`<button data-up="${i}"><img src="${N(P[i][3])}" alt=""><span>${P[i][0]}</span><b>Add, $${P[i][2]}</b></button>`).join('')}</div>`:'';
const f=$('#fromcart');f.hidden=!n;f.textContent=n?'In your order: '+L.map(([i,q])=>`${q} × ${P[i][0]}`).join(', ')+`. Estimate $${t}.`:''};draw();
const cart=$('#cart'),box=$('#box'),openCart=()=>{if(!cart.open)cart.showModal()},go=()=>{$('#order').scrollIntoView({behavior:still?'auto':'smooth'})};
$('#addcake').onclick=()=>{const s=sizes[st.z],c=colors[st.c],f=$('#flavor').value,id=`cake-${st.z}-${st.c}-${flavors.indexOf(f)}`;P[id]=[`${s[0]} inch cake`,`${f}, ${c[1].toLowerCase()} buttercream`,s[2],'c-'+c[0]];add(id);openCart()};
$('#req').onclick=()=>{cart.close();if($('#card').checked&&!/card/.test($('#m').value))$('#m').value=($('#m').value+' Please add a handwritten card.').trim();go();$('#n').focus({preventScroll:true})};
$('#bask').onclick=()=>{const w=shown[open_];box.close();$('#m').value=`I would like a cake like "${w[1]}" (${w[3]}).`;const r=$(`[name=o][value=${w[2]}]`);if(r)r.checked=true;go()};
document.addEventListener('click',e=>{if(e.target===cart||e.target===box)return e.target.close();const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
if('cart'in d)openCart();if('close'in d)b.closest('dialog').close();if(d.add){add(d.add);openCart()}if(d.up){add(d.up);toast(P[d.up][0]+' added')}if(d.q)add(d.id,+d.q);if(d.size){st.z=+d.size;guide()}if(d.color){st.c=+d.color;guide()}if(d.cat){$$('#tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));show(d.cat)}if(d.open){pic(+d.open);box.showModal()}if(d.go)pic(open_+ +d.go);if(b.matches('header nav a'))menu(false)});
box.addEventListener('keydown',e=>{if(e.key==='ArrowRight')pic(open_+1);if(e.key==='ArrowLeft')pic(open_-1)});

/* form, menu, header, reveals */
$('#p').onchange=e=>{$('#pn').textContent=e.target.files[0]?.name||'Add a photo you like'};
$('#form').onsubmit=e=>{e.preventDefault();const n=$('#n'),m=$('#e'),bad=!n.value.trim()?[n,'Please add your name.']:!/^\S+@\S+\.\S+$/.test(m.value)?[m,'Please check your email address.']:null;$('#err').textContent=bad?bad[1]:'';if(bad)return bad[0].focus();toast('Design preview. On the live site this goes to the baker.')};
const hd=$('header'),bg=$('.burger'),menu=o=>{hd.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};bg.onclick=()=>menu(!hd.classList.contains('open'));addEventListener('keydown',e=>e.key==='Escape'&&menu(false));addEventListener('resize',()=>innerWidth>900&&menu(false));
const sc=()=>hd.classList.toggle('on',scrollY>60);addEventListener('scroll',sc,{passive:true});sc();
if(!still){let wait=$$('h2,.stage,.treats article,.letter,.rose dl div,.kind img,form,.strip img').filter(e=>!e.closest('dialog')&&e.getBoundingClientRect().top>innerHeight);wait.forEach(e=>{e.classList.add('pre');requestAnimationFrame(()=>e.classList.add('rv'))});
const look=()=>{wait=wait.filter(e=>{if(e.getBoundingClientRect().top>innerHeight*.94)return true;e.classList.remove('pre');return false})};addEventListener('scroll',look,{passive:true});addEventListener('resize',look)}
