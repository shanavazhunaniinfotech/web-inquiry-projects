(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],A='assets/',m=n=>'$'+n.toLocaleString('en-US');
const P='<i>p</i>';
// Products, prices and stock as listed on solarpivotpower.com, 26 Dec 2026
const X={
 r160:{t:P+'SolBot R2 with 160W foldable panel',p:399,w:549,i:'r2'},
 r200:{t:P+'SolBot R2 with 200W flexible panel',p:499,w:599,i:'r2-200'},
 r0:{t:P+'SolBot R2, robot only',p:299,w:349,i:'r2-back',out:1},
 s160:{t:P+'SolStand with 160W foldable panel',p:159,w:349,i:'stand'},
 s200:{t:P+'SolStand with 200W flexible panel',p:199,w:399,i:'stand-200'},
 s0:{t:P+'SolStand, stand only',p:99,w:149,i:'stand',out:1},
 pk:{t:P+'SolPack',p:25,w:49,i:'pack'},
 pkw:{t:P+'SolPack with window mount',p:49,w:75,i:'pack'},
 b220:{t:'220W bifacial panel and '+P+'SolBot R2',p:349,w:499,i:'p220',pre:1},
 b400:{t:'400W kit with two '+P+'SolBot R2 trackers',p:799,w:1499,i:'t400s'},
 kit:{t:'Ultimate Camping Solar Cable Kit',p:99,w:149,i:'kit'},
 c50:{t:'50ft 10AWG extension cable',p:65,w:75,i:'cable'},
 stk:{t:'Solar Stakes, 4-pack',p:14.99,w:24.99,i:'stakes'}};
const price=n=>Number.isInteger(n)?m(n):'$'+n.toFixed(2);
const stock=x=>x.pre?'<span class="st pre">Pre-order, ships from Feb 2027</span>':x.out?'<span class="st out">Sold out right now</span>':'<span class="st">In stock</span>';
const pl=x=>`<div class="pl"><span class="price">${price(x.p)}<s>${price(x.w)}</s></span>${stock(x)}</div>`;
const buy=k=>X[k].out?`<button class="btn line" data-ask="${k}">Ask when it's back</button>`:`<button class="btn" data-add="${k}">${X[k].pre?'Pre-order':'Add to cart'}</button>`;
/* cards */
const C=[{n:P+'SolBot R2',w:'Follows the sun by itself',v:[['r160','160W panel'],['r200','200W panel'],['r0','Robot only']],l:['Turns east to west all day, then resets','All-metal gearbox, 75% more torque','Carries panels up to 250W','5-year warranty on the tracker']},
{n:P+'SolStand',w:'Fixed angle, easy to scale',v:[['s160','160W panel'],['s200','200W panel'],['s0','Stand only']],l:['No motor, no app','Adjustable tilt and built-in compass','Link several for a bigger array']},
{n:P+'SolPack',w:'Small devices, day and night',v:[['pk','Wall and ground'],['pkw','Window mount']],l:['5W panel with 8000mAh battery inside','IP65 weatherproof','For cameras, phones and trackers']}];
$('#cards').innerHTML=C.map((c,i)=>`<article class="card"><div class="pi"><img src="${A+X[c.v[0][0]].i}.webp" alt="${c.n.replace(/<.*?>/g,'')}" loading="lazy"></div><h3>${c.n}</h3><p class="why">${c.w}</p><ul>${c.l.map(x=>`<li>${x}</li>`).join('')}</ul><div class="buy"><fieldset class="vs"><legend class="skip">Option</legend>${c.v.map((v,j)=>`<label><input type="radio" name="v${i}" value="${v[0]}" ${j?'':'checked'}><span>${v[1]}</span></label>`).join('')}</fieldset><div class="bx">${pl(X[c.v[0][0]])+buy(c.v[0][0])}</div></div></article>`).join('');
$$('.card').forEach(c=>c.addEventListener('change',e=>{const k=e.target.value;$('.bx',c).innerHTML=pl(X[k])+buy(k);$('.pi img',c).src=A+X[k].i+'.webp'}));
$('#kits').innerHTML=[['b220','p220','The newest panel, on the tracker. It also catches light bounced off the ground behind it. US addresses only.'],['b400','t400s','Two trackers, two 200W panels, two '+P+'SolPacks to run them, and all the cables to reach your power station.'],['kit','kit','Park in the shade and keep panels in the sun. Long cables, a parallel pair and a 5-in-1 power station plug.','c']].map(k=>`<article class="kit"><div class="pi ${k[3]||''}"><img src="${A+k[1]}.webp" alt="" loading="lazy"></div><h3>${X[k[0]].t}</h3><p>${k[2]}</p><div class="buy">${pl(X[k[0]])+buy(k[0])}</div></article>`).join('');
/* demo */
const sun=$('#sun'),stage=$('#stage');let scene,auto=0,touched=0;
function sunUI(){const h=+sun.value,r=h*Math.PI/180,flat=Math.acos(Math.cos(r)*Math.cos(Math.PI/6))*180/Math.PI;$('#ta').textContent='0°';$('#tb').textContent=Math.round(flat)+'°';let t=Math.round((12+h/15)*4)/4,H=Math.floor(t),M=(t-H)*60;const s=`${(H+11)%12+1}:${String(M).padStart(2,'0')} ${H<12?'am':'pm'}`;$('#clock').textContent=s;sun.setAttribute('aria-valuetext',`${s}. Tracker 0 degrees off the sun, flat panel ${Math.round(flat)} degrees off`);scene&&scene.set(h)}
sun.addEventListener('input',()=>{touched=1;sunUI()});sunUI();
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();import('./scene.js').then(s=>{scene=s.mount(stage);scene.set(+sun.value,1);if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 let vis=0,dir=1,v=+sun.value,last=0;const step=t=>{auto=0;if(touched||!vis)return;const d=last?Math.min(50,t-last):16;last=t;v+=dir*d*.011;if(v>68)dir=-1;if(v<-64)dir=1;sun.value=v;sunUI();auto=requestAnimationFrame(step)};
 new IntersectionObserver(x=>{vis=x[0].isIntersecting;last=0;if(vis&&!auto&&!touched)auto=requestAnimationFrame(step)},{threshold:.3}).observe(stage)}).catch(()=>{stage.style.background='center/cover url(assets/duo.webp)'})},{rootMargin:'500px'}).observe(stage);
