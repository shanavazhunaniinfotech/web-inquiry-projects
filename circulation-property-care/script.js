(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var AR='<svg class="ar" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

function swap(box,on){$$('img',box).forEach(function(i){if(on(i)){if(!i.classList.contains('is-on')){i.classList.remove('was');i.classList.add('is-on')}}else if(i.classList.contains('is-on')){i.classList.remove('is-on');i.classList.add('was')}else i.classList.remove('was')})}
function seen(el,f,t){if(!('IntersectionObserver' in window))return f();new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();f()}},{threshold:t||.45}).observe(el)}

/* announcement bar */
(function(){var a=$('#ann'),m=$$('.am',a),b=$('.ann-b'),p=$('#annP'),i=0,paused=still,hold=false;
 function tone(){a.classList.toggle('dark',m[i].classList.contains('am-3'));m.forEach(function(x,j){x.tabIndex=j==i?0:-1;x.setAttribute('aria-hidden',j!=i)})}
 function next(){if(paused||hold||document.hidden)return;var o=m[i];i=(i+1)%m.length;m.forEach(function(x){x.classList.remove('was','in')});o.classList.remove('is-on');o.classList.add('was');m[i].classList.add('is-on','in');b.classList.remove('go');void b.offsetWidth;b.classList.add('go');setTimeout(tone,700)}
 tone();setInterval(next,5200);p.setAttribute('aria-pressed',paused);
 p.onclick=function(){paused=!paused;p.setAttribute('aria-pressed',paused);p.setAttribute('aria-label',paused?'Play announcements':'Pause announcements')};
 a.onmouseenter=a.onfocusin=function(){hold=true};a.onmouseleave=function(){hold=false};a.addEventListener('focusin',function(){hold=true});a.addEventListener('focusout',function(){hold=false});
 $('#annX').onclick=function(){a.classList.add('off');paused=true}})();

/* header */
var bg=$('.burger'),nav=$('#nav'),hd=$('#hd'),mega=$('#mega'),svB=$('#svB'),ind=$('.ind'),act=null,wide=matchMedia('(min-width:1041px)');
function menu(o){nav.classList.toggle('on',o);bg.setAttribute('aria-expanded',o);document.body.classList.toggle('lock',o)}
bg.onclick=function(){menu(!nav.classList.contains('on'))};
function mg(o){mega.classList.toggle('on',o);svB.setAttribute('aria-expanded',o)}
nav.addEventListener('click',function(e){if(e.target.closest('a,.mg-l button')){menu(false);mg(false)}});
wide.addEventListener('change',function(){menu(false);mg(false);move(act)});
svB.onclick=function(){mg(!mega.classList.contains('on'))};
var mt;[svB,mega].forEach(function(x){x.addEventListener('pointerenter',function(e){if(e.pointerType=='mouse'&&wide.matches){clearTimeout(mt);mg(true)}});x.addEventListener('pointerleave',function(e){if(e.pointerType=='mouse')mt=setTimeout(function(){mg(false)},180)})});
document.addEventListener('click',function(e){if(!e.target.closest('#nav'))mg(false)});
var tabs=$$('.nav>[data-s]');
function move(el){tabs.forEach(function(t){t.classList.toggle('hot',t==el)});if(!el){ind.style.width=0;return}ind.style.width=el.offsetWidth+'px';ind.style.transform='translateX('+el.offsetLeft+'px)'}
tabs.forEach(function(t){t.addEventListener('mouseenter',function(){move(t)})});nav.addEventListener('mouseleave',function(){move(act)});
var secs=[['quote','quote'],['about','about'],['how','how'],['post-construction','commercial'],['commercial','commercial'],['top','top']].map(function(x){return[$('#'+x[0]),$('.nav>[data-s="'+x[1]+'"]')]}),tick=0;
function onScroll(){tick=0;var y=scrollY;hd.style.setProperty('--sc',Math.min(1,y/Math.max(1,document.documentElement.scrollHeight-innerHeight)).toFixed(3));hd.classList.toggle('sm',y>200);
 for(var i=0;i<secs.length;i++)if(secs[i][0].getBoundingClientRect().top<innerHeight*.45)break;var n=(secs[i]||secs[5])[1];if(n!=act){act=n;if(!nav.matches(':hover'))move(n)}}
