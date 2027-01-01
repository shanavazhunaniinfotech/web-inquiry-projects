(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var AR='<svg class="ar" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

/* menu */
var bg=$('.burger'),nav=$('#nav');
function menu(o){nav.classList.toggle('on',o);bg.setAttribute('aria-expanded',o);document.body.classList.toggle('lock',o)}
bg.onclick=function(){menu(!nav.classList.contains('on'))};
nav.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});
matchMedia('(min-width:1041px)').addEventListener('change',function(){menu(false)});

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
$$('.who-row').forEach(function(r){$('button',r).onclick=function(){if(r.classList.contains('is-on'))return;
 $$('.who-row').forEach(function(o){var on=o==r;o.classList.toggle('is-on',on);$('button',o).setAttribute('aria-expanded',on)});
 $$('.who-r img').forEach(function(i){i.classList.remove('was');if(i.classList.contains('is-on')){i.classList.remove('is-on');i.classList.add('was')}if(i.dataset.k==r.dataset.img)i.classList.add('is-on')})}});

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

/* ring */
var ring=$('#ring'),P=$('#ringP'),cur=0;
route.forEach(function(k,i){var a=(i*60-90)*Math.PI/180,b=document.createElement('button');b.type='button';b.className='node';b.id='n-'+k;b.setAttribute('role','tab');b.setAttribute('aria-controls','stop');b.textContent=C[k].n;b.style.left=50+43.7*Math.cos(a)+'%';b.style.top=50+43.7*Math.sin(a)+'%';b.onclick=function(){go(i)};
 b.onkeydown=function(e){var d=/Right|Down/.test(e.key)?1:/Left|Up/.test(e.key)?-1:0;if(d){e.preventDefault();go((cur+d+6)%6);$('#n-'+route[cur]).focus()}};
 ring.appendChild(b);var m=new Image();m.src='images/'+C[k].i+'.webp';m.alt='';m.loading='lazy';P.appendChild(m)});
