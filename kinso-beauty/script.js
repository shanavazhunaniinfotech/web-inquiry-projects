/* KINSO BEAUTY homepage concept. Prices, shipping threshold and terms are placeholders. */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
document.documentElement.classList.add('js');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SHIP=60;
const P={
  m4:{name:'Overnight Face Mask',sub:'4 nights',price:38,img:'images/p-face.webp',nights:4,next:'m8'},
  m8:{name:'Overnight Face Mask',sub:'8 nights',price:68,img:'images/p-face.webp',nights:8,next:'m12'},
  m12:{name:'Overnight Face Mask',sub:'12 nights',price:96,img:'images/p-face.webp',nights:12},
  eye:{name:'Eye Patches',price:28,img:'images/p-eye.webp',reserve:1,why:'For the same nights, on the same gel.'},
  neck:{name:'Neck Patch',price:34,img:'images/p-neck.webp',reserve:1,why:'Picks up where the face mask stops.'},
  brow:{name:'Forehead Patch',price:26,img:'images/p-brow.webp',reserve:1,why:'A single piece for between the brows.'},
  wrap:{name:'Bojagi gift wrap',sub:'Tied by hand in patchwork cloth',price:8,wrap:1,why:'Tied by hand in Korean patchwork cloth.'}
};
const WRAP='<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="100" height="100" fill="#E6D8C6"/><path d="M0 0h38v44H0z" fill="#C9A97F" opacity=".75"/><path d="M38 0h34v28H38z" fill="#5A2A43" opacity=".8"/><path d="M72 0h28v60H72z" fill="#F6F0E6"/><path d="M38 28h34v40H38z" fill="#d8b7ab"/><path d="M0 44h38v56H0z" fill="#EBDCE0"/><path d="M38 68h34v32H38z" fill="#7D5E3B" opacity=".7"/><path d="M72 60h28v40H72z" fill="#b98f8a" opacity=".7"/><g fill="none" stroke="#FCF9F3" stroke-width=".7" stroke-dasharray="2 1.6"><path d="M38 0v100M72 0v100M38 28h34M0 44h38M38 68h34M72 60h28"/></g><path d="M50 52c-14-16-32-12-28-2 3 7 18 6 28 2zm0 0c14-16 32-12 28-2-3 7-18 6-28 2zm0 0c-4 8-10 14-16 18M50 52c4 8 10 14 16 18" fill="#F6F0E6" stroke="#7D5E3B" stroke-width="1"/></svg>';
const pic=p=>p.wrap?WRAP:`<img src="${p.img}" alt="">`;
const dots=n=>Array(n).fill('<i></i>').join('');
$$('[data-n]').forEach(d=>d.innerHTML=dots(+d.dataset.n));

/* ---- hero: move through the night ---- */
const hero=$('#top'),head=$('#head'),night=$('#night'),frames=$$('#frames picture'),slide=$('.slide');
const NOTES=[[0,'Milky, fresh from the pouch'],[100,'Cool and settled on the skin'],[230,'Half milky, half clear'],[380,'Nearly clear'],[500,'Clear. Peel, pat, done.']];
let played=false,raf;
function setNight(m){
  m=Math.max(0,Math.min(540,m)); const t=m/540*4;
  frames.forEach((f,i)=>{if(i)f.style.opacity=Math.max(0,Math.min(1,t-i+1))});
  let r=Math.round(m/15)*15+22*60,h=Math.floor(r/60)%24,mm=r%60,label=`${h%12||12}${mm?':'+String(mm).padStart(2,'0'):''} ${h<12?'AM':'PM'}`;
  $('#hour').textContent=label; night.setAttribute('aria-valuetext',label);
  $('#hourNote').textContent=NOTES.filter(n=>m>=n[0]).pop()[1];
  slide.style.setProperty('--p',m/5.4+'%');
  $('#frames').style.setProperty('--dark',Math.max(0,1-t/3.1));
  const day=t>3.05; hero.dataset.sky=day?'day':'night'; head.dataset.tone=day?'dark':'light';
}
night.addEventListener('input',()=>{cancelAnimationFrame(raf);played=true;setNight(+night.value)});
function play(){
  if(played)return; played=true; let t0;
  const step=ts=>{t0??=ts; const k=Math.min(1,(ts-t0)/6500),e=k<.5?2*k*k:1-(-2*k+2)**2/2; night.value=e*540; setNight(e*540); if(k<1)raf=requestAnimationFrame(step)};
  raf=requestAnimationFrame(step);
}
setNight(0);
Promise.all($$('#frames img').map(i=>i.decode().catch(()=>{}))).then(()=>{ if(calm){night.value=540;setNight(540)} else setTimeout(play,1100) });