/* finder */
const Q=[['use','Where will you use it?',[['camp','Camping or van','Weekends and road trips'],['rv','RV','Parked up for days'],['cabin','Off-grid cabin','Running most of the time'],['home','Home backup','Ready for outages'],['small','A camera or phone','One small device']]],
['panel','Do you already own a portable panel?',[['no','No, I need one',''],['yes','Yes, 100W to 250W','We\'ll fit the mount to it']]],
['aim','Who should move the panel?',[['auto','It should move itself','More energy, nothing to do'],['fixed','A fixed angle is fine','Lower cost, no motor']]],
['st','Which power station do you have?',['Jackery','EcoFlow','Bluetti','Anker','Pecron','Another brand','None yet'].map(x=>[x,x,''])]];
let a={},si=0;const F=$('#fcard');
function rec(){if(a.use==='small')return['pk','A small solar panel with its own battery, so your device keeps charging after dark. Wall and ground mounts are in the box.'];const big=a.use==='cabin'||a.use==='home';
 if(a.panel==='yes')return a.aim==='auto'?['r0','Keep your own panel and add the robot. It carries panels from 100W to 250W, up to 55 inches long.']:['s0','Keep your own panel and add the stand. Set the tilt once and it holds the best fixed angle.'];
 if(a.aim==='auto')return big?['b400','Two trackers for places that use power all day. Every cable to reach your power station is included.']:a.use==='rv'?['r200','The larger flexible panel suits longer stays, and the robot follows the sun while you\'re out.']:['r160','The panel folds down and weighs about 8 lb. Set it up, go for a hike, come back to a charged battery.'];
 return big||a.use==='rv'?['s200','More watts for the money. Start with one, then link more stands as your needs grow.']:['s160','Light, simple and no app. Point it south at the best tilt and you\'re done.']}
