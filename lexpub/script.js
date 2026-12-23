/* ---- EDIT HERE ----
   PAYMENT_LINK: paste the payment link (Stripe, PayPal...). Empty = preview message.
   A plain payment link has a fixed price. To charge the exact cart total, use a checkout that accepts it. */
const PAYMENT_LINK = '';
const SET_OFF = 0.10;
const PRODUCTS = [
  {id:'bottle',word:'Sip',name:'The Flask',bg:'#cde86b',h:1,line:'Cold all day. Hot till lunch.',text:'A steel flask with a soft matte finish that feels good in the hand and fits a bag pocket.',
   specs:['Steel, double wall','Leakproof screw lid','Fits most cup holders'],colors:[['forest','Forest green'],['clay','Clay orange'],['ink','Ink blue']],opt:'Size',opts:[['500 ml',32],['750 ml',38]]},
  {id:'phones',word:'Hear',name:'The Headphones',bg:'#ff7a3d',h:.72,line:'Your music, minus the bus.',text:'Over-ear headphones with deep cushions, made to stay comfortable from the first call to the last song.',
   specs:['Wireless, 30 hour battery','Noise cancelling','Folds flat to travel'],colors:[['black','Black'],['cream','Cream'],['moss','Moss green']],opt:'Pack',opts:[['Standard',129],['With hard case',148]]},
  {id:'pack',word:'Carry',name:'The Backpack',bg:'#f6b6cf',h:.92,line:'Looks better every year.',text:'A full leather backpack with one big main space, a front pocket and two side pockets.',
   specs:['Full grain leather','Fits a 15 inch laptop','Side pocket fits The Flask'],colors:[['berry','Berry'],['tan','Tan'],['navy','Navy']],opt:'Size',opts:[['16 litre',98],['22 litre',118]]},
  {id:'shades',word:'See',name:'The Shades',bg:'#8cc8f0',h:.3,line:'Sunny side, sorted.',text:'Light round frames in a warm gold tone, with tinted lenses that take the edge off a bright day.',
   specs:['Metal frame','UV400 lenses','Soft pouch included'],colors:[['green','Green lens'],['amber','Amber lens'],['smoke','Smoke lens']],opt:'Fit',opts:[['Regular',64],['Wide',64]]}
];

const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const P=Object.fromEntries(PRODUCTS.map(p=>[p.id,p])),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const money=n=>'$'+(Number.isInteger(n)?n:n.toFixed(2));
const pick=Object.fromEntries(PRODUCTS.map(p=>[p.id,{c:0,o:0}]));
const img=(id,c)=>`img/${id}-${P[id].colors[c][0]}.webp`;
const alt=(id,c)=>`${P[id].name} in ${P[id].colors[c][1].toLowerCase()}`;
let cart=[];try{cart=(JSON.parse(localStorage.getItem('lexpub-cart'))||[]).filter(i=>P[i.id]&&P[i.id].colors[i.c]&&P[i.id].opts[i.o]&&i.q>0)}catch(e){}

const sel=(id,k,where,val)=>{const p=P[id],L=k=='c'?p.colors.map(x=>x[1]):p.opts.map(x=>x[0]+(p.opts.some(y=>y[1]!=p.opts[0][1])?`, ${money(x[1])}`:'')),lab=k=='c'?(id=='shades'?'Lens':'Color'):p.opt;
  return `<label class="sel"><span>${lab}</span><select data-${where}="${id}" data-k="${k}" aria-label="${p.name}: ${lab}">${L.map((t,i)=>`<option value="${i}"${i==val?' selected':''}>${t}</option>`).join('')}</select></label>`};
const buy=id=>`<div class="buy">${sel(id,'c','pick',0)}${sel(id,'o','pick',0)}<button class="btn" type="button" data-add="${id}">Add to cart <b data-price="${id}"></b></button></div>`;