addEventListener('scroll',function(){if(!tick)tick=requestAnimationFrame(onScroll)},{passive:true});(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){onScroll();move(act)});onScroll();

/* hero: a squeegee clears construction dust off the glass, then visitors can do it themselves */
(function(){
 var box=$('.hero-m'),cv=$('#dust'),cx=cv.getContext('2d'),bl=$('.blade'),re=$('#redust'),im=new Image(),W,H,mode='',raf,last,cells;
 function fill(){W=box.clientWidth;H=box.clientHeight;cv.width=W;cv.height=H;var s=Math.max(W/im.width,H/im.height),w=im.width*s,h=im.height*s;cx.globalCompositeOperation='source-over';cx.drawImage(im,(W-w)/2,(H-h)/2,w,h);cv.style.opacity=1}
 function end(){mode='';cancelAnimationFrame(raf);cv.style.opacity=0;bl.style.opacity=0;re.hidden=false;re.textContent='Wipe the dust yourself'}
 function auto(){mode='auto';var rows=W<700?4:3,rh=H/rows,t0=null,D=1050,prev={};bl.style.height=rh+14+'px';bl.style.opacity=1;
  cx.globalCompositeOperation='destination-out';
  (function f(t){if(mode!='auto')return;if(t0===null)t0=t||0;var p=((t||0)-t0)/D,r=Math.floor(p);
   for(var i=0;i<Math.min(r,rows);i++)if(!prev[i]){cx.fillRect(0,i*rh-1,W,rh+2);prev[i]=1}
   if(r>=rows)return end();
   var q=p-r,e=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2,x=r%2?W*(1-e):W*e;
   if(r%2)cx.fillRect(x,r*rh-1,W-x,rh+2);else cx.fillRect(0,r*rh-1,x,rh+2);
   bl.style.transform='translate('+(x-4)+'px,'+(r*rh-7)+'px)';raf=requestAnimationFrame(f)})(performance.now())}
 function hand(){fill();mode='hand';last=null;cells={};re.textContent='Drag across the photo';cx.globalCompositeOperation='destination-out';cx.lineCap='round'}
 var hero=$('.hero');
 hero.addEventListener('pointermove',function(e){if(mode!='hand')return;var b=box.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,R=W<700?44:70;
  if(last){cx.lineWidth=R*2;cx.beginPath();cx.moveTo(last[0],last[1]);cx.lineTo(x,y);cx.stroke();
   var n=Math.max(1,Math.ceil(Math.hypot(x-last[0],y-last[1])/30));for(var i=0;i<=n;i++){var gx=Math.round((last[0]+(x-last[0])*i/n)/60),gy=Math.round((last[1]+(y-last[1])*i/n)/60);for(var a=-1;a<2;a++)for(var c=-1;c<2;c++)cells[(gx+a)+','+(gy+c)]=1}
   if(Object.keys(cells).length>(W/60)*(H/60)*.55)end()}
  last=[x,y]});
 hero.addEventListener('pointerleave',function(){last=null});hero.addEventListener('pointerup',function(e){if(e.pointerType!='mouse')last=null});
 re.onclick=hand;
 var rw=innerWidth;addEventListener('resize',function(){if(innerWidth!=rw){rw=innerWidth;if(mode)end()}});
 im.onload=function(){if(still){fill();end();return}fill();setTimeout(auto,900)};im.src='images/hero-dust.webp';
})();

/* who */
$$('.who-row').forEach(function(r){var b=$('h3 button',r);b.onclick=function(){if(r.classList.contains('is-on'))return;
 $$('.who-row').forEach(function(o){var on=o==r;o.classList.toggle('is-on',on);$('h3 button',o).setAttribute('aria-expanded',on)});
 ['.arch','.port'].forEach(function(q){swap($(q),function(i){return i.dataset.k==r.dataset.img})})}});

