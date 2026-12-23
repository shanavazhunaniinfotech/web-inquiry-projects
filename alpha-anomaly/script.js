(() => {
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const B=document.body.dataset.base||'', A=B+'assets/', calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const money=n=>'$'+(n%1?n.toFixed(2):n);

/* ---- drawn playing cards ---- */
const SUIT={
 h:'M12 21C5 15.5 2 12 2 8a5 5 0 0 1 10-1.5A5 5 0 0 1 22 8c0 4-3 7.5-10 13z',
 s:'M12 2c7 5.5 9.5 8.5 9.5 12a4.5 4.5 0 0 1-8 2.8c.2 2.2 1 4 2.5 5.2H8c1.5-1.2 2.3-3 2.5-5.2a4.5 4.5 0 0 1-8-2.8C2.5 10.5 5 7.5 12 2z',
 d:'M12 1.5 20.5 12 12 22.5 3.5 12z',
 c:'M12 2a4.7 4.7 0 0 1 4 7.2 4.7 4.7 0 1 1-2.6 8c.2 2 .9 3.7 2.3 4.8H8.3c1.4-1.1 2.1-2.8 2.3-4.8a4.7 4.7 0 1 1-2.6-8A4.7 4.7 0 0 1 12 2z'};
const NAME={h:'hearts',s:'spades',d:'diamonds',c:'clubs'}, RANK={A:'Ace',K:'King',Q:'Queen',J:'Jack'};
const pc=k=>{const s=k.slice(-1),r=k.slice(0,-1);return `<span class="pc ${s=='h'||s=='d'?'r':''}" role="img" aria-label="${RANK[r]||r} of ${NAME[s]}">${r}<svg viewBox="0 0 24 24"><path d="${SUIT[s]}"/></svg></span>`};
$$('[data-cards]').forEach(m=>{m.innerHTML=m.dataset.cards.split(' ').map(pc).join('');if('steal' in m.dataset)m.insertAdjacentHTML('beforeend','<span class="stamp" aria-hidden="true">Steal!</span>')});

const ART={'Ks':'king','10h':'magician','As':'ring','9s':'lion','Ah':'moon','Kh':'actor','4h':'twins'};
const TROUPE=[
 {k:'Ah',n:'Moon Singer',t:'She performs from a crescent moon, microphone in hand, and never comes down for the applause.',g:3},
 {k:'10h',n:"Magician's Assistant",t:'Rabbit mask, top hat, one white dove. Watch her hands, not the hat.',g:2},
 {k:'Kh',n:'First Actor',t:'A rose in one hand and a mask in the other. You will not know which one he means.',g:2},
 {k:'Ks',n:'Grand King',t:'He runs the whole circus from a throne of spades, tents and all.',g:2},
 {k:'4h',n:'Twin Xylophonists',t:'Two heads, four sticks and one very long xylophone.',g:1},
 {k:'As',n:'Ring of Death',t:'He lights the hoop himself. Then he jumps through it.',g:3},
 {k:'9s',n:'Lion Rider',t:'She brought a whip and a lion. The lion is not the dangerous one.',g:1}];
const full=k=>`${RANK[k.slice(0,-1)]||k.slice(0,-1)} of ${NAME[k.slice(-1)]}`;

/* ---- cart ---- */
const P={
 game:{n:'Goblins of Hoblin',p:24,i:'card-king-s.webp',card:1},
 plush:{n:'Glee the plush',p:24.5,i:'glee-plush.webp',d:'The 10 inch goblin who behaves better than yours'},
 book:{n:'Glee the storybook',p:24.5,i:'glee-book.webp',d:'Bedtime reading for smaller goblins'},
 bundle:{n:'Plush and storybook set',p:49,i:'glee-bundle.webp',d:'Glee and his story, ready to wrap'}};
const FREE=45, KEY='goh-cart';
let cart={};try{cart=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
for(const k in cart)if(!P[k]||!(cart[k]>0))delete cart[k];
document.body.insertAdjacentHTML('beforeend',`
<div class="veil" data-veil></div>
<aside class="drawer" role="dialog" aria-modal="true" aria-label="Your cart" data-drawer>
 <div class="d-head"><div class="d-title"><img src="${A}goblin.webp" alt=""><h2>Your stash</h2><button class="d-x" data-cart-close aria-label="Close cart">&times;</button></div><div data-ship></div></div>
 <div class="d-body" data-body></div>
 <div class="d-foot" data-foot><p class="sub"><span>Subtotal</span><b data-sub></b></p><button class="btn" data-checkout>Check out</button><small>Shipping and tax are worked out at checkout.</small></div>
</aside>
<div class="zoom" data-zoombox role="dialog" aria-modal="true" aria-label="Quick rules sheet"><button aria-label="Close rules">&times;</button><img alt="Goblins of Hoblin quick rules, full sheet"></div>
<div class="toast" data-toast role="status"></div>
<button class="notes-btn" data-notes aria-pressed="false">Why this layout?</button>`);
const drawer=$('[data-drawer]'),veil=$('[data-veil]');let last;
const total=()=>Object.entries(cart).reduce((a,[k,q])=>a+P[k].p*q,0);
function draw(){
 try{localStorage.setItem(KEY,JSON.stringify(cart))}catch{}
 const ks=Object.keys(cart),n=ks.reduce((a,k)=>a+cart[k],0),t=total();
 $$('[data-cart-count]').forEach(e=>e.textContent=n);
 $$('[data-cart-open]').forEach(e=>e.setAttribute('aria-label',`Open cart, ${n} item${n==1?'':'s'}`));
 const left=FREE-t;
 $('[data-ship]').innerHTML=n?`<p class="ship">${left>0?`<b>${money(left)}</b> more and shipping is free`:'Shipping is free. Nicely stolen.'} <span class="smp">Sample offer</span></p><div class="ship-bar"><i style="width:${Math.min(100,t/FREE*100)}%"></i></div>`:'';
 const line=k=>`<div class="line"><div class="th ${P[k].card?'card':''}"><img src="${A+P[k].i}" alt=""></div><div><h3>${P[k].n}</h3><div class="line-q"><div class="qty"><button data-dec="${k}" aria-label="One less ${P[k].n}">&minus;</button><output>${cart[k]}</output><button data-inc="${k}" aria-label="One more ${P[k].n}">+</button></div><button class="rm" data-rm="${k}" aria-label="Remove ${P[k].n}">Remove</button></div></div><b>${money(P[k].p*cart[k])}</b></div>`;
 // upsells: never offer what is already covered by something in the cart
 let up=[];if(!cart.game)up.push('game');
 if(!cart.bundle){if(!cart.plush)up.push('plush');if(!cart.book)up.push('book')}
 const upH=up.length?`<div class="ups"><h3>${n?'While your hands are in the pot':'Start your stash'}</h3>${up.map(k=>`<div class="up"><img src="${A+(k=='game'?'card-king-s.webp':P[k].i)}" alt=""><div><h4>${P[k].n}</h4><p>${P[k].d||'Steal gold from people you love'}</p><b>${money(P[k].p)}</b></div><button class="btn btn-s" data-add="${k}" aria-label="Add ${P[k].n}">Add</button></div>`).join('')}</div>`:'';
 $('[data-body]').innerHTML=(n?ks.map(line).join(''):`<div class="empty"><img src="${A}goblin.webp" alt=""><h3>Nothing stolen yet</h3><p>An empty stash is a sad sight for a goblin.</p></div>`)+upH;
 $('[data-foot]').hidden=!n;$('[data-sub]').textContent=money(t);
}
const inertAll=v=>$$('main,.head,.foot,.announce,.stick,.notes-btn').forEach(e=>e.inert=v);
function open(){last=document.activeElement;drawer.classList.add('on');veil.classList.add('on');document.body.classList.add('lock');inertAll(true);setTimeout(()=>$('[data-cart-close]').focus({preventScroll:true}),60)}
function close(){if(!drawer.classList.contains('on'))return;drawer.classList.remove('on');veil.classList.remove('on');document.body.classList.remove('lock');inertAll(false);last&&last.focus&&last.focus({preventScroll:true})}
let tt;const toast=m=>{const e=$('[data-toast]');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3200)};

document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
 if(d.add){
  const q='useqty' in d?+b.closest('.buy-row').querySelector('output').textContent:1;
  cart[d.add]=(cart[d.add]||0)+q;
  if('mainAdd' in d&&$('[data-gift]')?.checked)cart.plush=(cart.plush||0)+1;
  const r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top,18);draw();
  if(!drawer.contains(b)){last=b;setTimeout(open,calm?0:280)}else $('[data-cart-close]').focus({preventScroll:true});
 }
 const refocus=s=>($(s)||$('[data-cart-close]')).focus({preventScroll:true});
 if(d.inc){cart[d.inc]++;draw();refocus(`[data-inc=${d.inc}]`)}
 if(d.dec){if(--cart[d.dec]<1)delete cart[d.dec];draw();refocus(`[data-dec=${d.dec}]`)}
 if(d.rm){delete cart[d.rm];draw();refocus('[data-cart-close]')}
 if('cartOpen' in d)open();if('cartClose' in d)close();
 if('checkout' in d)toast('In the live store this opens Shopify checkout.');
 if('zoom' in d){const z=$('[data-zoombox]');$('img',z).src=A+'rules.webp';last=b;z.classList.add('on');document.body.classList.add('lock');inertAll(true);$('button',z).focus()}
 if('notes' in d){const on=document.body.classList.toggle('notes');b.setAttribute('aria-pressed',on);b.textContent=on?'Hide the notes':'Why this layout?';window.ScrollTrigger&&ScrollTrigger.refresh()}
});
const zoom=$('[data-zoombox]');const unzoom=()=>{if(!zoom.classList.contains('on'))return;zoom.classList.remove('on');document.body.classList.remove('lock');inertAll(false);last&&last.focus({preventScroll:true})};
zoom.addEventListener('click',unzoom);veil.addEventListener('click',close);
addEventListener('keydown',e=>{
 if(e.key=='Escape'){unzoom();close();if(menu.classList.contains('on'))burger.click()}
 if(e.key=='Tab'){const box=drawer.classList.contains('on')?drawer:zoom.classList.contains('on')?zoom:null;if(!box)return;
  const f=$$('button,a,input',box).filter(x=>x.offsetParent),i=f.indexOf(document.activeElement);
  if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&(i==f.length-1||i<0)){e.preventDefault();f[0].focus()}}
});
draw();
if(new URLSearchParams(location.search).has('notes'))$('[data-notes]').click();