function fr(focus){const s=Q[si];if(!s||(a.use==='small'&&si>0))return result(focus);F.innerHTML=`<div class="prog" role="img" aria-label="Question ${si+1} of 4">${Q.map((_,i)=>`<i class="${i<=si?'on':''}"></i>`).join('')}</div><h3 tabindex="-1">${s[1]}</h3><div class="opts">${s[2].map(o=>`<button data-o="${o[0]}"><b>${o[1]}</b>${o[2]?`<small>${o[2]}</small>`:''}</button>`).join('')}</div>${si?'<button class="back">Back</button>':''}`;focus&&$('h3',F).focus({preventScroll:true})}
function result(focus){const[k,w]=rec(),x=X[k];const st=a.st&&!/None|Another/.test(a.st)?`We make a cable that fits ${a.st}. We'll check your model's voltage limit too.`:a.st==='None yet'?'You\'ll also need a power station. We can suggest a Pecron model to match.':'';
 F.innerHTML=`<div class="res"><img src="${A+x.i}.webp" alt=""><div><h3 tabindex="-1">${x.t}</h3><p>${w}</p><p>${st}</p>${pl(x)}<div class="row">${buy(k)}</div></div></div><div class="chk"><h4>${x.out?'Get an email when it\'s back':'Want us to check it first?'}</h4><form novalidate><label>Name<input name="name" autocomplete="name"></label><label>Email<input name="email" type="email" autocomplete="email"></label><button class="btn">${x.out?'Tell me':'Check my setup'}</button></form><p class="err" role="alert"></p></div><button class="back">Start again</button>`;focus&&$('h3',F).focus({preventScroll:true})}
F.addEventListener('click',e=>{const o=e.target.closest('[data-o]');if(o){a[Q[si][0]]=o.dataset.o;si++;fr(1)}else if(e.target.closest('.back')){if(si>=Q.length||a.use==='small'){a={};si=0}else si--;fr(1)}});fr();
/* forms: preview only, nothing is sent */
const ok=f=>{const n=f.elements.name,e=f.elements.email,b1=!n.value.trim(),b2=!/^\S+@\S+\.\S+$/.test(e.value);n.classList.toggle('bad',b1);e.classList.toggle('bad',b2);n.setAttribute('aria-invalid',b1);e.setAttribute('aria-invalid',b2);const er=f.closest('.chk')?$('.err',f.closest('.chk')):$('.err',f);er.textContent=b1?'Please add your name.':b2?'Please enter an email address we can reply to.':'';(b1?n:b2?e:{focus(){}}).focus();return!b1&&!b2};
const done=(el,n)=>{el.innerHTML='<div class="done" tabindex="-1"><b></b><p>This is a design preview, so nothing was sent. On the live site this goes to the sales inbox with your answers attached.</p></div>';$('b',el).textContent=`Thanks, ${n}. Your request is ready.`;$('.done',el).focus()};
F.addEventListener('submit',e=>{e.preventDefault();if(ok(e.target))done($('.chk',F),e.target.elements.name.value.trim())});
$('#qf').addEventListener('submit',e=>{e.preventDefault();if(ok(e.target))done(e.target,e.target.elements.name.value.trim())});
/* voltage */
const V=[['160W foldable panel',21.62],['200W flexible panel',29.4],['220W bifacial panel',42]];
function volt(){const v=+$('#v').value;$('#vo').textContent=v+' V';$('#vl').innerHTML=V.map(([n,o])=>{const c=v>=o*1.15?['ok','Fits']:v>=o?['mid','Tight, ask us']:['no','Too high'];return`<li><b>${n}</b><small>${o} V open circuit</small><strong class="${c[0]}">${c[1]}</strong></li>`}).join('')}
$('#v').addEventListener('input',volt);volt();
/* array */
$('#viz').innerHTML='<i></i>'.repeat(10);
function arr(){const n=+$('#n').value,mt=$('[name=mt]:checked').value,w=+$('[name=pw]:checked').value,k=(mt==='bot'?'r':'s')+w;$('#no').textContent=n;$('#aw').textContent=(n*w).toLocaleString()+'W';$('#ap').textContent=m(n*X[k].p);$$('#viz i').forEach((e,i)=>e.classList.toggle('on',i<n));const t=$('#qf [name=topic]');if(t)$('#incl').hidden=t.selectedIndex!==0,$('#incl').textContent=`Included: ${n} × ${w}W panels on ${mt==='bot'?'trackers':'fixed stands'}, ${n*w}W in total.`}
$('.ab').addEventListener('input',arr);$('#qf').addEventListener('change',arr);arr();
/* cart */
const cart={};let lastF;const root=document.documentElement,ce=$('.cart');
const why={c50:'Keep the panel in sun and the battery in shade',stk:'Stops portable panels tipping in wind',pk:'Runs a trail camera or phone on its own',kit:'Every cable for a camp setup in one kit',b400:'',s160:'Add a second panel at a fixed angle'};
const im=x=>`<div class="t"><img src="${A+x.i}.webp" alt=""></div>`;
function ups(){const h=k=>cart[k],u=[];const main=Object.keys(cart).some(k=>/^[rsb]\d/.test(k));if(main&&!h('b400')){h('kit')||u.push('c50');u.push('stk','pk')}else if(h('b400'))u.push('s160','stk');else if(h('kit'))u.push('s160','stk','pk');else u.push('stk','s160');return u.filter(k=>!h(k)).slice(0,3)}
function cr(){const ks=Object.keys(cart),n=ks.reduce((s,k)=>s+cart[k],0),tot=ks.reduce((s,k)=>s+cart[k]*X[k].p,0);$('#count').textContent=n;$('[data-open-cart]').setAttribute('aria-label',`Open cart, ${n} item${n===1?'':'s'}`);
 if(!n){$('#cbody').innerHTML='<p>Nothing here yet. Not sure where to start?</p><p><a class="btn" href="#finder" data-close-cart>Find my setup</a></p>';$('#cfoot').innerHTML='';return}
 const pre=ks.some(k=>X[k].pre),u=ups();
 $('#cbody').innerHTML=ks.map(k=>`<div class="li">${im(X[k])}<div><b>${X[k].t}</b>${X[k].pre?'<small>Ships from Feb 2027, US only</small>':''}<div class="qty"><button data-q="${k}" data-d="-1" aria-label="Remove one">&minus;</button><span>${cart[k]}</span><button data-q="${k}" data-d="1" aria-label="Add one">+</button></div></div><span class="p">${price(+(X[k].p*cart[k]).toFixed(2))}</span></div>`).join('')+(pre?`<p class="cnote">Your pre-order can be cancelled for a full refund any time before it ships.${ks.length>1?' Ask us about shipping in-stock items first.':''}</p>`:'')+(u.length?`<div class="ups"><h3>Goes well with this</h3>${u.map(k=>`<div class="up">${im(X[k])}<div><b>${X[k].t}</b><small>${why[k]}</small></div><button data-add="${k}" aria-label="Add ${X[k].t.replace(/<.*?>/g,'')} for ${price(X[k].p)}">${price(X[k].p)} +</button></div>`).join('')}</div>`:'');
 $('#cfoot').innerHTML=`<div><span>Subtotal</span><span>${price(+tot.toFixed(2))}</span></div><button class="btn" data-check>Checkout</button><p>Not sure it fits? <a href="sms:+15128148883">Text us first</a></p>`}