/* hero panels */
$('[data-panels]').innerHTML=PRODUCTS.map((p,i)=>`<article class="panel${i?'':' on'}" data-panel="${p.id}" style="--bg:${p.bg};--h:${p.h}">
  <span class="word" aria-hidden="true">${p.word}</span><div class="pic"><img data-img="${p.id}" src="${img(p.id,0)}" alt="${alt(p.id,0)}"></div>
  <button class="opener" type="button" aria-expanded="${!i}" aria-controls="c-${p.id}"><strong>${p.name}</strong><span>from ${money(p.opts[0][1])}</span></button>
  <div class="ctrl" id="c-${p.id}">${buy(p.id)}</div></article>`).join('');
/* detail stack */
$('[data-stack]').innerHTML=PRODUCTS.map(p=>`<article class="card" id="d-${p.id}" style="--bg:${p.bg};--h:${p.h}"><div class="txt"><h2>${p.line}</h2><p>${p.text}</p><ul>${p.specs.map(s=>`<li>${s}</li>`).join('')}</ul></div>
  <div class="big"><img data-img="${p.id}" data-spin src="${img(p.id,0)}" alt="${alt(p.id,0)}" loading="lazy"></div><div class="side"><h3>${p.name}</h3>${buy(p.id)}</div></article>`).join('');
/* set shelf */
$('[data-shelf]').innerHTML=PRODUCTS.map(p=>`<div class="spot" style="--bg:${p.bg};--h:${p.h}"><div class="stand"><img data-img="${p.id}" src="${img(p.id,0)}" alt="${alt(p.id,0)}" loading="lazy"></div><div class="block"><strong>${p.name}</strong>${sel(p.id,'c','pick',0)}</div></div>`).join('');

const paint=()=>{PRODUCTS.forEach(p=>{const s=pick[p.id];$$(`[data-img="${p.id}"]`).forEach(m=>{const u=img(p.id,s.c);if(m.getAttribute('src')!=u){m.src=u;m.alt=alt(p.id,s.c);if(!calm)m.animate([{scale:.94},{scale:1}],{duration:420,easing:'cubic-bezier(.2,1.6,.4,1)'})}});
   $$(`[data-price="${p.id}"]`).forEach(b=>b.textContent=money(p.opts[s.o][1]));$$(`[data-pick="${p.id}"]`).forEach(e=>e.value=s[e.dataset.k])});
  const t=PRODUCTS.reduce((a,p)=>a+p.opts[pick[p.id].o][1],0);$('[data-setold]').textContent=money(t);$('[data-setnew]').textContent=money(t*(1-SET_OFF));$('[data-setsave]').textContent=`You save ${money(t*SET_OFF)}`};

/* panel opening */
const panels=$$('.panel');let timer;
const open=a=>{if(a.classList.contains('on'))return;panels.forEach(x=>{const y=x==a;x.classList.toggle('on',y);$('.opener',x).setAttribute('aria-expanded',y)})};
panels.forEach(a=>{$('.opener',a).addEventListener('click',()=>open(a));a.addEventListener('click',()=>open(a));
  if(fine){a.addEventListener('pointerenter',()=>{clearTimeout(timer);timer=setTimeout(()=>{if(innerWidth>900&&!(document.activeElement.tagName=='SELECT'&&document.activeElement.closest('.panel.on')))open(a)},110)});
    a.addEventListener('pointerleave',()=>clearTimeout(timer));
    if(!calm)a.addEventListener('pointermove',e=>{const r=a.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;a.style.setProperty('--tx',x*16+'px');a.style.setProperty('--ty',y*10+'px');a.style.setProperty('--tr',x*5+'deg')})}});
let byPointer=false;addEventListener('pointerdown',()=>byPointer=true,true);addEventListener('keydown',()=>byPointer=false,true);