/* quantity + pdp total */
const syncTotal=()=>{const t=$('[data-total]');if(t)t.textContent=money(P.game.p*+$('.box output').textContent+($('[data-gift]').checked?P.plush.p:0))};
$$('[data-qty]').forEach(q=>{const o=$('output',q),[a,b]=$$('button',q);a.onclick=()=>{o.textContent=Math.max(1,+o.textContent-1);syncTotal()};b.onclick=()=>{o.textContent=Math.min(12,+o.textContent+1);syncTotal()}});
$('[data-gift]')?.addEventListener('change',syncTotal);

/* menu */
const burger=$('.burger'),menu=$('#menu');
burger.onclick=()=>{const on=menu.classList.toggle('on');burger.setAttribute('aria-expanded',on);burger.setAttribute('aria-label',on?'Close menu':'Open menu')};
menu.onclick=e=>{if(e.target.closest('a')&&menu.classList.contains('on'))burger.click()};

/* coin burst */
function burst(x,y,n=22){
 if(calm)return;const c=document.createElement('canvas');c.className='burst';const W=c.width=innerWidth,H=c.height=innerHeight,g=c.getContext('2d');document.body.append(c);
 const ps=Array.from({length:n},()=>({x,y,vx:(Math.random()-.5)*13,vy:-6-Math.random()*10,r:8+Math.random()*7,a:Math.random()*6,s:.12+Math.random()*.2}));let t0=performance.now(),pt=t0;
 (function f(t){const k=Math.min(2.5,(t-pt)/16.7)||1;pt=t;g.clearRect(0,0,W,H);
  for(const p of ps){p.x+=p.vx*k;p.y+=p.vy*k;p.vy+=.55*k;p.a+=p.s*k;const w=Math.abs(Math.cos(p.a))*p.r+1.5;
   g.fillStyle='#a56a12';g.beginPath();g.ellipse(p.x+1.5,p.y+2,w,p.r,0,0,7);g.fill();g.fillStyle='#f5b942';g.beginPath();g.ellipse(p.x,p.y,w,p.r,0,0,7);g.fill();g.strokeStyle='#ffe7a8';g.lineWidth=1.5;g.beginPath();g.ellipse(p.x,p.y,w*.68,p.r*.68,0,0,7);g.stroke()}
  t-t0<1900?requestAnimationFrame(f):c.remove()})(t0)}