function go(i){cur=i;var k=route[i],c=C[k];
 $$('.node').forEach(function(n,j){n.setAttribute('aria-selected',j==i);n.tabIndex=j==i?0:-1});
 $$('img',P).forEach(function(m,j){m.classList.toggle('is-on',j==i)});
 $('.r1').style.strokeDasharray=(i?i*100/6:.01)+' 100';
 $('#stop').innerHTML='<h3>'+c.t+'</h3><p>'+c.d+'</p><ul>'+c.l.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul><div class="row"><button type="button" class="btn btn-k" data-add="'+k+'">Add to my scope</button><button type="button" class="btn" data-next>Next stop '+AR+'</button></div>';paint()}

/* phases */
$$('.ph').forEach(function(p){function on(){$$('.ph').forEach(function(o){o.classList.toggle('is-on',o==p)})}p.addEventListener('click',on);p.addEventListener('focus',on);if(matchMedia('(hover:hover) and (min-width:1041px)').matches)p.addEventListener('mouseenter',on)});

/* scope drawer */
var dr=$('#dr'),ov=$('#ov'),back;
function open(){back=document.activeElement;dr.inert=false;dr.classList.add('on');ov.classList.add('on');document.body.classList.add('lock');$('#drX').focus()}
function close(r){dr.inert=true;dr.classList.remove('on');ov.classList.remove('on');document.body.classList.remove('lock');if(r!==false&&back&&back.isConnected)back.focus()}
function row(k,add){var c=C[k];return'<li><img src="images/'+c.i+'.webp" alt="" width="68" height="68"><div><b>'+c.t+'</b><span>'+(c.s||'Regular commercial visit')+'</span></div><button type="button" '+(add?'data-up="'+k+'" aria-label="Add '+c.t+'">Add':'data-rm="'+k+'" aria-label="Remove '+c.t+'">Remove')+'</button></li>'}
function paint(){
 try{localStorage.setItem('cpc-scope',JSON.stringify(scope))}catch(e){}
 $('[data-count]').textContent=scope.length;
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
 var q=$('#qfScope');if(q){q.hidden=!scope.length;q.innerHTML='<b>Your scope:</b> '+scope.map(function(k){return C[k].t}).join(', ')+'. <button type="button" data-open-scope>Edit</button>'}}
function add(k){if(!has(k))scope.push(k);paint();var s=$('.scope-btn');s.classList.remove('bump');void s.offsetWidth;s.classList.add('bump')}
document.addEventListener('click',function(e){var t=e.target.closest('button,a');if(!t)return;var d=t.dataset;
 if(d.add){add(d.add);open()}
 else if('openScope' in d)open();
 else if(d.up){add(d.up);$('#drX').focus()}
 else if(d.rm){scope=scope.filter(function(k){return k!=d.rm});paint();$('#drX').focus()}
 else if('next' in d){go((cur+1)%6);$('[data-next]').focus({preventScroll:true})}
 if(d.role)set('role',d.role);if(d.role=='Contractor')service('Post-construction cleaning');if(d.service)service(d.service);if(d.space)set('space',d.space)});
$('#drX').onclick=close;ov.onclick=close;
$('#drQ').onclick=function(){var r=scope.some(function(k){return route.indexOf(k)>-1}),p=scope.some(function(k){return phase.indexOf(k)>-1});if(r||p)service(r&&p?'Both':p?'Post-construction cleaning':'Commercial cleaning');close(false)};
document.addEventListener('keydown',function(e){if(e.key=='Escape'){if(dr.classList.contains('on'))close();else if(nav.classList.contains('on')){menu(false);bg.focus()}}
 if(e.key=='Tab'&&dr.classList.contains('on')){var f=$$('button,a',dr).filter(function(x){return x.offsetParent}),a=document.activeElement;if(e.shiftKey&&a==f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a==f[f.length-1]){e.preventDefault();f[0].focus()}}});

/* quote form */
var qf=$('#qf');
function set(n,v){qf.elements[n].value=v}
function service(v){$$('[name=service]',qf).forEach(function(r){r.checked=r.value==v});when()}
function when(){var s=qf.elements.service.value,pc=s=='Post-construction cleaning';$('#whenL span').textContent=pc?'Which phase?':'How often?';
 qf.elements.when.innerHTML=(pc?['All three phases','Rough clean','Final clean','Touch-up','Not sure yet']:['Every weekday','2 or 3 times a week','Weekly','One-off clean','Not sure yet']).map(function(o){return'<option>'+o+'</option>'}).join('')}
$$('[name=service]',qf).forEach(function(r){r.onchange=when});when();
var SZ=['Under 1,000 sq ft','1,000 sq ft','2,500 sq ft','5,000 sq ft','10,000 sq ft','25,000 sq ft','50,000 sq ft','100,000 sq ft','Over 100,000 sq ft'];
function sz(){var v=SZ[$('#sz').value];$('#szO').textContent=v;$('#sz').setAttribute('aria-valuetext',v)}$('#sz').oninput=sz;sz();
$('#qq').onsubmit=function(e){e.preventDefault();service(this.elements.s.value);set('space',this.elements.space.value);qf.scrollIntoView();qf.elements.name.focus({preventScroll:true})};
qf.onsubmit=function(e){e.preventDefault();var nm=qf.elements.name,em=qf.elements.email,bad=null;
 [[nm,nm.value.trim()],[em,em.validity.valid&&em.value]].forEach(function(x){x[0].setAttribute('aria-invalid',!x[1]);if(!x[1]&&!bad)bad=x[0]});
 if(bad){$('#err').textContent=bad==nm?'Please add your name.':'Please add an email address we can reply to.';bad.focus();return}
 var d=document.createElement('div');d.className='done';d.tabIndex=-1;d.innerHTML='<h3></h3><p>This is a design preview, so nothing was sent. On the live site this request would go straight to your inbox.</p><dl></dl>';
 $('h3',d).textContent='Thanks, '+nm.value.trim().split(' ')[0]+'. Request ready.';
 [['Service',qf.elements.service.value],['Space',qf.elements.space.value],['Size',SZ[$('#sz').value]],['Timing',qf.elements.when.value]].forEach(function(x){var v=document.createElement('div');v.innerHTML='<dt>'+x[0]+'</dt><dd></dd>';$('dd',v).textContent=x[1];$('dl',d).appendChild(v)});
 [].slice.call(qf.children).forEach(function(c){c.hidden=true});qf.appendChild(d);d.focus({preventScroll:true});qf.scrollIntoView({block:'center'})};

/* reviews: placeholders until the client supplies real ones */
var R=[['They took our second floor from drywall dust to walkthrough-ready, and came back for the touch-up when the painters did.','General contractor'],['I stopped getting emails about the restrooms. That’s the best review a cleaner can get.','Property manager'],['We open at eight and the place is always done. Same crew, same standard, every week.','Office manager']],ri=0;
function rev(d){ri=(ri+d+3)%3;$('#revQ').innerHTML='<blockquote>'+R[ri][0]+'</blockquote><p>'+R[ri][1]+' (sample)</p>';$('#revI').textContent=(ri+1)+' of 3'}
$('#revP').onclick=function(){rev(-1)};$('#revN').onclick=function(){rev(1)};rev(0);

go(0);
var g=$('.gone');if('IntersectionObserver' in window)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){g.classList.add('go');o.disconnect()}},{threshold:.8}).observe(g);
})();