/* cart */
const D=$('[data-cart]'),live=$('[data-live]');
const calc=()=>{const sub=cart.reduce((a,i)=>a+P[i.id].opts[i.o][1]*i.q,0),missing=PRODUCTS.filter(p=>!cart.some(i=>i.id==p.id)),off=missing.length?0:sub*SET_OFF;return{sub,missing,off,total:sub-off,n:cart.reduce((a,i)=>a+i.q,0)}};
const put=(id,c,o,q=1)=>{const e=cart.find(i=>i.id==id&&i.c==c&&i.o==o);e?e.q=Math.min(20,e.q+q):cart.push({id,c,o,q})};
let undo=null;
const draw=()=>{try{localStorage.setItem('lexpub-cart',JSON.stringify(cart))}catch(e){}
  const t=calc(),left=t.missing.length;$('[data-count]').textContent=t.n;$('.cartbtn').setAttribute('aria-label',`Open cart, ${t.n} item${t.n==1?'':'s'}`);$('.mbar').hidden=!t.n;$('[data-mtotal]').textContent=money(t.total);
  $('[data-goal]').textContent=!left?'You have all four. 10% is off your order.':left==4?'Collect all four and get 10% off.':`Add ${left==1?t.missing[0].name:left+' more'} to complete the set and get 10% off.`;
  $('[data-slots]').innerHTML=PRODUCTS.map(p=>{const i=cart.find(x=>x.id==p.id);return `<span class="slot${i?' in':''}" style="--bg:${p.bg}"><img src="${img(p.id,i?i.c:0)}" alt="${p.name}: ${i?'in your cart':'not added yet'}"></span>`}).join('');
  $('[data-items]').innerHTML=(cart.length?'<ul class="items">'+cart.map((i,n)=>{const p=P[i.id];return `<li style="--bg:${p.bg}"><span class="th"><img src="${img(i.id,i.c)}" alt=""></span><div class="inf"><div class="r"><strong>${p.name}</strong><b>${money(p.opts[i.o][1]*i.q)}</b></div><div class="two">${sel(i.id,'c','line',i.c)}${sel(i.id,'o','line',i.o)}</div><div class="r"><span class="qty"><button type="button" data-q="-1" data-n="${n}" aria-label="One less ${p.name}">−</button><i>${i.q}</i><button type="button" data-q="1" data-n="${n}" aria-label="One more ${p.name}">+</button></span><button type="button" class="link" data-rm="${n}" aria-label="Remove ${p.name}">Remove</button></div></div></li>`}).join('')+'</ul>':'<p class="empty">Your cart is empty. Start with any of these.</p>')+(undo?`<p class="undo">${P[undo.item.id].name} removed. <button type="button" class="link" data-undo>Undo</button></p>`:'');
  $$('[data-line]').forEach((e,k)=>e.dataset.n=k>>1);
  $('[data-more]').innerHTML=left?`<h3>${cart.length?'Goes well with your order':'The four new products'}</h3><ul class="more">${t.missing.map(p=>`<li style="--bg:${p.bg}"><span class="th"><img data-mimg="${p.id}" src="${img(p.id,pick[p.id].c)}" alt=""></span><strong>${p.name}</strong>${sel(p.id,'c','up',pick[p.id].c)}<button type="button" class="btn sm" data-up="${p.id}">Add <b>${money(p.opts[pick[p.id].o][1])}</b></button></li>`).join('')}</ul>`:'';
  $('[data-foot]').innerHTML=cart.length?`${t.off?`<p class="r"><span>All four, 10% off</span><b>−${money(t.off)}</b></p>`:''}<p class="r tot"><span>Total</span><b>${money(t.total)}</b></p><button class="btn" type="button" data-checkout>Go to payment</button><p class="tiny">Shipping is added on the payment page.</p>`:'<button class="btn" type="button" data-close>Keep looking</button>'};