/* ---- steal or pass ---- */
const game=$('[data-game]');
if(game){
 const R=[
  {m:['5h 6h 7h','Jc Jd Js'],k:'4h',hit:0,g:1,y:'The Twins slide in under the 5, 6 and 7 of hearts.'},
  {m:['10s Js Qs','3c 4c 5c'],k:'Ks',hit:0,g:2,y:'The Grand King finishes 10, Jack, Queen of spades.'},
  {m:['8d 8c 8h','5c 6c 7c'],k:'10h',hit:-1,y:'No tens and no hearts run on the table. It fits nowhere.'},
  {m:['9h 9d 9c','2d 3d 4d'],k:'9s',hit:0,g:1,y:'The Lion Rider makes it four nines.'},
  {m:['6d 7d 8d','10s Js Qs Ks'],k:'As',hit:1,g:3,y:'The Ace tops the spade run. A royal robbery.'}];
 const el=n=>$(`[data-${n}]`,game),bar=$('i',el('clock'));let i=0,gold=0,timer,live=false;
 el('pips').innerHTML=R.map(()=>'<i></i>').join('');const pips=$$('i',el('pips'));
 const table=r=>el('melds').innerHTML=r.m.map(m=>`<div class="meld">${m.split(' ').map(pc).join('')}</div>`).join('');
 table(R[0]);el('face').innerHTML='';
 function deal(){
  const r=R[i];live=true;table(r);const fl=el('flip');fl.classList.remove('turned');
  el('say').textContent=`Your friend discards. Does it fit the table?`;
  el('btns').innerHTML='<button class="btn btn-red" data-go="1">Steal it!</button><button class="btn btn-line" data-go="0">Let it go</button>';
  setTimeout(()=>{el('face').innerHTML=`<img src="${A}card-${ART[r.k]}.webp" alt="${full(r.k)}">`;fl.classList.add('turned')},calm?0:250);
  clearTimeout(timer);bar.style.transition='none';bar.style.transform='scaleX(1)';bar.offsetWidth;
  if(!calm){bar.style.transition='transform 8s linear';bar.style.transform='scaleX(0)';timer=setTimeout(()=>settle(null),8000)}
 }
 function settle(steal){
  if(!live)return;live=false;clearTimeout(timer);const w=getComputedStyle(bar).transform;bar.style.transition='none';bar.style.transform=w;
  const r=R[i],can=r.hit>=0,ok=steal===can;let m;
  if(can)$$('.meld',game)[r.hit].classList.add('hit');
  if(can&&steal){gold+=r.g*2;el('gold').textContent=gold;m=`Stolen! ${r.y} ${r.g} gold for the card, ${r.g} more from your friend.`;const b=el('flip').getBoundingClientRect();burst(b.left+b.width/2,b.top+b.height/2,14+r.g*8)}
  else if(can)m=(steal===null?'Too slow. ':'You let it go. ')+r.y+` That was ${r.g*2} gold.`;
  else m=(steal?'Greedy! ':steal===null?'Time is up, but no harm done. ':'Good eye. ')+r.y;
  pips[i].className=ok||(!can&&steal===null)?'win':'lose';el('say').textContent=m;i++;
  el('btns').innerHTML=i<R.length?'<button class="btn" data-next-card>Next discard</button>':'<button class="btn" data-end>Count my gold</button>';$('button',el('btns')).focus({preventScroll:true});
 }
 game.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('go' in d)settle(d.go=='1');
  if('nextCard' in d)deal(),$('[data-go]',game).focus({preventScroll:true});
  if('start' in d){i=0;gold=0;el('gold').textContent=0;pips.forEach(p=>p.className='');deal();$('[data-go]',game).focus({preventScroll:true})}
  if('end' in d){el('say').textContent=gold==14?'14 gold, a perfect robbery. In the real game you need 100.':gold?`${gold} gold in five discards. In the real game you need 100.`:'Not a coin. Your friends would love to play against you.';
   el('btns').innerHTML='<button class="btn" data-add="game">Add the game <em>$24</em></button><button class="btn btn-line" data-start>Play again</button>'}
 });
}

