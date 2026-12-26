(()=>{
const D=window.THEEB,by=Object.fromEntries(D.map(x=>[x.i,x])),$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const qs=new URLSearchParams(location.search),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,WA='966554668808';
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let L=qs.get('lang')||store.get('theeb-lang','ar');if(L!=='en')L='ar';
const T=(a,e)=>L==='en'?e:a,ic=n=>`<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const num=(n,d=2)=>n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}),cur=()=>T('ر.س','SAR');
const money=(n,d)=>`<bdi>${num(n,d??(n%1?2:0))}</bdi><i>${cur()}</i>`,plain=n=>`<bdi>${num(n,n%1?2:0)}</bdi> ${cur()}`;
const nm=x=>T(x.a,x.e),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dims=x=>x.d?`<bdi>${x.d.join(' × ')}</bdi> ${T('سم','cm')}`:'',img=(x,c='')=>`<img src="../img/p/${x.i}.webp" alt="${esc(nm(x))}" width="420" height="420" loading="lazy" ${c}>`;
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const pcs=x=>x.q===10&&x.c.includes(1287148)?T('10 كروت','10 cards'):x.q?T(`${x.q} حبة`,`${x.q} boxes`):T('الوحدة','Per item');

/* ---------- categories ---------- */
const has=(x,...c)=>c.some(k=>x.c.includes(k)),isBox=x=>'q' in x&&!!x.d;
const CATS={
 top:['الأكثر تقييمًا','Most reviewed',x=>x.n&&x.i!==523||0],
 die:['كراتين تركيب','Mailer boxes',x=>isBox(x)&&/تركيب|\((D|A|E)\d/.test(x.a)&&!/رقم/.test(x.a)],
 ship:['كراتين شحن','Shipping boxes',x=>/رقم/.test(x.a)&&isBox(x)&&!/غطاء|قاعدة/.test(x.a)],
 col:['كراتين ملونة','Coloured boxes',x=>isBox(x)&&(x.k==='c'||x.k==='k')],
 pro:['حماية ولصق','Wrap and tape',x=>/^(رول مفقع|رول فقاعات|تيب|كرتون تيب|ورق رول|رول ستر|رول فوم|ماكينة|رول ورق خلية|قش ورق|شريط)/.test(x.a)],
 bag:['أكياس','Bags',x=>has(x,944027,1476189,1476598,56601)&&/كيس|أكياس|أظرف/.test(x.a)],
 card:['كروت وملصقات','Cards and stickers',x=>has(x,1287148,1282145)],
 food:['مطاعم وحلويات','Food and sweets',x=>has(x,1538627,1027884)||/بيتزا|فطاير|مخبوزات/.test(x.a)],
 date:['تمور وخضار','Dates and produce',x=>has(x,56614,56613)],
 meat:['ذبائح ولحوم','Meat',x=>has(x,899159,899260)],
 gift:['هدايا','Gifts',x=>has(x,1476600,1287148,619715)||/قش ورق|تغليف هدايا/.test(x.a)],
 move:['نقل العفش','Moving home',x=>has(x,201858)]};
const STEPN=innerWidth<861?8:9;let cat='top',shown=STEPN;
const LEAD={card:/كروت/,date:/تمر|خضار|فواكه|مانجو/,meat:/لحم|رقم/,gift:/هدايا|كروت/,move:/رقم/,bag:/^(كيس ورق|باكيت)/};
function list(c){const k=x=>LEAD[c]?.test(x.a)?1:0;return D.filter(x=>x.s!==0&&!x.w&&CATS[c][2](x)).sort((a,b)=>k(b)-k(a)||(b.n||0)-(a.n||0))}
const each=x=>x.q?`<span class="each">${plain(x.p/x.q).replace(/<bdi>([\d.,]+)<\/bdi>/,(m,n)=>`<bdi>${num(x.p/x.q)}</bdi>`)} <small>${x.c.includes(1287148)?T('للكرت','per card'):T('للحبة','per box')}</small></span>`:'';
function card(x){return `<article class="card" data-id="${x.i}"><div class="im">${img(x)}${x.n?`<span class="rate">${ic('star')}<bdi>${x.r}</bdi><small>(${x.n})</small></span>`:''}</div><div class="tx"><h3>${esc(nm(x))}</h3><span class="sz">${dims(x)||'&nbsp;'}</span><div class="pr"><div><small>${x.q?T('الربطة ','Bundle of ')+(L==='en'?x.q:pcs(x)):pcs(x)}</small><b>${money(x.p,2)}</b></div>${each(x)}</div><div class="act">${act(x.i)}</div></div></article>`}
const act=i=>cart[i]?`<div class="qty"><button type="button" data-dec="${i}" aria-label="${T('إنقاص','Decrease')}">${ic('minus')}</button><b>${cart[i]}</b><button type="button" data-inc="${i}" aria-label="${T('زيادة','Increase')}">${ic('plus')}</button></div>`:`<button class="btn" type="button" data-add="${i}">${ic('plus')}${T('أضف','Add')}</button>`;
function shop(){
 const base=['top','die','ship','col','pro','bag','card'];if(!base.includes(cat))base.splice(1,0,cat);
 $('#tabs').innerHTML=base.map(k=>`<button type="button" data-tab="${k}" aria-pressed="${k===cat}">${T(CATS[k][0],CATS[k][1])}</button>`).join('');
 $('#shopH').innerHTML=cat==='top'?T('الأعلى تقييمًا عند أصحاب المتاجر','Rated highest by store owners'):T(CATS[cat][0],CATS[cat][1]);
 const l=list(cat);$('#grid').innerHTML=l.slice(0,shown).map(card).join('');
 const r=l.length-shown;$('#more').hidden=r<=0;$('#more').textContent=T(`اعرض المزيد (${r} منتج)`,`Show more (${r} products)`)}
function setCat(c){cat=c;shown=STEPN;shop()}
$('#more').onclick=()=>{shown+=STEPN;shop()};

/* ---------- cart ---------- */
let cart=store.get('theeb-cart',{});Object.keys(cart).forEach(k=>{if(!by[k]||!(cart[k]>0))delete cart[k]});
const PROT=/مفقع|فقاعات|فوم|قش ورق|خلية|سترتش|ورق رول/,TAPE=/تيب|شريط لاصق|ماكينة/;
const kind=x=>isBox(x)||/^(كرتون|غطاء|قاعدة)/.test(x.a)&&!/تيب|شيت|رول|أكياس/.test(x.a)?'box':PROT.test(x.a)?'pro':TAPE.test(x.a)?'tape':has(x,1287148,1282145)?'card':'other';
const STEP=[['box','الكرتون','Box','die'],['pro','الحماية','Protection','pro'],['tape','اللاصق','Tape','pro'],['card','لمستك','Your touch','card']];
const UPS={pro:[[532,'يحمي المنتج القابل للكسر','Protects breakable products'],[198,'تعبئة أنيقة للفراغ داخل الكرتون','Neat fill for the space inside']],tape:[[537,'إغلاق محكم لكراتين الشحن','Seals shipping boxes firmly']],card:[[333,'كرت شكر داخل كل طلب','A thank-you card in every order'],[325,'تنبيه للمندوب أن الطلب قابل للكسر','Tells the courier it is fragile']],more:[[533,'يسرّع اللصق مع الكميات','Speeds up taping larger batches'],[531,'لفة أطول وسعر المتر أقل','Longer roll, lower price per metre'],[524,'ورق تغليف داخلي','Inner wrapping paper']],box:[[167,'الأكثر تقييمًا في المتجر','Most reviewed in the store'],[179,'مناسب للملابس والعبايات','Fits clothing and abayas'],[161,'للطلبات الصغيرة','For small orders']]};
const save=()=>{store.set('theeb-cart',cart);const n=Object.values(cart).reduce((a,b)=>a+b,0);$$('[data-cnt]').forEach(e=>{if(e.textContent!=n){e.textContent=n;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}})};
function setQ(i,q){if(q<=0)delete cart[i];else cart[i]=Math.min(999,q);save();drawCart();$$(`.card[data-id="${i}"] .act`).forEach(e=>e.innerHTML=act(i))}
function drawCart(){
 const ids=Object.keys(cart).map(Number),kinds=new Set(ids.map(i=>kind(by[i]))),n=STEP.filter(s=>kinds.has(s[0])).length;
 $('#dsteps').innerHTML=`<p>${!ids.length?T('طلب التغليف الكامل له أربع خطوات','A complete packing order has four parts'):n===4?T('طلبك مكتمل وجاهز للتغليف','Your packing order is complete'):T(`جاهز ${n} من 4، شوف وش ناقصك`,`${n} of 4 ready, see what is missing`)}</p><div class="stp">${STEP.map(s=>`<button type="button" class="${kinds.has(s[0])?'on':''}" data-go="${s[3]}"><i>${ic(kinds.has(s[0])?'check':'plus')}</i>${T(s[1],s[2])}</button>`).join('')}</div>`;
 const pick=[];if(!ids.length)pick.push(...UPS.box);else{['box','pro','tape','card'].forEach(k=>{if(!kinds.has(k))pick.push(UPS[k][0])});['pro','card'].forEach(k=>{if(!kinds.has(k)&&UPS[k][1])pick.push(UPS[k][1])});pick.push(...UPS.more)}
 const ups=pick.filter(u=>!cart[u[0]]&&by[u[0]]).slice(0,3);
 $('#dbody').innerHTML=(ids.length?ids.map(i=>{const x=by[i];return `<div class="li">${img(x)}<div><h3>${esc(nm(x))}</h3><small>${x.q?T('ربطة ','Bundle of ')+(L==='en'?x.q:pcs(x)):pcs(x)} · ${plain(x.p)}</small><br><span class="sq"><button type="button" data-dec="${i}" aria-label="${T('إنقاص','Decrease')}">${ic('minus')}</button><b>${cart[i]}</b><button type="button" data-inc="${i}" aria-label="${T('زيادة','Increase')}">${ic('plus')}</button></span></div><div class="r"><b>${plain(x.p*cart[i])}</b><button class="rm" type="button" data-rm="${i}">${T('حذف','Remove')}</button></div></div>`}).join(''):`<div class="empty"><h3>${T('سلتك فاضية','Your cart is empty')}</h3><p>${T('اكتب مقاس منتجك ونختار لك الكرتون.','Enter your product size and we will pick the box.')}</p><button class="btn" type="button" data-find>${T('اعرف مقاسك','Find your size')}</button></div>`);
 $('#dups').innerHTML=(ups.length?`<div class="ups"><h3>${ids.length?T('كمّل تغليف طلبك','Complete your packing'):T('ابدأ بالأعلى تقييمًا','Start with a favourite')}</h3>${ups.map(([i,a,e])=>`<div class="up">${img(by[i])}<div><b>${esc(nm(by[i]))}</b><small>${T(a,e)}</small><small><b style="display:inline;font-size:14px">${plain(by[i].p)}</b></small></div><button type="button" data-up="${i}">${T('أضف','Add')}</button></div>`).join('')}</div>`:'');
 const t=ids.reduce((s,i)=>s+by[i].p*cart[i],0);$('#dfoot').hidden=!ids.length;
 $('#dfoot').innerHTML=`<div class="tot"><span>${T('المجموع','Subtotal')}</span><span>${plain(t)}</span></div><button class="btn" type="button" id="pay">${T('إتمام الطلب','Checkout')}</button><a class="btn ghost" target="_blank" rel="noopener" href="${wa(T('السلام عليكم، أرغب بطلب:','Hello, I would like to order:')+'\n'+ids.map(i=>`- ${nm(by[i])} × ${cart[i]}`).join('\n')+'\n'+T('المجموع: ','Subtotal: ')+num(t)+' '+cur())}">${ic('wa')}${T('أرسل الطلب على واتساب','Send order on WhatsApp')}</a><p class="fine">${T('التوصيل يُحسب حسب المدينة عند إتمام الطلب.','Delivery is added by city at checkout.')}</p>`}
let back;const dr=$('#drawer');
function open(){back=document.activeElement;$('#scrim').hidden=false;dr.inert=false;dr.classList.add('on');document.body.classList.add('lock');$('#dx').focus()}
function close(){if(!dr.classList.contains('on'))return;$('#scrim').hidden=true;dr.classList.remove('on');dr.inert=true;document.body.classList.remove('lock');back?.isConnected&&back.focus({preventScroll:true})}
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3200)};
const go=id=>document.getElementById(id).scrollIntoView({behavior:calm?'auto':'smooth'});
document.addEventListener('click',e=>{const b=e.target.closest('button,a');
 if(!b){if(!e.target.closest('.search'))$('#hits').hidden=true;return}const d=b.dataset,refocus=s=>{const n=$(s);n&&n.focus({preventScroll:true})};
 if(d.add){setQ(d.add,(cart[d.add]||0)+1);open()}
 else if(d.up){setQ(d.up,(cart[d.up]||0)+1);toast(T('أضفناه لطلبك','Added to your order'));$('#dx').focus()}
 else if(d.inc||d.dec){const i=d.inc||d.dec,inD=dr.contains(b);setQ(i,(cart[i]||0)+(d.inc?1:-1));refocus((inD?'#drawer ':'.card ')+`[data-${d.inc?'inc':'dec'}="${i}"]`)}
 else if(d.rm){setQ(d.rm,0);$('#dx').focus()}
 else if('cart' in d)open();
 else if('find' in d){close();go('finder')}
 else if(d.go){close();if(d.go==='die'&&!Object.keys(cart).length)go('finder');else{setCat(d.go);go('shop')}}
 else if(b.id==='pay')toast(T('هذه نسخة تصميم. الدفع يتم عبر متجركم في زد عند التنفيذ.','This is a design preview. Checkout will run through your Zid store.'));
 else if(d.tab){setCat(d.tab);refocus(`[data-tab="${d.tab}"]`)}
 else if(d.cat)setCat(d.cat)});
$('#dx').onclick=$('#scrim').onclick=close;
document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();$('#hits').hidden=true}
 if(e.key==='Tab'&&dr.classList.contains('on')){const f=[...dr.querySelectorAll('button,a[href]')].filter(x=>x.offsetParent),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});

/* ---------- search ---------- */
const digits=s=>s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)),nrm=s=>digits(s).toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[()#,]/g,' ');
const IDX=D.map(x=>[x,(' '+nrm(x.a+' '+x.e)+' '+(x.d?x.d.join('x'):'')).replace(/\s+/g,' ')]);
$('#q').addEventListener('input',e=>{const w=nrm(e.target.value).trim().split(/\s+/).filter(Boolean),h=$('#hits');if(!w.length){h.hidden=true;return}
 const r=IDX.map(([x,s])=>{let sc=0;for(const k of w){if(s.includes(' '+k+' ')||s.endsWith(' '+k))sc+=5;else if(s.includes(' '+k))sc+=2;else if(!/^\d+$/.test(k)&&s.includes(k))sc+=1;else return[0]}return[sc+(x.n||0)/50-(x.s===0?1:0),x]}).filter(a=>a[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,7);
 h.hidden=false;h.innerHTML=r.length?r.map(([,x])=>`<div class="hit">${img(x)}<span><b>${esc(nm(x))}</b><small>${[dims(x),x.q?pcs(x):''].filter(Boolean).join(' · ')}</small></span><b>${plain(x.p)}</b>${x.s===0?`<small>${T('نفد','Sold out')}</small>`:`<button class="add-s" type="button" data-add="${x.i}" aria-label="${T('أضف للسلة','Add to cart')}">${ic('plus')}</button>`}</div>`).join(''):`<p>${T('ما لقينا نتيجة. جرّب رقم الكرتون، مثل 31 أو D7.','Nothing found. Try a box number, like 31 or D7.')}</p>`});
$('#q').addEventListener('focus',e=>{if(e.target.value)e.target.dispatchEvent(new Event('input'))});

/* ---------- finder ---------- */
const PRE=[['ملابس','Clothing',25,18,7],['عباية','Abaya',35,26,8],['حذاء','Shoes',32,20,12],['كوب','Mug',12,9,10],['عطر','Perfume',14,8,5],['كتب','Books',24,17,12]];
const F={k:'',sel:null,opts:[]},BOX=D.filter(x=>x.b);let pre=0;
const perms=[[0,1,2],[1,0,2],[0,2,1],[2,0,1],[1,2,0],[2,1,0]],HEX={b:'#D3A56C',w:'#F6F1EB',k:'#4A413B'},CHEX={Pink:'#DDA29B',Purple:'#A98BC0',Green:'#4E8A62','dark green':'#4C6456',Navy:'#3F4A66',Grey:'#6A6764',Red:'#C94F48',Turquoise:'#5FA3B8',Apricot:'#E0A05C',Blue:'#4E6C9E',Yellow:'#D9A93B'};
const hexOf=x=>x.k==='c'?CHEX[Object.keys(CHEX).find(c=>x.e.toLowerCase().includes(c.toLowerCase()))]||'#C98F88':HEX[x.k]||HEX.b;
function fitIn(x,it,p){for(const o of perms){const a=o.map(n=>it[n]);if(a.every((v,n)=>v+2*p<=x.d[n]+.05))return a}return null}
const read=()=>['#dl','#dw','#dh'].map(s=>{const e=$(s),v=parseFloat(digits(e.value).replace(/[,٫]/g,'.'));e.classList.toggle('bad',!(v>0));return v});
function find(){const it=read();if(it.some(v=>!(v>0)))return;const p=$('#pad').checked?1:0,vol=it.reduce((a,b)=>a*b);
 const seen=new Set;F.opts=BOX.filter(x=>!F.k||x.k===F.k||F.k==='c'&&x.k==='k').map(x=>({x,a:fitIn(x,it,p)})).filter(o=>o.a).sort((m,n)=>{const v=o=>o.x.d.reduce((a,b)=>a*b)*(o.x.b===2?1.150:1)-(o.x.n||0)*.5;return v(m)-v(n)}).filter(o=>{const k=o.x.d.join()+o.x.k;return seen.has(k)?0:seen.add(k)}).slice(0,3);
 F.it=it;F.vol=vol;F.sel=0;res();aim()}
const SLOT=[0,1,2].map(()=>({c:{l:29,w:22,h:10,a:25,b:18,c:7,maj:.02,min:0,yaw:.6,xr:0},t:{maj:2.35,min:2.25,yaw:.6,xr:1}}));
$('#res').innerHTML=[0,1,2].map(n=>`<article class="fit-c" data-slot="${n}"><svg id="fb${n}" viewBox="0 0 380 300" aria-hidden="true"></svg><div class="info"></div></article>`).join('')+'<div class="nofit" id="nofit" hidden></div>';
function res(){const O=F.opts;$$('.fit-c').forEach((el,n)=>{const o=O[n];el.hidden=!o;if(!o)return;const x=o.x;
  el.querySelector('.info').innerHTML=`<p class="fit">${n?T('يناسب منتجك','Fits your product'):ic('check')+T('الأقرب لمقاس منتجك','Closest to your product size')}</p><h3>${esc(nm(x))}</h3><p class="sz">${dims(x)}${x.n?` · ${T('تقييم','rated')} <bdi>${x.r}</bdi> (${x.n})`:''}</p>${x.w?`<p class="warn">${T('حجم كبير: خارج الرياض وجدة والدمام نرتب لك شركة شحن مناسبة.','Large box: outside Riyadh, Jeddah and Dammam we arrange a suitable courier for you.')}</p>`:''}<div class="px"><div><small>${T(`الربطة (${x.q} حبة)`,`Bundle of ${x.q}`)}</small><b>${money(x.p,2)}</b></div><div><small>${T('الحبة الواحدة','One box')}</small><b>${money(x.p/x.q,2)}</b></div></div><button class="btn${n?' ghost':''}" type="button" data-add="${x.i}">${T('أضف الربطة للسلة','Add bundle to cart')}</button>`});
 const no=$('#nofit');no.hidden=!!O.length;$('#live').textContent=O.length?T('الأقرب: ','Closest: ')+nm(O[0].x):T('ما فيه مقاس جاهز مناسب','No ready size fits');
 if(!O.length)no.innerHTML=`<h3>${T('هذا المقاس يحتاج كرتون خاص','This size needs a special box')}</h3><p>${T('ما عندنا مقاس جاهز يناسبه باللون المختار. جرّب لون ثاني، أو أرسل لنا المقاس ونساعدك.','No ready size fits in this colour. Try another colour, or send us the size and we will help.')}</p><a class="btn" target="_blank" rel="noopener" href="${wa(T(`السلام عليكم، أحتاج كرتون لمنتج مقاسه ${F.it.join(' × ')} سم`,`Hello, I need a box for a product of ${F.it.join(' × ')} cm`))}">${ic('wa')}${T('أرسل المقاس','Send the size')}</a>`}
const drawPre=()=>$('#presets').innerHTML=PRE.map((p,n)=>`<button type="button" data-p="${n}" aria-pressed="${n===pre}">${T(p[0],p[1])}</button>`).join('');
$('#presets').onclick=e=>{const b=e.target.closest('button');if(!b)return;pre=+b.dataset.p;['#dl','#dw','#dh'].forEach((s,i)=>$(s).value=PRE[pre][i+2]);drawPre();$(`[data-p="${pre}"]`).focus();find()};
$$('.dims input').forEach(i=>{i.addEventListener('input',()=>{pre=-1;drawPre();find()});i.addEventListener('focus',()=>i.select())});
$('#pad').onchange=find;
const seg=(root,fn)=>root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;[...root.children].forEach(c=>c.setAttribute('aria-pressed',c===b));fn(b)});
seg($('#fcol'),b=>{F.k=b.dataset.k;find()});

/* three boxes drawn at one shared scale, so their sizes compare honestly */
let raf=0;const pit=.5;
function paint(){const on=F.opts.map((o,n)=>[SLOT[n].c,o,n]);if(!on.length)return;const k=Math.min(...on.map(([c])=>cartonScale(c.l,c.w,c.h,.6,pit,300,225,1)));
 on.forEach(([c,o,n])=>drawCarton($('#fb'+n),{l:c.l,w:c.w,h:c.h,item:[c.a,c.b,c.c],maj:c.maj,min:c.min,yaw:c.yaw,pitch:pit,scale:k,W:380,H:300,cy:166,color:hexOf(o.x),xray:c.xr,labels:o.x.d,labelScale:.86,shadow:.22}))}
function tick(){let mv=0;F.opts.forEach((o,n)=>{const {c,t}=SLOT[n];for(const k in t){const d=t[k]-c[k];if(Math.abs(d)>.004){c[k]+=d*.13;mv=1}else c[k]=t[k]}});paint();raf=mv?requestAnimationFrame(tick):0}
const kick=()=>{if(calm){SLOT.forEach(s=>Object.assign(s.c,s.t));paint()}else if(!raf)raf=requestAnimationFrame(tick)};
function aim(){F.opts.forEach((o,n)=>{const t=SLOT[n].t;[t.l,t.w,t.h]=o.x.d;[t.a,t.b,t.c]=o.a});kick()}
$$('.fit-c').forEach((e,n)=>{e.addEventListener('pointermove',v=>{if(v.pointerType!=='mouse')return;const r=e.getBoundingClientRect();SLOT[n].t.yaw=1.05-.85*(v.clientX-r.left)/r.width;kick()});e.addEventListener('pointerleave',()=>{SLOT[n].t.yaw=.6;kick()})});

/* ---------- uses ---------- */
const USES=[['colours','المتاجر الإلكترونية','Online stores','كراتين تركيب سهلة الفتح، بني وأبيض وملون','Easy-open mailer boxes in brown, white and colour','die'],['hero-stack','النقل والتخزين','Moving and storage','كراتين كبيرة وسميكة','Large and heavy-duty boxes','move'],['gift','الهدايا','Gifts','أكياس وكروت وحشوات','Bags, cards and fill','gift'],['dates','التمور والخضار','Dates and produce','من كيلو إلى 5 كيلو','From 1 to 5 kg','date'],['meat','الذبائح واللحوم','Meat','كراتين وأكياس توزيع','Boxes and portion bags','meat'],['bags','الأكياس','Bags','ورقية وبلاستيكية وقماشية','Paper, plastic and cloth','bag'],['wrap','الحماية واللواصق','Wrap and tape','رولات وتيب وفقاعات','Rolls, tape and bubble wrap','pro']];
let ui=0;
function uses(sw){const u=USES[ui],l=list(u[5]),p=l.slice(0,3),min=Math.min(...l.map(x=>x.p));
 $('#utabs').innerHTML=USES.map((k,n)=>`<button type="button" data-u="${n}" aria-pressed="${n===ui}"><img src="../img/${k[0]}.webp" alt="" width="64" height="64"><span>${T(k[1],k[2])}</span></button>`).join('');
 $('#uses').innerHTML=`<div class="u-pic${sw?' sw':''}"><img src="../img/${u[0]}.webp" alt="" width="1000" height="1000"></div><div class="u-pan"><div><h3>${T(u[1],u[2])}</h3><p>${T(u[3],u[4])}</p></div><div class="u-pr">${p.map(x=>`<article>${img(x)}<div><h4>${esc(nm(x))}</h4><small>${x.q?T('ربطة ','Bundle of ')+(L==='en'?x.q:pcs(x)):pcs(x)}</small></div><b>${plain(x.p)}</b><button type="button" data-add="${x.i}" aria-label="${T('أضف للسلة: ','Add to cart: ')+esc(nm(x))}">${ic('plus')}</button></article>`).join('')}</div><div class="u-f"><p><small>${T('تبدأ الأسعار من','Prices start from')}</small><b>${money(min)}</b></p><a class="btn" href="#shop" data-cat="${u[5]}">${T(`شوف كل المنتجات (${l.length})`,`See all ${l.length} products`)}${ic('arr')}</a></div></div>`}
$('#utabs').onclick=e=>{const b=e.target.closest('button');if(!b||+b.dataset.u===ui)return;const x=$('#utabs').scrollLeft;ui=+b.dataset.u;uses(1);$('#utabs').scrollLeft=x;const n=$(`[data-u="${ui}"]`);n.focus({preventScroll:true});if(innerWidth<861)$('#utabs').scrollBy({left:n.getBoundingClientRect().left-(innerWidth-n.offsetWidth)/2,behavior:calm?'auto':'smooth'})};

/* ---------- cost per order ---------- */
const CB=[161,159,167,179,423],EX=[{k:'b',i:531,on:1,a:'تغليف فقاعي',e:'Bubble wrap',na:'نصف متر لكل طلب تقريبًا',ne:'About half a metre per order',per:100},{k:'t',i:537,on:1,a:'لاصق شفاف',e:'Clear tape',na:'لفة لكل 50 طلب تقريبًا',ne:'About one roll per 50 orders',per:50},{k:'c',i:333,on:0,a:'كرت شكر',e:'Thank-you card',na:'كرت واحد لكل طلب',ne:'One card per order',per:10},{k:'f',i:325,on:0,a:'ملصق قابل للكسر',e:'Fragile sticker',na:'ملصق واحد لكل طلب',ne:'One sticker per order',per:5}];
const C={b:167,n:100};
function calcUI(){$('#cbox').innerHTML=CB.map(i=>`<button type="button" data-b="${i}" aria-pressed="${i===C.b}">${img(by[i])}<bdi>${by[i].d.map(Math.round).join('×')}</bdi><small>${plain(by[i].p/by[i].q).replace(/>[\d.,]+</,`>${num(by[i].p/by[i].q)}<`)}</small></button>`).join('');
 $('#cx').innerHTML=EX.map(x=>`<label class="tick"><input type="checkbox" data-x="${x.k}" ${x.on?'checked':''}><i>${ic('check')}</i><span>${T(x.a,x.e)}<small>${T(x.na,x.ne)}</small></span></label>`).join('')}
const rows=()=>[[by[C.b],Math.ceil(C.n/by[C.b].q)],...EX.filter(x=>x.on).map(x=>[by[x.i],Math.ceil(C.n/x.per)])];
function slip(){const r=rows(),t=r.reduce((s,[x,q])=>s+x.p*q,0);$('#ordOut').textContent=num(C.n,0);$('#orders').style.setProperty('--p',(C.n-50)/950*100+'%');
 const HUE=['#F49A3C','#E0C29F','#A67C55','#FFFFFF','#7D6A5B'];
 $('#slip').innerHTML=`<div class="s-n"><p>${T('تكلفة التغليف لكل طلب','Packing cost per order')}</p><p class="each-o">${money(t/C.n,2)}</p></div><div class="s-l"><div class="split" aria-hidden="true">${r.map(([x,q],n)=>`<i style="flex:${x.p*q} 1 0;background:${HUE[n]}"></i>`).join('')}</div><ul>${r.map(([x,q],n)=>`<li><i style="background:${HUE[n]}"></i><span>${esc(nm(x))}<small>${x.q&&isBox(x)?T(`${q} ربطة × ${x.q} حبة`,`${q} bundles × ${x.q} boxes`):T(`الكمية ${q}`,`Quantity ${q}`)}</small></span><b>${plain(x.p*q)}</b></li>`).join('')}</ul></div><div class="s-a"><div class="tot"><span>${T('الإجمالي','Total')}</span><span>${plain(t)}</span></div><button class="btn" type="button" id="addset">${T('أضف المجموعة للسلة','Add the set to cart')}</button><p class="fine">${T('كميات الفقاعي واللاصق والملصقات تقديرية، وتقدر تعدلها في السلة.','Wrap, tape and sticker quantities are estimates. You can change them in the cart.')}</p></div>`}
$('#cbox').onclick=e=>{const b=e.target.closest('button');if(b){C.b=+b.dataset.b;calcUI();$(`[data-b="${C.b}"]`).focus({preventScroll:true});slip()}};
$('#cx').onchange=e=>{EX.find(x=>x.k===e.target.dataset.x).on=e.target.checked;slip()};
$('#orders').oninput=e=>{C.n=+e.target.value;slip()};
$('#slip').onclick=e=>{if(e.target.closest('#addset')){rows().forEach(([x,q])=>setQ(x.i,(cart[x.i]||0)+q));open()}};

/* ---------- colour ---------- */
const COL=[[423,'#E9B9B2','وردي','Pink'],[402,'#A9BDB0','أخضر داكن','Dark green','#3C5A4C'],[399,'#A9B4CC','كحلي','Navy','#2F3B57'],[397,'#C9B3D8','بنفسجي','Purple','#A07FB8'],[398,'#CDBFB4','أسود','Black','#2A2422'],[267,'#A5CFDB','تركوازي','Turquoise','#4C95AB'],[268,'#F2C58F','مشمشي','Apricot','#E09A4E'],[174,'#EBAAA2','أحمر','Red','#C8443D']];let ci=0;
function colour(sw){const c=COL[ci],x=by[c[0]];const m=$('#cimg');if(sw){m.style.opacity=0;const n=new Image;n.onload=n.onerror=()=>{if(COL[ci]===c){m.src=n.src;m.style.opacity=1}};n.src=`../img/c${c[0]}.webp`}m.alt=nm(x);
 $('#sw').innerHTML=COL.map((k,n)=>{const y=by[k[0]];return `<button type="button" data-c="${n}" aria-pressed="${n===ci}"><i style="background:${k[4]||'#D98F88'}"></i><b>${T(k[2],k[3])}</b><span>${dims(y)}</span><em><bdi>${num(y.p/y.q)}</bdi> ${cur()} <small>${T('للحبة','per box')}</small></em></button>`}).join('');
 $('#cinfo').innerHTML=`<h3>${esc(nm(x))}</h3><p class="sz">${dims(x)}</p><div class="pr"><div><small>${T(`الربطة ${x.q} حبة`,`Bundle of ${x.q}`)}</small><b>${money(x.p,2)}</b></div>${each(x)}</div><button class="btn" type="button" data-add="${x.i}">${T('أضف الربطة للسلة','Add bundle to cart')}</button>`}
$('#sw').onclick=e=>{const b=e.target.closest('button');if(b){ci=+b.dataset.c;colour(1);$(`[data-c="${ci}"]`).focus({preventScroll:true})}};

/* ---------- print preview ---------- */
const INK=['#2E1A0A','#B3261E','#1D5C8F','#1F6B46'],P={ink:0,min:5000,t:calm?1:0,name:null,ship:0};
const smooth=x=>x*x*(3-2*x),seg01=(t,a,b)=>smooth(Math.max(0,Math.min(1,(t-a)/(b-a))));
function pdraw(){const t=P.t,f=seg01(t,0,.5),mn=seg01(t,.45,.72),mj=seg01(t,.62,1),[l,w,h]=P.ship?[46,32,30]:[40,29,14],yaw=.12+.46*f;
 drawCarton($('#pbox'),{l,w,h,fold:.03+.97*f,min:(1-mn)*1.500,maj:(1-mj)*1.560,yaw,pitch:.12+.34*f,scale:P.ship?8.300:9.600,W:640,H:520,cy:P.ship?275:290,color:'#D3A56C',shadow:.5,text:$('#pname').value.trim()||T('متجرك','Your store'),ink:INK[P.ink]})}
function pscroll(){const r=$('#pbox').getBoundingClientRect(),v=innerHeight,t=calm?1:Math.max(P.t,Math.min(1,(v*.98-r.top)/(v*.62)));if(t!==P.t){P.t=t;pdraw()}}
let ps;addEventListener('scroll',()=>{if(!ps)ps=requestAnimationFrame(()=>{ps=0;pscroll()})},{passive:true});
function pquote(){const q=parseInt(digits($('#pqty').value).replace(/\D/g,''))||0,s=$('#pmin'),low=q<P.min;s.textContent=low?T(`أقل كمية لهذا النوع ${num(P.min,0)} كرتون`,`Minimum for this type is ${num(P.min,0)} boxes`):T(`الحد الأدنى ${num(P.min,0)} كرتون`,`Minimum ${num(P.min,0)} boxes`);s.classList.toggle('bad',low);
 $('#pcta').href=wa(T(`السلام عليكم، أرغب بعرض سعر طباعة\nاسم المتجر: ${$('#pname').value}\nالنوع: ${P.ship?'كرتون شحن كبير':'كرتون تركيب'}\nالكمية: ${q}`,`Hello, I would like a print quote\nStore: ${$('#pname').value}\nType: ${P.ship?'Large shipping box':'Mailer box'}\nQuantity: ${q}`))}
$('#pname').oninput=()=>{P.name=1;pdraw();pquote()};$('#pqty').oninput=pquote;
seg($('#ptype'),b=>{P.min=+b.dataset.min;P.ship=P.min===3000;$('#pqty').value=P.min;pquote();pdraw()});
const inks=()=>{const N=[['بني','Brown'],['أحمر','Red'],['أزرق','Blue'],['أخضر','Green']];$('#ink').innerHTML=INK.map((c,n)=>`<button type="button" style="background:${c}" data-n="${n}" aria-pressed="${n===P.ink}" aria-label="${T(...N[n])}"></button>`).join('')};
$('#ink').onclick=e=>{const b=e.target.closest('button');if(b){P.ink=+b.dataset.n;inks();$(`#ink [data-n="${P.ink}"]`).focus({preventScroll:true});pdraw()}};

/* ---------- reviews: real, from the store ---------- */
const REV=[['A1',158,'غادي','Ghadi','2024','ممتاز سرعه وخدمة وجوده وجاء نفس ما ابي لا يفوتكم','Excellent. Fast, good service and quality, and it came exactly as I wanted.'],['D14',175,'عميل موثق','Verified buyer','2021','جودة ، توصيل ، وخدمة عملاء ، وسعر اكثر من رائع اعتمدتهم للكراتين بشكل دائم','Quality, delivery, service and price are more than great. They are now my regular box supplier.'],['90',89,'أحمد','Ahmad','2024','هذا اكبر شوي ويلبي احتياجات المتجر','This one is a bit bigger and meets what my store needs.'],['D4',164,'وفاء','Wafaa','2022','للمره الثالثه اطلب منهم تعامل رائع وجوده','Third time ordering from them. Great to deal with, and good quality.'],['D35',397,'ندى','Nada','2024','ماشاء الله اليوم الثاني وصلني الطلب … شكرا','My order arrived the next day. Thank you.'],['A3',160,'شركة فكر للتجارة','Fikr Trading','2024','جودة ممتازة ٫٫ توصيل سريع ٫٫ انصح بالتعامل','Excellent quality, fast delivery. I recommend them.'],['D7',167,'حنان','Hanan','2021','من افضل المواقع لبيع الكراتين ولوازم التغليف واهتمام كبير بتوصيل الطلب سالم وخالي من العيوب','One of the best sites for boxes and packing supplies. They take real care to deliver the order in good condition.'],['D12',172,'أحمد','Ahmad','2024','كرتون رائع يفيدني كثيرا في شحن الطلبات الصغيره سهل التركيب اقتصادي من ناحية التغليف','A great box that helps me a lot with small orders. Easy to assemble and economical.'],['D14',477,'عميل موثق','Verified buyer','2024','اعتمدتهم لمشروعي دايم ماأطلب كراتيني الا منهم','I chose them for my business. I only order my boxes from them.']];
const revs=()=>$('#revg').innerHTML=REV.map(([code,i,a,e,y,ta,te])=>{const x=D.find(z=>z.i===i);return `<article class="rv"><p class="st" aria-label="${T('5 من 5','5 out of 5')}">${ic('star').repeat(5)}</p><blockquote>${T(ta,te)}</blockquote><footer>${img(x)}<div><b>${T(a,e)}</b><span>${esc(nm(x))} · <bdi>${y}</bdi></span></div></footer></article>`}).join('');

$$('[data-rev]').forEach(b=>b.onclick=()=>{const g=$('#revg');g.scrollBy({left:b.dataset.rev*(L==='en'?1:-1)*(g.firstElementChild.offsetWidth+16)*(innerWidth<861?1:2),behavior:calm?'auto':'smooth'})});

/* ---------- delivery + faq ---------- */
const R35=[['توصيل للباب','Delivery to your door','2 إلى 5 أيام عمل','2 to 5 working days','35']],PICK=['استلام من الفرع','Branch pickup','بعد وصول إشعار أن الطلب جاهز','Once you get the ready notice','0'];
const CITY=[['الرياض','Riyadh',R35],['جدة','Jeddah',[...R35,PICK]],['الدمام','Dammam',[...R35,PICK]],['مدينة أخرى','Another city',[['التيار السريع، استلام من فرع شركة الشحن','Fast Current, collect from courier branch','تقريبًا للطرد الواحد، والدفع عند الاستلام','Approx. per parcel, paid on collection','~20'],['شحن لباقي المدن','Courier to other cities','حسب حجم الطلب والمدينة','Depends on order size and city','30+']]]];
let cy=0;
function city(){$('#city').innerHTML=CITY.map((c,n)=>`<button type="button" data-y="${n}" aria-pressed="${n===cy}">${T(c[0],c[1])}</button>`).join('');
 $('#cityr').innerHTML=CITY[cy][2].map(r=>`<div class="way${r[4]==='0'?' free':''}">${ic(r===PICK||r[4]==='~20'?'store':'truck')}<p><strong>${r[4]==='0'?T('مجاني','Free'):r[4]==='~20'?`<small>${T('حتى','Up to')}</small> `+money(20):r[4]==='30+'?`<small>${T('من','From')}</small> `+money(30):money(+r[4])}</strong><b>${T(r[0],r[1])}</b><span>${T(r[2],r[3])}</span></p></div>`).join('')}
$('#city').onclick=e=>{const b=e.target.closest('button');if(b){cy=+b.dataset.y;city();$(`[data-y="${cy}"]`).focus({preventScroll:true})}};
const FQ=[['هل السعر المعروض سعر الحبة؟','Is the price for one box?','السعر للربطة كاملة، وعدد الحبات مكتوب على كل منتج. وحسبنا لك سعر الحبة الواحدة بجانبه.','The price is for the full bundle, and the number of boxes is shown on every product. We also show the price of one box next to it.'],['متى ينشحن طلبي؟','When does my order ship?','بعد يومين عمل من الطلب، ونرسل لك رقم التتبع.','Two working days after you order, and we send you the tracking number.'],['هل أقدر أرجع الطلب؟','Can I return my order?','نعم، خلال يومين من الاستلام داخل الرياض وجدة والدمام، و5 أيام لباقي المدن، بشرط أن يكون المنتج بحالته الأصلية. رسوم شحن الإرجاع على العميل إذا كان المنتج سليم.','Yes, within 2 days of delivery in Riyadh, Jeddah and Dammam, and 5 days elsewhere, in original condition. You cover return shipping if the product has no fault.'],['وين ألقى الفاتورة؟','Where is my invoice?','توصلك على بريدك الإلكتروني المسجل بعد إتمام الطلب.','It is sent to your registered email after you complete the order.'],['هل تطبعون شعاري على الكرتون؟','Do you print my logo on boxes?','نعم، من 5,000 كرتون تركيب أو 3,000 كرتون شحن كبير، وبحد أقصى 3 ألوان.','Yes, from 5,000 mailer boxes or 3,000 large shipping boxes, up to 3 colours.']];
const faq=()=>$('#faq').innerHTML=FQ.map((f,n)=>`<details ${n?'':'open'}><summary>${T(f[0],f[1])}</summary><p>${T(f[2],f[3])}</p></details>`).join('');

/* ---------- design notes for the presentation (?notes=1) ---------- */
const NT=[['القياس أولًا','Size first','الزائر يدخل وعنده منتج يحتاج كرتون، وما يعرف الرقم. بدل 8 بنرات متحركة، صورة واحدة قوية من صوركم، وتحتها مباشرة شريط المقاس مع أقرب ثلاثة كراتين بأسعارها.','Visitors arrive with a product to pack, not a box number. Instead of 8 rotating banners, there is one strong photo of yours, then the size bar with the three closest boxes and their prices.','الكراتين الثلاثة مرسومة بنفس المقياس، فالمقارنة حقيقية. وتعتمد على 216 كرتون من متجركم. قيسوا نسبة من يستخدم الأداة ثم يضيف للسلة.','The three boxes are drawn to the same scale, so the comparison is honest. It runs on 216 boxes from your catalogue. Measure how many finder users add to cart.'],['الثقة بعد الجواب مباشرة','Trust right after the answer','بعد ما يشوف السعر يسأل نفسه: هل المتجر موثوق؟ عندكم 394 تقييم وخبرة منذ 1993، لكنها ما تظهر في أعلى الصفحة الحالية.','After seeing a price, the next question is whether the shop can be trusted. You have 394 reviews and experience since 1993, but the current page does not show them near the top.','كل الأرقام من متجركم، بدون أي رقم مخترع.','Every number comes from your own store.'],['طريق ثاني لمن لا يعرف المقاس','A second path for those without a size','بعض الزوار يفكر بنشاطه وليس بالمقاس. سبعة مداخل واضحة أسهل من قائمة فيها أكثر من 40 تصنيف.','Some visitors think in terms of what they do, not size. Seven clear entries are easier than a menu with around 40 categories.','اختيار النشاط يعرض مباشرة ثلاثة منتجات مناسبة مع السعر وزر الإضافة، فيقدر يشتري من هنا.','Choosing a business shows three suitable products with price and add button, so customers can buy right here.'],['سعر الحبة بجانب سعر الربطة','Price per box beside the bundle price','110 ريال تبدو غالية لكرتون واحد، لكنها 2.20 للحبة. سؤال "هل هذا سعر الحبة؟" موجود في صفحة الأسئلة عندكم، يعني أنه يربك العملاء.','110 SAR looks expensive for a box, but it is 2.20 each. "Is this the price per box?" is already in your FAQ, so it confuses buyers.','الترتيب حسب عدد التقييمات لأن المنتج المجرب أسهل قرارًا.','Sorted by number of reviews, because a proven product is an easier choice.'],['رفع قيمة الطلب','Raising order value','صاحب المتجر يحسب تكلفة كل طلب. الحاسبة تعطيه رقم واحد واضح، وتبين أين تذهب التكلفة، وتضيف كل شيء للسلة بضغطة واحدة.','Store owners think in cost per order. The calculator gives one clear number, shows where the cost goes, and adds everything in one click.','قيسوا متوسط قيمة السلة قبل وبعد.','Compare average order value before and after.'],['اللون يبيع بالصورة','Colour sells through the picture','الكراتين الملونة أعلى سعرًا للحبة من كثير من البني. وضعناها بعد الأساسيات لأنها قرار إعجاب وليس حاجة.','Many coloured boxes cost more per piece than brown ones. They come after the basics because this is a choice of taste, not need.','الألوان الثمانية وسعر الحبة في قائمة واحدة، فالمقارنة سريعة بدون فتح صفحات.','All eight colours and their price per box sit in one list, so comparing takes seconds, with no pages to open.'],['باب للطلبات الكبيرة','A door for large orders','طلب الطباعة يبدأ من 3,000 كرتون. حاليًا المعلومة داخل الأسئلة فقط. هنا يكتب العميل اسمه ويشوفه ويرسل طلبه.','Print orders start at 3,000 boxes, yet today this is only mentioned in the FAQ. Here customers type their name, see it, and send a request.','الحد الأدنى واضح من البداية، فتوصلكم طلبات جادة.','The minimum is clear up front, so the requests you get are serious.'],['كلام العملاء قبل القرار الأخير','Customer words before the final decision','تقييمات حقيقية تتكلم عن تكرار الطلب وسرعة التوصيل. قسم التقييمات في صفحتكم الحالية ظهر فارغًا وقت المراجعة.','Real reviews about ordering again and fast delivery. The reviews area on your current page was empty when we checked.','كل تقييم مرتبط بصورة المنتج نفسه.','Each review is tied to a photo of the actual product.'],['إزالة آخر المخاوف','Removing the last doubts','تكلفة التوصيل المفاجئة سبب معروف لترك السلة. يختار مدينته ويشوف الخيارات والسعر فورًا، ومعها إجابات من صفحات متجركم.','Surprise delivery cost is a known reason for leaving a cart. Customers pick their city and see the options and price straight away, with answers from your own pages.','المعلومات منقولة من صفحة الشحن والأسئلة الشائعة لديكم.','Details come from your shipping and FAQ pages.'],['لا نخسر المتردد','Keep the undecided visitor','من وصل هنا مهتم لكنه غير متأكد. نعطيه شخص يسأله، أو يرجعه للأداة.','Anyone who gets this far is interested but unsure. We give them a person to ask, or a way back to the finder.','زر واتساب أصبح في الشريط السفلي بالجوال، وما يغطي زر الإضافة.','On mobile, WhatsApp now sits in the bottom bar and no longer covers the add button.']];
const notesOn=qs.get('notes')==='1';
function notes(){if(!notesOn)return;$$('.note,.n-tog').forEach(e=>e.remove());$$('[data-note]').forEach(s=>{const n=+s.dataset.note,t=NT[n-1],w=s.querySelector('.wrap'),d=document.createElement('div');d.className='note';d.innerHTML=`<b>${n}</b><div><h4>${T(t[0],t[1])}</h4><p>${T(t[2],t[3])}</p></div><div><h4>${T('للمتابعة','Good to know')}</h4><p>${T(t[4],t[5])}</p></div>`;const p=document.createElement('div');p.className='wrap';p.append(d);s.prepend(p)});
 const b=document.createElement('button');b.type='button';b.className='n-tog';const lab=()=>b.textContent=document.body.classList.contains('notes-off')?T('إظهار ملاحظات التصميم','Show design notes'):T('إخفاء ملاحظات التصميم','Hide design notes');b.onclick=()=>{document.body.classList.toggle('notes-off');lab()};lab();document.body.append(b)}

/* ---------- language ---------- */
const AR=new Map;$$('[data-en]').forEach(e=>AR.set(e,e.innerHTML));const ph=$('#q').placeholder,al=$$('[data-al-en]').map(e=>[e,e.getAttribute('aria-label')]);
function render(){const h=document.documentElement;h.lang=L;h.dir=L==='en'?'ltr':'rtl';document.title=T('الذييب للكرتون | كرتون على مقاس منتجك','Theeb Cartons | The box that fits your product');
 AR.forEach((v,e)=>e.innerHTML=L==='en'?e.dataset.en:v);$('#q').placeholder=T(ph,$('#q').dataset.phEn);al.forEach(([e,a])=>e.setAttribute('aria-label',T(a,e.dataset.alEn)));
 $('#lang').textContent=T('English','العربية');$('#lang').lang=T('en','ar');if(!P.name)$('#pname').value=T('متجرك','Your store');
 $$('[data-wa]').forEach(a=>a.href=wa(T('السلام عليكم، أحتاج مساعدة في اختيار الكرتون المناسب','Hello, I need help choosing the right box')));
 drawPre();uses();shop();calcUI();slip();colour();inks();pquote();pdraw();revs();city();faq();drawCart();save();notes();$('#hits').hidden=true;F.it?(res(),paint()):find()}
$('#lang').onclick=()=>{L=L==='en'?'ar':'en';store.set('theeb-lang',L);render()};
render();pscroll();
document.fonts?.ready.then(()=>{paint();pdraw()});
})();