/* ---- header, menu, region ---- */
new IntersectionObserver(([e])=>head.classList.toggle('solid',!e.isIntersecting),{rootMargin:'-70px 0px 0px'}).observe(hero);
const burger=$('#burger'),menu=$('#menu');
function toggleMenu(o){menu.hidden=!o;burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.classList.toggle('lock',o);head.classList.toggle('solid',o||hero.getBoundingClientRect().bottom<70)}
burger.onclick=()=>toggleMenu(menu.hidden);
$$('a',menu).forEach(a=>a.addEventListener('click',()=>toggleMenu(false)));
const rBtn=$('#regionBtn'),rPop=$('#regionPop');
const showRegion=o=>{rPop.hidden=!o;rBtn.setAttribute('aria-expanded',o)};
rBtn.onclick=()=>showRegion(rPop.hidden);
document.addEventListener('click',e=>{if(!e.target.closest('.region'))showRegion(false)});
const REG={us:['US $'],uae:['UAE','the UAE'],ksa:['KSA','Saudi Arabia']};
$$('[data-region]').forEach(b=>b.onclick=()=>{
  const k=b.dataset.region; $$('[data-region]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $('#regionNow').textContent=REG[k][0]; $(`#listForm [value=${k}]`).checked=true; showRegion(false); rBtn.focus();
  $('#announce').innerHTML=k==='us'?'<p>Free US shipping over $60</p>':`<p>KINSO opens in ${REG[k][1]} next. <a href="#list">Join the list</a></p>`;
});

/* ---- product panel ---- */
const stage=$('#stage');
$$('.thumbs button').forEach(b=>b.onclick=()=>{
  $$('.thumbs button').forEach(x=>x.setAttribute('aria-pressed',x===b)); stage.style.opacity=0;
  setTimeout(()=>{stage.src=b.dataset.src;stage.alt=b.dataset.alt;$('#stageNote').textContent=b.dataset.note;stage.style.opacity=1},200);
});
const tier=()=>$('[name=tier]:checked').value;
function syncTier(){const p=P[tier()];$('#addMask').textContent=`Add to bag, $${p.price}`;$('#stickyAdd').textContent=`Add, $${p.price}`;$('#stickyTier').textContent=p.sub;
  $('#shipNote').textContent=p.price>=SHIP?'This order ships free in the US.':`Add $${SHIP-p.price} more and US shipping is free.`}
$$('[name=tier]').forEach(r=>r.addEventListener('change',syncTier)); syncTier();
$('#addMask').onclick=()=>add(tier()); $('#stickyAdd').onclick=()=>add(tier());
$$('[data-add]').forEach(b=>b.onclick=()=>add(b.dataset.add));

const sticky=$('#sticky'); let past=false,nearEnd=false,inColl=false;
const syncSticky=()=>{const o=past&&!nearEnd&&!inColl;sticky.classList.toggle('on',o);sticky.inert=!o;sticky.setAttribute('aria-hidden',!o)};
new IntersectionObserver(([e])=>{past=!e.isIntersecting&&e.boundingClientRect.top<0;syncSticky()}).observe($('#addMask'));
new IntersectionObserver(([e])=>{nearEnd=e.isIntersecting||e.boundingClientRect.top<0;syncSticky()}).observe($('#list'));

new IntersectionObserver(([e])=>{inColl=e.isIntersecting;syncSticky()},{rootMargin:'-30% 0px -10%'}).observe($('#collection'));

/* ---- gel, ritual ---- */
$$('#trio article').forEach(a=>$('button',a).onclick=()=>$$('#trio article').forEach(x=>{const o=x===a;x.classList.toggle('on',o);$('button',x).setAttribute('aria-expanded',o)}));
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.disconnect()}}),{threshold:.4}).observe($('.bars'));