/* ---- troupe ---- */
const tr=$('[data-troupe]');
if(tr){
 const hand=$('[data-hand]'),mob=matchMedia('(max-width:860px)');let cur=-1;
 hand.innerHTML=TROUPE.map((c,i)=>`<button data-i="${i}" style="z-index:${i+1}" aria-label="${c.n}, ${full(c.k)}"><img src="${A}card-${ART[c.k]}.webp" alt="" width="700" height="970" loading="lazy"></button>`).join('');
 const bs=$$('button',hand);
 const show=(i,scroll)=>{i=(i+bs.length)%bs.length;
  if(i!==cur){cur=i;const c=TROUPE[i];
  bs.forEach((b,j)=>{b.classList.toggle('on',j==i);b.setAttribute('aria-pressed',j==i);b.style.setProperty('--o',(j-3)*1+(j<i?-.55:j>i?.55:0))});
  tr.dataset.suit=c.k.slice(-1);$('[data-name]').textContent=c.n;$('[data-rank]').textContent=full(c.k);$('[data-line]').textContent=c.t;$('[data-coins]').innerHTML='<i></i>'.repeat(c.g);$('[data-worth]').textContent=`Worth ${c.g} gold, or ${c.g*2} if you steal it`}
  if(scroll&&mob.matches)hand.scrollTo({left:bs[i].offsetLeft-hand.offsetLeft-(hand.clientWidth-bs[i].offsetWidth)/2,behavior:calm?'auto':'smooth'})};
 bs.forEach((b,i)=>b.onclick=()=>show(i,true));
 $('[data-prev]').onclick=()=>show(cur-1,true);$('[data-next]').onclick=()=>show(cur+1,true);
 let st;hand.addEventListener('scroll',()=>{if(!mob.matches)return;clearTimeout(st);st=setTimeout(()=>{const m=hand.getBoundingClientRect().left+hand.clientWidth/2;let best=0,bd=1e9;bs.forEach((b,i)=>{const r=b.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-m);if(d<bd)bd=d,best=i});show(best)},90)},{passive:true});
 show(3);if(mob.matches)requestAnimationFrame(()=>{hand.scrollLeft=bs[3].offsetLeft-hand.offsetLeft-(hand.clientWidth-bs[3].offsetWidth)/2});
}