/* catalogue: route stops, build phases and add-ons */
var C={
 lobby:{t:'Lobby and entrance',n:'Lobby',i:'lobby',d:'The first thing people see, and the first place dirt comes in.',l:['Entrance glass and door handles','Mats vacuumed, hard floors mopped','Reception desk and seating wiped down']},
 desks:{t:'Desks and offices',n:'Desks',i:'desks',d:'Clean around people’s things without moving them about.',l:['Clear surfaces and shared equipment wiped','Trash emptied and relined','Carpets and aisles vacuumed']},
 meeting:{t:'Meeting rooms',n:'Meeting rooms',i:'meeting',d:'Reset and ready for the next group through the door.',l:['Tables and screens wiped','Chairs straightened, cups cleared','Glass and whiteboards cleaned']},
 breakroom:{t:'Breakroom',n:'Breakroom',i:'breakroom',d:'The room everyone uses and nobody wants to clean.',l:['Counters, sinks and faucets','Appliance fronts and handles','Trash and recycling taken out']},
 restroom:{t:'Restrooms',n:'Restrooms',i:'restroom',d:'Sanitized, restocked and checked on every visit.',l:['Fixtures, tiles and touchpoints sanitized','Mirrors and partitions wiped','Soap, paper and towels refilled']},
 floors:{t:'Floors and corridors',n:'Floors',i:'floors',d:'The biggest surface in the building, and the one that shows it most.',l:['Hard floors swept and mopped','Carpets vacuumed edge to edge','Stairs, elevators and landings']},
 'p-rough':{t:'Rough clean',i:'rough',s:'Post-construction, phase 1'},'p-final':{t:'Final clean',i:'final',s:'Post-construction, phase 2'},'p-touch':{t:'Touch‑up clean',i:'handover',s:'Post-construction, phase 3'},
 glass:{t:'Interior glass detail',i:'glass',s:'Partitions, doors and frames'},
 facade:{t:'Exterior windows',i:'facade',s:'Priced after a site visit'},
 carpet:{t:'Carpet and upholstery',i:'carpet',s:'Deep clean, seasonal or one-off'},
 vents:{t:'Dust removal at height',i:'touchup',s:'Vents, ledges and light fittings'}
};
var route=['lobby','desks','meeting','breakroom','restroom','floors'],phase=['p-rough','p-final','p-touch'];
var scope=[];try{scope=JSON.parse(localStorage.getItem('cpc-scope')||'[]').filter(function(k){return C[k]})}catch(e){}
function has(k){return scope.indexOf(k)>-1}

/* ring: an evening visit you can play */
var P=$('#ringP'),N=$('#nodes'),cur=0,T=['6:00 pm','6:25 pm','7:10 pm','7:35 pm','8:00 pm','8:40 pm'],mins=[0,25,70,95,120,160],turn=0,timer,ct;
route.forEach(function(k,i){var a=(i*60-90)*Math.PI/180,b=document.createElement('button');b.type='button';b.className='node';b.id='n-'+k;b.setAttribute('role','tab');b.setAttribute('aria-controls','stop');b.innerHTML='<img src="images/'+C[k].i+'.webp" alt="" width="92" height="92" loading="lazy"><span>'+C[k].n+'</span>';b.style.left=50+39.67*Math.cos(a)+'%';b.style.top=50+39.67*Math.sin(a)+'%';b.onclick=function(){stopPlay();go(i)};
 b.onkeydown=function(e){var d=/Right|Down/.test(e.key)?1:/Left|Up/.test(e.key)?-1:0;if(d){e.preventDefault();stopPlay();go((cur+d+6)%6);$('#n-'+route[cur]).focus()}};
 N.appendChild(b);var m=new Image();m.src='images/'+C[k].i+'.webp';m.alt='';m.loading='lazy';P.appendChild(m)});