/* ---- side cart ---- */
const cart=$('#cart'),veil=$('#veil'); let bag={},opener;
const due=k=>P[k].reserve?0:P[k].price;
const subtotal=()=>Object.entries(bag).reduce((s,[k,q])=>s+due(k)*q,0);
function openBag(){opener=document.activeElement;cart.inert=false;cart.classList.add('on');veil.classList.add('on');document.body.classList.add('lock');$('#closeBag').focus()}
function closeBag(){cart.classList.remove('on');veil.classList.remove('on');cart.inert=true;document.body.classList.remove('lock');opener?.focus?.()}
$$('[data-open-bag]').forEach(b=>b.onclick=openBag); $('#closeBag').onclick=closeBag; veil.onclick=closeBag;
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(cart.classList.contains('on'))closeBag();else if(!menu.hidden){toggleMenu(false);burger.focus()}else if(!rPop.hidden){showRegion(false);rBtn.focus()}}
  if(e.key==='Tab'&&cart.classList.contains('on')){const f=$$('button,a[href],input',cart).filter(x=>x.offsetParent),a=f[0],z=f.at(-1);
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
});
function add(k,open=true){ if((P[k].reserve||P[k].wrap)&&bag[k]){/* one each */} else bag[k]=(bag[k]||0)+1; draw(); if(open&&!cart.classList.contains('on'))openBag(); }
function moon(sub){
  const k=Math.min(1,sub/SHIP),msg=k>=1?'<b>Full moon.</b> US shipping is free.':`<b>$${SHIP-sub} to a full moon</b> and free US shipping.`;
  return `<div class="moon"><svg viewBox="0 0 60 60" aria-hidden="true"><defs><clipPath id="mc"><circle cx="30" cy="30" r="25"/></clipPath></defs><circle cx="30" cy="30" r="25" fill="#F6EEDF"/><path d="M5 30h50" stroke="#d9c8b2" stroke-width="1"/><g clip-path="url(#mc)"><circle class="shade" cx="30" cy="30" r="26" fill="#4a352b" style="transform:translateX(${-k*53}px)"/></g><circle cx="30" cy="30" r="25" fill="none" stroke="#C9A97F" stroke-width=".8"/></svg><p>${msg}</p></div>`;
}
function draw(){
  const keys=Object.keys(bag),sub=subtotal(),n=keys.reduce((s,k)=>s+bag[k],0),body=$('#cartBody'),foot=$('#cartFoot'),c=$('#count');
  c.hidden=!n;c.textContent=n;$('.bag').setAttribute('aria-label',`Open bag, ${n} item${n===1?'':'s'}`);
  const prev=$('.shade',body)?.style.transform;
  if(!n){
    body.innerHTML=moon(0)+'<div class="empty"><h3>Nothing for tonight yet</h3><p>Start with four nights and see how it feels.</p><button class="btn" data-do="add" data-k="m4">Add 4 nights, $38</button></div>';foot.hidden=true;return;
  }
  foot.hidden=false;
  let h=moon(sub);
  keys.forEach(k=>{const p=P[k];h+=`<div class="line">${p.wrap?`<div style="width:86px;height:98px">${WRAP.replace('<svg','<svg width="86" height="98"')}</div>`:pic(p)}<div><h3>${p.name}</h3><small>${p.reserve?`Reserved. $${p.price} when it ships`:p.sub}</small><div class="qty">${p.reserve||p.wrap?'':`<div class="step"><button data-do="dec" data-k="${k}" aria-label="One less, ${p.name} ${p.sub}">−</button><span>${bag[k]}</span><button data-do="add" data-k="${k}" aria-label="One more, ${p.name} ${p.sub}">+</button></div>`}<button class="rm" data-do="rm" data-k="${k}" aria-label="Remove ${p.name}">Remove</button></div></div><div class="price">${p.reserve?'$0':'$'+p.price*bag[k]}</div></div>`});
  const m=keys.find(k=>P[k].next&&bag[k]===1);
  if(m){const a=P[m],b=P[a.next];h+=`<button class="up" data-do="swap" data-k="${m}"><span class="dots">${dots(b.nights)}</span><span><b>Make it ${b.nights} nights</b><small>$${b.price-a.price} more, down to $${(b.price/b.nights).toFixed(2).replace('.00','')} a night</small></span><u>Upgrade</u></button>`}
  const hasMask=keys.some(k=>P[k].nights),order=(hasMask?['eye','wrap','neck','brow']:['m4','eye','neck','brow']).filter(k=>!bag[k]).slice(0,2);
  if(order.length)h+=`<div class="also"><h3>${hasMask?'Goes with your mask':'Start with the mask'}</h3><div class="row">${order.map(k=>{const p=P[k];return `<div class="cardlet"><div class="pic">${pic(p)}</div><div><b>${p.name}</b><small>${p.why||'4 nights, ready to ship.'}</small><button class="btn ${p.reserve?'ghost':''}" data-do="add" data-k="${k}">${p.reserve?'Reserve for $0':'Add, $'+p.price}</button></div></div>`}).join('')}</div></div>`;
  body.innerHTML=h;
  const s=$('.shade',body); if(prev&&prev!==s.style.transform){const to=s.style.transform;s.style.transform=prev;s.getBoundingClientRect();s.style.transform=to}
  const later=keys.reduce((t,k)=>t+(P[k].reserve?P[k].price*bag[k]:0),0);
  foot.innerHTML=`${later?`<div class="sum"><span>Pay later, when reserved items ship</span><span>$${later}</span></div>`:''}<div class="sum total"><span>Due today</span><span>$${sub}</span></div><button class="btn wide" data-do="pay">${sub?'Check out':'Confirm reservation'}</button><p class="fine">Taxes and shipping are worked out at checkout.</p>`;
}
cart.addEventListener('click',e=>{
  const b=e.target.closest('[data-do]');if(!b)return;const{do:d,k}=b.dataset;
  if(d==='pay')return toast('This is a design preview. Checkout runs on Shopify.');
  if(d==='add')add(k,false);
  if(d==='dec'){if(--bag[k]<1)delete bag[k]} if(d==='rm')delete bag[k];
  if(d==='swap'){const nx=P[k].next,out={};for(const x in bag){const y=x===k?nx:x;out[y]=(out[y]||0)+bag[x]}bag=out}
  draw(); ($(`[data-do="${d}"][data-k="${k}"]`,cart)||$('#closeBag')).focus({preventScroll:true});
});
draw();
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3200)}

/* ---- list ---- */
$('#listForm').addEventListener('submit',e=>{
  e.preventDefault();const i=$('#email'),ok=i.value.trim()&&i.validity.valid,w=$('[name=where]:checked').value;
  i.setAttribute('aria-invalid',!ok);
  $('#listMsg').textContent=ok?(w==='us'?'You are on the list. We will write when the next patch lands.':`You are on the list. We will write when KINSO opens in ${REG[w][1]}.`):'Please enter a full email address, like name@example.com.';
  if(ok)i.value='';else i.focus();
});