/* ---- pdp gallery ---- */
const gal=$('[data-gal]');
if(gal){
 const sl=$$('.g-slide',gal),th=$('[data-thumbs]'),pic=['pot.webp','card-actor-s.webp','card-king-s.webp','card-ring-s.webp','rules.webp'],lab=['The game','Hearts','Spades','Ring of Death','Rules sheet'];let c=0;
 th.innerHTML=sl.map((s,i)=>`<button data-bg="${s.dataset.bg}" aria-label="Show picture ${i+1}: ${lab[i]}"><img src="${A+pic[i]}" alt=""></button>`).join('');
 const go=i=>{c=(i+sl.length)%sl.length;sl.forEach((s,j)=>s.classList.toggle('on',j==c));[...th.children].forEach((b,j)=>b.setAttribute('aria-current',j==c))};
 [...th.children].forEach((b,i)=>b.onclick=()=>go(i));$('[data-gp]').onclick=()=>go(c-1);$('[data-gn]').onclick=()=>go(c+1);go(0);
 let x0;const sg=$('[data-stage]');sg.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});sg.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>45)go(c+(d<0?1:-1))});
}

/* ---- calculator ---- */
const picks=$('[data-picks]');
if(picks){
 const H=[
  {n:'Three sevens',c:'7h 7c 7d',g:3,t:'Cards 2 to 9 pay 1 gold each. Three cards, 3 gold.'},
  {n:'Steal an Ace',art:'As',g:6,t:'3 gold for the Ace, plus 3 more from whoever threw it away.'},
  {n:'Straight flush',c:'5c 6c 7c 8c 9c',g:11,t:'5 gold for the cards, plus a 6 gold bonus.'},
  {n:'Joker, four at the table',art:'gob',g:15,t:'5 gold from each of your three opponents.'},
  {n:'Four Aces',c:'Ac Ah Ad As',g:17,t:'3 gold an Ace makes 12, plus a 5 gold bonus.'},
  {n:'Royal flush',c:'10c Jc Qc Kc Ac',g:18,t:'11 gold for the cards, plus a 7 gold bonus.'}];
 picks.innerHTML=H.map(h=>`<button aria-pressed="false">${h.n}</button>`).join('');const bs=[...picks.children],sum=$('[data-csum]');let raf;
 const show=(i,fx)=>{const h=H[i];bs.forEach((b,j)=>b.setAttribute('aria-pressed',i==j));
  $('[data-ccards]').innerHTML=h.c?h.c.split(' ').map(pc).join(''):`<img src="${A}${h.art=='gob'?'goblin.webp':'card-ring.webp'}" alt="${h.art=='gob'?'Grinning goblin':'Ring of Death, ace of spades'}" ${h.art=='gob'?'style="box-shadow:none;width:200px"':'style="width:122px"'}>`;
  $('[data-chow]').textContent=h.t;$('[data-cbar]').style.width=h.g+'%';cancelAnimationFrame(raf);
  if(!fx||calm)return sum.textContent=h.g;const t0=performance.now();(function f(t){const k=Math.min(1,Math.max(0,t-t0)/600);sum.textContent=Math.round(h.g*k);if(k<1)raf=requestAnimationFrame(f)})(t0);
  const r=sum.getBoundingClientRect();burst(r.left+r.width/2,r.top+30,h.g)};
 bs.forEach((b,i)=>b.onclick=()=>show(i,true));show(5);
}
const reel=$('[data-reel]');if(reel)reel.innerHTML=TROUPE.map(c=>`<figure><img src="${A}card-${ART[c.k]}.webp" alt="${c.n}, ${full(c.k)}" width="700" height="970" loading="lazy"><figcaption>${c.n}</figcaption></figure>`).join('');