const open=()=>{lastF=document.activeElement;root.classList.add('co');ce.inert=false;$('.cart>header button').focus()},close=()=>{root.classList.remove('co');ce.inert=true;lastF&&lastF.isConnected&&lastF.focus({preventScroll:true})};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),3500)};
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let t;
 if(t=q('[data-add]')){const k=t.dataset.add;cart[k]=(cart[k]||0)+1;cr();if(!root.classList.contains('co'))open();else $('.cart>header button').focus()}
 else if(t=q('[data-q]')){const k=t.dataset.q,d=t.dataset.d;cart[k]+=+d;if(cart[k]<1)delete cart[k];cr();($(`[data-q="${k}"][data-d="${d}"]`)||$('.cart>header button')).focus()}
 else if(t=q('[data-ask]')){const f=$('#qf');if(f.elements.topic){f.elements.topic.selectedIndex=1;f.elements.msg.value=`Please tell me when the ${X[t.dataset.ask].t.replace(/<.*?>/g,'')} is back in stock.`;arr()}$('#quote').scrollIntoView();f.scrollIntoView({block:'center'})}
 else if(q('[data-check]'))toast('Checkout is switched off in this preview.');else if(q('[data-open-cart]'))open();else if(q('[data-close-cart]'))close()});
document.addEventListener('keydown',e=>{if(!root.classList.contains('co'))return;if(e.key==='Escape')close();if(e.key==='Tab'){const f=$$('button,a[href]',ce);if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}});cr();
/* nav + mobile bar */
const mb=$('.menu'),nv=$('#nav');mb.onclick=()=>mb.setAttribute('aria-expanded',nv.classList.toggle('on'));nv.onclick=()=>{nv.classList.remove('on');mb.setAttribute('aria-expanded',false)};
let hide=new Set;const bar=()=>$('.mbar').classList.toggle('on',!hide.size&&scrollY>500);const bo=new IntersectionObserver(es=>{es.forEach(e=>hide[e.isIntersecting?'add':'delete'](e.target));bar()});['.demo','#finder','#quote'].forEach(s=>bo.observe($(s)));addEventListener('scroll',bar,{passive:true});
if(/[?&]notes/.test(location.search))document.body.classList.add('notes');
})();