const show=()=>{if(!D.open){D.showModal();$('#h-cart').focus({preventScroll:true});document.documentElement.classList.add('lock')}};
const shut=()=>{if(!D.open)return;if(calm)return D.close();D.classList.add('bye');setTimeout(()=>{D.classList.remove('bye');D.close()},260)};
D.addEventListener('close',()=>{undo=null;document.documentElement.classList.remove('lock')});D.addEventListener('cancel',e=>{e.preventDefault();shut()});
const fly=(id,from)=>{if(calm||!from)return Promise.resolve();const a=from.getBoundingClientRect(),b=$('.cartbtn').getBoundingClientRect();if(a.bottom<0||a.top>innerHeight)return Promise.resolve();const m=from.cloneNode();m.className='fly';m.removeAttribute('data-img');m.style.cssText=`left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;document.body.append(m);
  const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2;return m.animate([{transform:'none'},{transform:`translate(${dx*.45}px,${dy*.7-40}px) scale(.5) rotate(-12deg)`,offset:.55},{transform:`translate(${dx}px,${dy}px) scale(.05) rotate(10deg)`}],{duration:560,easing:'cubic-bezier(.5,0,.3,1)'}).finished.catch(()=>{}).then(()=>m.remove())};

document.addEventListener('change',e=>{const s=e.target,d=s.dataset;if(d.pick){pick[d.pick][d.k]=+s.value;paint();if(byPointer)s.blur()}
  else if(d.up){pick[d.up].c=+s.value;$(`[data-mimg="${d.up}"]`).src=img(d.up,+s.value);paint()}
  else if(d.line){const i=cart[d.n];cart.splice(d.n,1);const o={...i,[d.k]:+s.value},m=cart.find(x=>x.id==o.id&&x.c==o.c&&x.o==o.o);m?m.q=Math.min(20,m.q+o.q):cart.splice(d.n,0,o);undo=null;draw();const f=$$(`[data-line="${o.id}"][data-k="${d.k}"]`)[0];f&&f.focus()}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(e.target==D)return shut();if(!b)return;const d=b.dataset;
  if('open'in d)show();else if('close'in d)shut();
  else if(d.add){const s=pick[d.add];put(d.add,s.c,s.o);undo=null;live.textContent=P[d.add].name+' added to cart';fly(d.add,$(`[data-img="${d.add}"]`,b.closest('article'))).then(()=>{draw();show()})}
  else if('addset'in d){PRODUCTS.forEach(p=>put(p.id,pick[p.id].c,pick[p.id].o));undo=null;Promise.all($$('.spot img').map((m,i)=>fly(PRODUCTS[i].id,m))).then(()=>{draw();show()})}
  else if(d.up){const s=pick[d.up];put(d.up,s.c,s.o);undo=null;draw();live.textContent=P[d.up].name+' added to cart';$('#h-cart').focus({preventScroll:true})}
  else if(d.q){const i=cart[d.n];if(i.q+ +d.q<1){undo={item:i,n:+d.n};cart.splice(d.n,1)}else i.q=Math.min(20,i.q+ +d.q);draw();($(`[data-q="${d.q}"][data-n="${d.n}"]`)||$('#h-cart')).focus()}
  else if(d.rm){undo={item:cart[d.rm],n:+d.rm};cart.splice(d.rm,1);draw();$('[data-undo]').focus()}
  else if('undo'in d){cart.splice(undo.n,0,undo.item);undo=null;draw();$('#h-cart').focus()}
  else if('checkout'in d){if(PAYMENT_LINK)location.href=PAYMENT_LINK;else{const t=calc();$('[data-sum]').innerHTML=cart.map(i=>`<li><span>${i.q} × ${P[i.id].name}, ${P[i.id].colors[i.c][1]}, ${P[i.id].opts[i.o][0]}</span></li>`).join('')+`<li><strong>Total ${money(t.total)}</strong></li>`;$('[data-pay]').showModal()}}
  else if('payclose'in d)$('[data-pay]').close();
  else if('why'in d)notes(!document.body.classList.contains('notes'))});
const notes=v=>{document.body.classList.toggle('notes',v);const b=$('[data-why]');b.setAttribute('aria-pressed',v);b.textContent=v?'Hide notes':'Why this layout?'};
if(new URLSearchParams(location.search).get('notes')=='1')notes(true);
$('[data-mail]').addEventListener('submit',e=>{e.preventDefault();const i=$('#em'),m=$('[data-msg]');if(!i.checkValidity()){m.textContent='Please check your email address.';i.focus()}else{m.textContent='Thank you. This is a preview, so nothing was sent.';e.target.reset()}});

/* products turn a little as their card scrolls past */
if(!calm){const S=$$('[data-spin]');let tick=0;const f=()=>{tick=0;S.forEach(m=>{const r=m.closest('.card').getBoundingClientRect();if(r.top>innerHeight||r.bottom<0)return;const t=Math.max(-1,Math.min(1,r.top/innerHeight));m.style.transform=`translateY(${t*18}%) rotate(${t*16-3}deg)`})};addEventListener('scroll',()=>{tick||(tick=requestAnimationFrame(f))},{passive:true});f()}
paint();draw();