/* sign-up */
$('[data-join]')?.addEventListener('submit',e=>{e.preventDefault();const i=$('input',e.target),m=$('.join-msg',e.target);if(!i.value||!i.checkValidity()){m.textContent='That email does not look right. Check it and try again.';i.setAttribute('aria-invalid','true');i.focus();return}i.removeAttribute('aria-invalid');m.textContent='You are on the list. We will be in touch.';e.target.reset()});

/* sticky bar */
const stick=$('[data-stick]'),mark=$('[data-main-add]')||$('.hero .cta-row');
if(stick&&mark){let past=false,atBuy=false;const up=()=>stick.classList.toggle('on',past&&!atBuy);stick.inert=false;
 new IntersectionObserver(([e])=>{past=!e.isIntersecting&&e.boundingClientRect.top<0;up()}).observe(mark);
 const near=new Set(),io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?near.add(e.target):near.delete(e.target));atBuy=near.size>0;document.body.classList.toggle('busy',atBuy);up()});$$('.offer .buy,.b-bot').forEach(o=>io.observe(o))}

/* ---- motion ---- */
if(window.gsap&&!calm){
 gsap.registerPlugin(ScrollTrigger);
 $$('[data-fan]').forEach(f=>{const im=$$('img',f),sc=f.closest('.scene');
  gsap.from(im,{rotation:0,y:'62%',scale:.7,duration:1.1,stagger:.07,ease:'back.out(1.3)',delay:.15,clearProps:'transform'});
  gsap.from($('.rays',sc),{opacity:0,duration:1.4,delay:.5});
  if(matchMedia('(hover:hover)').matches&&f.closest('.hero')){const fx=gsap.quickTo(f,'x',{duration:.8}),fy=gsap.quickTo(f,'rotation',{duration:.8}),px=gsap.quickTo($('.pot',sc),'x',{duration:.8});gsap.set(f,{transformOrigin:'50% 90%'});
   f.closest('.hero').addEventListener('pointermove',e=>{const k=e.clientX/innerWidth-.5;fx(k*26);fy(k*5);px(k*-12)})}});
 const off=$('.offer-art');if(off)gsap.from($$('img',off),{rotation:0,x:-60,y:90,duration:.9,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:off,start:'top 75%',once:true}});
 $$('.mini').forEach(m=>gsap.from($$('.pc,.stamp',m),{y:-34,opacity:0,rotation:-20,duration:.5,stagger:.08,ease:'back.out(1.6)',scrollTrigger:{trigger:m,start:'top 88%',once:true}}));
}
})();