function clock(to){clearInterval(ct);var el=$('#clk'),f=+el.dataset.m||0,n=0;if(still||f==to){el.textContent=T[mins.indexOf(to)];el.dataset.m=to;return}el.dataset.m=to;ct=setInterval(function(){n++;var m=Math.round(f+(to-f)*n/14);el.textContent=(6+Math.floor(m/60))+':'+('0'+m%60).slice(-2)+' pm';if(n>=14)clearInterval(ct)},45)}
function go(i){var d=i-cur;if(d<-3)d+=6;if(d>3)d-=6;turn+=d*60;cur=i;var k=route[i],c=C[k];
 $$('.node').forEach(function(n,j){n.setAttribute('aria-selected',j==i);n.tabIndex=j==i?0:-1;n.classList.toggle('done',j<i)});
 var ims=$$('img',P);swap(P,function(m){return ims.indexOf(m)==i});clock(mins[i]);
 $('#trav').style.transform='rotate('+turn+'deg)';$('.r1').style.strokeDasharray=(i?i*100/6:.01)+' 100';
 $('#stop').innerHTML='<div class="stop-m"><span>Stop '+(i+1)+' of 6</span><span>Example evening</span></div><h3>'+c.t+'</h3><p>'+c.d+'</p><ul>'+c.l.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul><div class="row"><button type="button" class="btn btn-k" data-add="'+k+'">Add to my scope</button><button type="button" class="link" data-next>Next stop '+AR+'</button></div>';paint()}
var pb=$('#play');
function stopPlay(){clearInterval(timer);timer=0;pb.setAttribute('aria-pressed',false);$('span',pb).textContent='Play the route'}
pb.onclick=function(){if(timer)return stopPlay();pb.setAttribute('aria-pressed',true);$('span',pb).textContent='Pause';if(cur==5)go(0);timer=setInterval(function(){if(cur>=5)return stopPlay();go(cur+1)},2300)};

/* days per week */
var D=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],days=[1,0,1,0,1,0,0];
var WV=['Not sure yet','Once a week','Twice a week','3 times a week','4 times a week','Every weekday','6 days a week','Every day'];
$('#days').innerHTML=D.map(function(d,i){return'<button type="button" data-d="'+i+'" aria-pressed="'+!!days[i]+'">'+d+'</button>'}).join('');
function wk(){var n=days.reduce(function(a,b){return a+b},0),t=n==7?'Every day. The building never gets ahead of us.':n==5&&!days[5]&&!days[6]?'Every weekday, ready before your team is.':n==1?'One visit a week, on '+D[days.indexOf(1)]+'.':n?n+' visits a week, on '+D.filter(function(d,i){return days[i]}).join(', ')+'.':'Pick the days that suit your building.';$('#wkT').textContent=t;return n}
$('#days').onclick=function(e){var b=e.target.closest('button');if(!b)return;var i=+b.dataset.d;days[i]=days[i]?0:1;b.setAttribute('aria-pressed',!!days[i]);wk()};
$('#wkQ').onclick=function(){service('Commercial cleaning');set('when',WV[wk()])};wk();

/* post-construction timeline */
var bd=(function(){var S=$('#bdS'),R=$('#bdR'),B=$('#bdB'),im=$$('[data-ph]',S),t=0,raf,user=false;
 var dusts=[100,46,6,0],cutAt=[.35,.8,1.2,1.4,1.6,1.8,2.05];
 function draw(v){t=Math.max(0,Math.min(3,v));var k=Math.min(2,Math.floor(t)),f=t-k;
  im.forEach(function(m,i){m.style.clipPath=i<k?'inset(0 0 0 100%)':i==k?'inset(0 0 0 '+f*100+'%)':'none'});
  B.style.left=f*100+'%';B.style.opacity=f>.002&&f<.998?1:0;
  var d=Math.round(dusts[k]+(dusts[k+1]-dusts[k])*f);$('#dstN').textContent=d+'%';$('#dstA').style.strokeDasharray=Math.max(.01,d)+' 100';$('#dstA').style.opacity=d?1:0;
  var c=Math.round(t);$$('.bd-c').forEach(function(x,i){x.classList.toggle('is-on',i==c)});$$('.bd-k button').forEach(function(x,i){x.classList.toggle('is-on',i==c)});
  $$('.gone li').forEach(function(x,i){x.classList.toggle('x',t>=cutAt[i])});
  R.value=t*100;R.setAttribute('aria-valuetext',['Trades finish','Rough clean','Final clean','Handover'][c]+', '+d+'% dust left')}
 function to(v){cancelAnimationFrame(raf);if(still)return draw(v);var a=t,s=null,dur=Math.max(350,Math.abs(v-a)*1300);raf=requestAnimationFrame(function f(n){s=s||n;var p=Math.min(1,(n-s)/dur),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;draw(a+(v-a)*e);if(p<1)raf=requestAnimationFrame(f)})}
 R.oninput=function(){user=true;cancelAnimationFrame(raf);draw(R.value/100)};R.onchange=function(){if(!keyed)to(Math.round(t));keyed=false};var keyed=false;
 R.onkeydown=function(e){var d=/Right|Up/.test(e.key)?1:/Left|Down/.test(e.key)?-1:0;if(d){e.preventDefault();user=true;to(Math.max(0,Math.min(3,Math.round(t)+d)))}};
 var x0=null,t0;S.onpointerdown=function(e){user=true;cancelAnimationFrame(raf);x0=e.clientX;t0=t;S.setPointerCapture(e.pointerId)};
 S.onpointermove=function(e){if(x0!==null)draw(t0+(e.clientX-x0)/S.clientWidth*1.15)};
 S.onpointerup=S.onpointercancel=function(e){if(x0===null)return;var m=e.clientX-x0;x0=null;to(Math.abs(m)<6?Math.min(3,Math.round(t)+1):m>0?Math.ceil(t-.12):Math.floor(t+.12))};
 draw(0);seen(S,function(){setTimeout(function(){if(!user&&!still)to(1)},700)},.6);return{to:function(v){user=true;to(v)}}})();

/* floor plan */
(function(){var L=$$('#steps li'),p=$('#plan'),n=0,tm;
 function st(i){n=i;p.className='plan s'+(i+1);L.forEach(function(l,j){l.classList.toggle('is-on',j==i);l.classList.toggle('ok',j<i);$('button',l).setAttribute('aria-pressed',j==i)})}
 L.forEach(function(l,i){$('button',l).onclick=function(){clearInterval(tm);st(i)}});
 if(!still)seen(p,function(){if(n)return;tm=setInterval(function(){if(n>=3)return clearInterval(tm);st(n+1)},3600)})})();

/* badges swing like they hang */
(function(){if(still)return;var B=$$('.bdg').map(function(el,i){return{el:el,a:0,v:0,s:el.offsetHeight}}),on=false,px=null;
 function loop(){var go=false;B.forEach(function(b){b.v+=-b.a*.018;b.v*=.972;b.a+=b.v;if(Math.abs(b.a)>.02||Math.abs(b.v)>.02)go=true;else b.a=b.v=0;b.el.style.setProperty('--a',b.a.toFixed(2)+'deg')});if(go)requestAnimationFrame(loop);else on=false}
 function start(){if(!on){on=true;requestAnimationFrame(loop)}}
 B.forEach(function(b){b.el.addEventListener('pointermove',function(e){if(e.pointerType!='mouse')return;if(px!==null)b.v=Math.max(-1.1,Math.min(1.1,b.v-(e.clientX-px)*.02));px=e.clientX;start()});b.el.addEventListener('pointerleave',function(){px=null})});
 seen($('#bdgs'),function(){B.forEach(function(b,i){b.v=[1.3,-.9,-1.4][i]});start()},.3)})();
$$('.card').forEach(function(c){c.onclick=function(){c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')!='true')}});

/* foggy window */
$$('#win .pane h3 button').forEach(function(b){b.onclick=function(){var p=b.closest('.pane'),o=!p.classList.contains('on');p.classList.toggle('on',o);b.setAttribute('aria-expanded',o)}});

/* footer: door sign and wordmark */
(function(){var d=new Date(),o=d.getDay()>0&&d.getDay()<6&&d.getHours()>=8&&d.getHours()<18;$('#signT').textContent=o?'Open':'Closed';$('#sign').classList.toggle('shut',!o);
 var w=$('#wm');function s(v){w.style.setProperty('--w',v+'%')}if(still)return s(100);w.classList.add('ease');
 seen(w,function(){s(100)},.35);
 w.addEventListener('pointermove',function(e){if(e.pointerType=='mouse'){w.classList.remove('ease');var b=w.getBoundingClientRect();s((e.clientX-b.left)/b.width*100)}});
 w.addEventListener('pointerleave',function(){w.classList.add('ease');s(100)})})();

/* scope drawer */
function pct(){var r=route.filter(has).length/6,p=phase.filter(has).length/3;return Math.max(r,p)*100}
var dr=$('#dr'),ov=$('#ov'),back;
function open(){back=document.activeElement;dr.inert=false;dr.classList.add('on');ov.classList.add('on');document.body.classList.add('lock');$('#drX').focus()}
function close(r){dr.inert=true;dr.classList.remove('on');ov.classList.remove('on');document.body.classList.remove('lock');if(r!==false&&back&&back.isConnected)back.focus()}
function row(k,add){var c=C[k];return'<li><img src="images/'+c.i+'.webp" alt="" width="68" height="68"><div><b>'+c.t+'</b><span>'+(c.s||'Regular commercial visit')+'</span></div><button type="button" '+(add?'data-up="'+k+'" aria-label="Add '+c.t+'">Add':'data-rm="'+k+'" aria-label="Remove '+c.t+'">Remove')+'</button></li>'}
function paint(){
 try{localStorage.setItem('cpc-scope',JSON.stringify(scope))}catch(e){}
 $('[data-count]').textContent=scope.length;$('#hdRing').style.strokeDasharray=pct()+' 100';
 $$('[data-add]').forEach(function(b){var h=has(b.dataset.add);b.classList.toggle('added',h);b.textContent=h?'In your scope':'Add to my scope'});
 route.forEach(function(k){$('#n-'+k).classList.toggle('in',has(k))});
 var r=route.filter(has).length,p=phase.filter(has).length,usePh=p>r,n=usePh?p:r,t=usePh?3:6,msg;
 if(!scope.length)msg='<b>Nothing here yet.</b> Add the areas you want cleaned and we’ll quote them together.';
 else if(!n)msg='<b>'+scope.length+(scope.length>1?' extras':' extra')+' chosen.</b> Add a regular visit or a build clean to go with '+(scope.length>1?'them.':'it.');
 else if(n==t)msg=usePh?'<b>All three phases covered.</b> Rough clean through to handover.':'<b>Full loop.</b> The whole building is on your route.';
 else msg='<b>'+n+' of '+t+(usePh?' build phases':' route stops')+'.</b> '+(t-n)+' more '+(usePh?'takes you through to handover.':'closes the loop on the whole building.');
 $('#drP').innerHTML='<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="25"/><circle cx="30" cy="30" r="25" pathLength="100" stroke-dasharray="'+(n/t*100)+' 100"/></svg><div>'+msg+'</div>';
 $('#drL').innerHTML=scope.map(function(k){return row(k)}).join('');
 var sug=(!scope.length?['lobby','floors','p-final']:(p?phase.concat('glass','vents','facade'):r?['glass','carpet'].concat(route,'facade'):['lobby','p-final','floors'])).filter(function(k){return!has(k)}).slice(0,3);
 $('#drUh').textContent=scope.length?(p?'Goes well with a build clean':'Often added with this'):'Good places to start';
 $('.dr-u').hidden=!sug.length;$('#drU').innerHTML=sug.map(function(k){return row(k,1)}).join('');
 $('#qfScope').innerHTML=scope.length?'<b>Your scope:</b> '+scope.map(function(k){return C[k].t}).join(', ')+'. <button type="button" data-open-scope>Edit</button>':''}
function add(k){if(!has(k))scope.push(k);paint();var s=$('.scope-btn');s.classList.remove('bump');void s.offsetWidth;s.classList.add('bump')}
document.addEventListener('click',function(e){var t=e.target.closest('button,a');if(!t)return;var d=t.dataset;
 if(d.goto)bd.to(+d.goto);
 if(d.pack){d.pack.split(',').forEach(add);open()}
 else if(d.add){add(d.add);open()}
 else if('openScope' in d)open();
 else if(d.up){add(d.up);$('#drX').focus()}
 else if(d.rm){scope=scope.filter(function(k){return k!=d.rm});paint();$('#drX').focus()}
 else if('next' in d){go((cur+1)%6);$('[data-next]').focus({preventScroll:true})}
 if(d.role)set('role',d.role);if(d.role=='Contractor')service('Post-construction cleaning');if(d.service)service(d.service);if(d.space)set('space',d.space)});
$('#drX').onclick=close;ov.onclick=close;
$('#drQ').onclick=function(){var r=scope.some(function(k){return route.indexOf(k)>-1}),p=scope.some(function(k){return phase.indexOf(k)>-1});if(r||p)service(r&&p?'Both':p?'Post-construction cleaning':'Commercial cleaning');close(false)};
document.addEventListener('keydown',function(e){if(e.key=='Escape'){if(dr.classList.contains('on'))close();else if(nav.classList.contains('on')){menu(false);bg.focus()}else if(mega.classList.contains('on')){mg(false);svB.focus()}}
 if(e.key=='Tab'&&dr.classList.contains('on')){var f=$$('button,a',dr).filter(function(x){return x.offsetParent}),a=document.activeElement;if(e.shiftKey&&a==f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a==f[f.length-1]){e.preventDefault();f[0].focus()}}});

/* quote: one question per floor */
var qf=$('#qf'),E=qf.elements,bld=$('#bld'),QS=$$('.qs',qf),FL=$$('.fl',bld),Q=['service','space','size','when'],at=0,tap=false,adv;
function label(n){var c=$('input[name='+n+']:checked',qf);return c?c.nextSibling.textContent:''}
function done(i){return i<4?!!E[Q[i]].value:qf.classList.contains('sent')}
function firstOpen(){for(var i=0;i<4;i++)if(!done(i))return i;return 4}
function light(){FL.forEach(function(f,i){var t=i<4?label(Q[i]):E.name.value.trim();f.classList.toggle('lit',done(i));f.classList.toggle('can',i!=at&&i<=firstOpen());if(t)$('text',f).textContent=i?t:E.service.value.replace(' cleaning','')});bld.classList.toggle('lit-all',qf.classList.contains('sent'))}
function ask(i,focus){clearTimeout(adv);qf.classList.remove('sent');at=i;QS.forEach(function(q,j){q.classList.toggle('is-on',j==i)});$('#err').textContent='';$('#qBk').hidden=!i;$('#qN').textContent=(i+1)+' of 5';$('#qNx').textContent=i==4?'Request my quote':'Continue';$('#crd').style.transform='translateY('+(660-104*(i+1)+10)+'px)';light();if(focus){var g=$('legend',QS[i]),y=g.getBoundingClientRect().top;g.focus({preventScroll:true});if(y<90||y>innerHeight*.6)scrollBy({top:y-150,behavior:still?'auto':'smooth'})}}
function next(){if(at<4&&!done(at)){$('#err').textContent='Pick one to carry on.';return}ask(at+1,true)}
function set(n,v){E[n].value=v;if(n!='role')ask(firstOpen())}
function service(v){E.service.value=v;when();ask(firstOpen())}
function when(){var pc=E.service.value=='Post-construction cleaning',was=E.when?E.when.value:'',o=pc?['In all three phases','For the rough clean','For the final clean','For the touch-up','Not sure yet']:['Every day','6 days a week','Every weekday','4 times a week','3 times a week','Twice a week','Once a week','Just once','Not sure yet'];
 $('#whL').textContent=pc?'Which phase?':'How often?';$('#whD').textContent=pc?'Handover date, if you have one':'Start date, if you have one';
 $('#whO').innerHTML=o.map(function(x){return'<label><input type="radio" name="when" value="'+x+'"'+(x==was?' checked':'')+'><span>'+x+'</span></label>'}).join('')}
qf.addEventListener('pointerdown',function(e){tap=!!e.target.closest('.op label')});qf.addEventListener('keydown',function(){tap=false});
qf.addEventListener('click',function(e){if(e.target.type!='radio')return;if(e.target.name=='service')when();$('#err').textContent='';light();clearTimeout(adv);if(tap&&at<3)adv=setTimeout(next,still?0:650)});
qf.addEventListener('input',function(e){e.target.removeAttribute('aria-invalid');light()});
$('#qBk').onclick=function(){ask(at-1,true)};$('#qEd').onclick=function(){ask(0,true)};
FL.forEach(function(f,i){f.addEventListener('click',function(){if(f.classList.contains('can'))ask(i,true)})});
when();ask(0);
$('#qq').onsubmit=function(e){e.preventDefault();E.space.value=this.elements.space.value;service(this.elements.s.value);$('#quote').scrollIntoView();$('legend',QS[at]).focus({preventScroll:true})};
qf.onsubmit=function(e){e.preventDefault();if(at<4)return next();if(firstOpen()<4)return ask(firstOpen(),true);var bad=null;[[E.name,E.name.value.trim()],[E.email,E.email.validity.valid&&E.email.value]].forEach(function(x){if(x[1])x[0].removeAttribute('aria-invalid');else{x[0].setAttribute('aria-invalid',true);bad=bad||x[0]}});
 if(bad){$('#err').textContent=bad==E.name?'Please add your name.':'Please add an email address we can reply to.';bad.focus();return}
 $('#err').textContent='';qf.classList.add('sent');light();$('#qOk').focus({preventScroll:true});setTimeout(function(){var y=$('#qOk').getBoundingClientRect().top;if(y<90||y>innerHeight*.6)scrollTo({top:scrollY+y-170,behavior:still?'auto':'smooth'})},80)};

/* reviews: placeholders until the client supplies real ones */
var R=[['They took our second floor from drywall dust to walkthrough-ready, and came back for the touch-up when the painters did.','General contractor','Post-construction clean','site','Before the walkthrough'],['I stopped getting emails about the restrooms. That’s the best review a cleaner can get.','Property manager','Shared areas','lobby','Lobby, Monday 7 am'],['We open at eight and the place is always done. Same crew, same standard, every week.','Office manager','Weekday office clean','desks','Desks, before anyone’s in'],['The glass was the last thing on my list. They had it done before I asked.','Building owner','Interior glass detail','crew2','Glass, both sides']],ri=0,dk=$('#deck'),pos=[['0px','0px','-4deg'],['22px','-8px','3deg'],['-18px','10px','-9deg'],['34px','6px','8deg']];
dk.innerHTML=R.map(function(x){return'<figure class="pc"><img src="images/'+x[3]+'.webp" alt="" loading="lazy" width="390" height="396"><span>'+x[4]+'</span></figure>'}).join('');
$('#dots').innerHTML=R.map(function(x,i){return'<button type="button" aria-label="Review '+(i+1)+'"></button>'}).join('');
function rev(n,anim){var pcs=$$('.pc',dk);if(anim&&!still){var o=pcs[ri];o.classList.remove('out');void o.offsetWidth;o.classList.add('out')}ri=(n+R.length)%R.length;
 pcs.forEach(function(p,i){var d=(i-ri+R.length)%R.length;p.style.setProperty('--x',pos[d][0]);p.style.setProperty('--y',pos[d][1]);p.style.setProperty('--r',pos[d][2]);if(anim&&!still)setTimeout(function(){p.style.zIndex=10-(i-ri+R.length)%R.length},330);else p.style.zIndex=10-d});
 $('#revQ').innerHTML='<blockquote>'+R[ri][0]+'</blockquote><p><b>'+R[ri][1]+'</b><span>'+R[ri][2]+'</span></p>';$$('#dots button').forEach(function(b,i){b.classList.toggle('is-on',i==ri);b.setAttribute('aria-current',i==ri)})}
$('#revP').onclick=function(){rev(ri-1,1)};$('#revN').onclick=dk.onclick=function(){rev(ri+1,1)};$$('#dots button').forEach(function(b,i){b.onclick=function(){if(i!=ri)rev(i,1)}});rev(0);

go(0);
})();
