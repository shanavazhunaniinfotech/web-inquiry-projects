(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))},still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function pick(list,i,c){list.forEach(function(x,j){x.classList.toggle(c||'on',j==i)})}

/* announcement display */
(function(){var a=$$('.ann-v a'),p=$('#annP'),i=0,paused=still,hold=false,b=$('#ann');
 function show(n){var o=a[i];i=n%a.length;a.forEach(function(x,j){x.classList.remove('out');x.classList.toggle('on',j==i);x.tabIndex=j==i?0:-1;x.setAttribute('aria-hidden',j!=i)});if(o!=a[i])o.classList.add('out')}
 show(0);p.setAttribute('aria-pressed',paused);setInterval(function(){if(!paused&&!hold&&!document.hidden)show(i+1)},4600);
 p.onclick=function(){paused=!paused;p.setAttribute('aria-pressed',paused);p.setAttribute('aria-label',paused?'Play announcements':'Pause announcements')};
 b.onmouseenter=function(){hold=true};b.onmouseleave=function(){hold=false};$('#annX').onclick=function(){b.hidden=true;paused=true;size()}})();

/* menu */
var dir=$('#dir'),mb;
function menu(o){if(o)mb=document.activeElement;dir.inert=!o;dir.classList.toggle('on',o);$('#mn').setAttribute('aria-expanded',o);document.body.classList.toggle('lock',o);if(o)$('#dirX').focus();else if(mb)mb.focus({preventScroll:true})}
$('#mn').onclick=$('#mn2').onclick=function(){menu(true)};$('#dirX').onclick=function(){menu(false)};
$$('a',dir).forEach(function(x){x.addEventListener('click',function(){mb=null;menu(false)})});

/* the ride: floor indicator, hero doors and corridor follow the scroll */
var hero=$('#hero'),top9=$('#top'),com=$('#commercial'),trk=$('#trk'),man=$('#man'),cs=$('.com-s'),secs=$$('[data-f]'),rail=$$('#rail a'),intro=still?1:0,span=0,pin,fl='',raf=0;
function size(){pin=matchMedia('(min-width:901px)').matches&&!still;com.classList.toggle('pin',pin);span=pin?trk.scrollWidth-cs.clientWidth:0;com.style.height=pin?(innerHeight+span*.72)+'px':'';frame()}
function ease(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
function frame(){raf=0;var vh=innerHeight,r=top9.getBoundingClientRect(),run=r.height-hero.offsetHeight,k=run>10?Math.max(0,Math.min(1,(-r.top-run*.12)/(run*.88))):0;
 hero.style.setProperty('--op',(ease(intro)*(1-ease(k))*.955).toFixed(4));hero.classList.toggle('shut',k>.5);
 if(pin){var c=com.getBoundingClientRect(),p=Math.max(0,Math.min(1,-c.top/(c.height-vh||1)));trk.style.transform='translate3d('+(-p*span)+'px,0,0)';var w=Math.sin(p*span/38)*17;$('#lg1').style.transform='rotate('+w+'deg)';$('#lg2').style.transform='rotate('+-w+'deg)';man.style.translate='0 '+(-Math.abs(Math.sin(p*span/38))*4)+'px'}
 else trk.style.transform='';
 var n=0;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<vh*.5)n=i});var f=secs[n].dataset.f;
 if(f!=fl){fl=f;$('#flr').textContent=f;$('.dial').classList.toggle('sm',n>0);$('#ndl').style.transform='rotate('+(-n*18)+'deg)';rail.forEach(function(x){if(x.dataset.s==secs[n].id)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current')});$('#rail').classList.toggle('hide',f=='B')}}
function ask4(){if(!raf)raf=requestAnimationFrame(frame)}
addEventListener('scroll',ask4,{passive:true});addEventListener('resize',size);addEventListener('load',size);
if(!still){if(scrollY>100)intro=1;else{var t0;setTimeout(function(){requestAnimationFrame(function f(t){t0=t0||t;intro=Math.min(1,(t-t0)/1500);frame();if(intro<1)requestAnimationFrame(f)})},450)}}
trk.addEventListener('focusin',function(e){if(!pin)return;cs.scrollLeft=0;var b=e.target.getBoundingClientRect(),x=b.left-trk.getBoundingClientRect().left;if(b.left<60||b.right>cs.clientWidth-60)scrollTo({top:com.offsetTop+Math.max(0,Math.min(span,x-cs.clientWidth*.35))*.72,behavior:'instant'})});

/* four doors */
var shs=$$('.sh');shs.forEach(function(s,i){var b=$('button',s);function go(){pick(shs,i);shs.forEach(function(x,j){$('h3 button',x).setAttribute('aria-expanded',j==i)})}b.onclick=go;s.addEventListener('click',function(){if(!s.classList.contains('on'))go()})});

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

/* build layers */
(function(){var L=$$('#phs>li'),P=$$('.pt'),n=0,tm;function go(i){n=i;pick(L,i);L.forEach(function(l,j){$('button',l).setAttribute('aria-expanded',j==i)});P.forEach(function(p,j){p.classList.toggle('on',j==i);p.classList.toggle('past',j<i)})}
 go(0);L.forEach(function(l,i){$('button',l).onclick=function(){clearInterval(tm);go(i)}});P.forEach(function(p,i){p.onclick=function(){clearInterval(tm);go(i)}});
 if(!still&&window.IntersectionObserver)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();tm=setInterval(function(){if(n>2)return clearInterval(tm);go(n+1)},3400)}},{threshold:.5}).observe($('#iso'))})();

/* directory board */
(function(){var I=$$('#spI img'),A=$$('#spL a');A.forEach(function(a,i){a.onmouseenter=a.onfocus=function(){if(a.classList.contains('on'))return;I.forEach(function(m){m.classList.toggle('was',m.classList.contains('on'))});pick(I,i);pick(A,i)}})})();

/* crew: the doors close, someone else steps in */
(function(){var B=$$('#crb button'),I=$$('#lift img'),D=$$('#crd .cd'),l=$('#lift'),tm;B.forEach(function(b,i){b.onclick=function(){B.forEach(function(x){x.setAttribute('aria-pressed',x==b)});pick(D,i);clearTimeout(tm);if(still)return pick(I,i);l.classList.add('shut');tm=setTimeout(function(){pick(I,i);l.classList.remove('shut')},620)}})})();

/* days per week */
var D=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],days=[1,0,1,0,1,0,0];
var WV=['Not sure yet','Once a week','Twice a week','3 times a week','4 times a week','Every weekday','6 days a week','Every day'];
$('#days').innerHTML=D.map(function(d,i){return'<button type="button" data-d="'+i+'" aria-pressed="'+!!days[i]+'">'+d+'</button>'}).join('');
function wk(){var n=days.reduce(function(a,b){return a+b},0),t=n==7?'Every day. The building never gets ahead of us.':n==5&&!days[5]&&!days[6]?'Every weekday, ready before your team is.':n==1?'One visit a week, on '+D[days.indexOf(1)]+'.':n?n+' visits a week, on '+D.filter(function(d,i){return days[i]}).join(', ')+'.':'Pick the days that suit your building.';$('#wkT').textContent=t;return n}
$('#days').onclick=function(e){var b=e.target.closest('button');if(!b)return;var i=+b.dataset.d;days[i]=days[i]?0:1;b.setAttribute('aria-pressed',!!days[i]);wk()};
$('#wkQ').onclick=function(){service('Commercial cleaning');set('when',WV[wk()])};wk();

/* scope drawer */
var dr=$('#dr'),ov=$('#ov'),back;
function open(){back=document.activeElement;dr.inert=false;dr.classList.add('on');ov.classList.add('on');document.body.classList.add('lock');$('#drX').focus()}
function close(r){dr.inert=true;dr.classList.remove('on');ov.classList.remove('on');document.body.classList.remove('lock');if(r!==false&&back&&back.isConnected)back.focus()}
function row(k,add){var c=C[k];return'<li><img src="../images/'+c.i+'.webp" alt="" width="68" height="68"><div><b>'+c.t+'</b><span>'+(c.s||'Regular commercial visit')+'</span></div><button type="button" '+(add?'data-up="'+k+'" aria-label="Add '+c.t+'">Add':'data-rm="'+k+'" aria-label="Remove '+c.t+'">Remove')+'</button></li>'}
function paint(){
 try{localStorage.setItem('cpc-scope',JSON.stringify(scope))}catch(e){}
 $$('[data-count]').forEach(function(x){x.textContent=scope.length});
 $$('[data-add]').forEach(function(b){var h=has(b.dataset.add);b.classList.toggle('added',h);b.textContent=h?'In your scope':'Add to my scope'});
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
 if(d.pack){d.pack.split(',').forEach(add);open()}
 else if(d.add){add(d.add);open()}
 else if('openScope' in d)open();
 else if(d.up){add(d.up);$('#drX').focus()}
 else if(d.rm){scope=scope.filter(function(k){return k!=d.rm});paint();$('#drX').focus()}
 if(d.role)set('role',d.role);if(d.role=='Contractor')service('Post-construction cleaning');if(d.service)service(d.service);if(d.space)set('space',d.space)});
$('#drX').onclick=close;ov.onclick=close;
$('#drQ').onclick=function(){var r=scope.some(function(k){return route.indexOf(k)>-1}),p=scope.some(function(k){return phase.indexOf(k)>-1});if(r||p)service(r&&p?'Both':p?'Post-construction cleaning':'Commercial cleaning');close(false)};
document.addEventListener('keydown',function(e){if(e.key=='Escape'){if(dr.classList.contains('on'))close();else if(dir.classList.contains('on'))menu(false)}
 var box=dr.classList.contains('on')?dr:dir.classList.contains('on')?dir:null;if(e.key=='Tab'&&box){var f=$$('button,a',box).filter(function(x){return x.offsetParent}),a=document.activeElement;if(e.shiftKey&&a==f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a==f[f.length-1]){e.preventDefault();f[0].focus()}}});

/* quote: one question per floor */
var qf=$('#qf'),E=qf.elements,QS=$$('.qs',qf),Q=['service','space','size','when'],at=0,tap=false,adv;
function label(n){var c=$('input[name='+n+']:checked',qf);return c?c.nextSibling.textContent:''}
function done(i){return i<4?!!E[Q[i]].value:qf.classList.contains('sent')}
function firstOpen(){for(var i=0;i<4;i++)if(!done(i))return i;return 4}
function light(){var n=0;for(var i=0;i<5;i++)if(done(i))n++;var s=qf.classList.contains('sent');$('#port').style.setProperty('--op',s?.94:n*.12);$('#port').classList.toggle('sent',s);$('#pNd').style.transform='rotate('+(at*45)+'deg)';$$('#pNum text').forEach(function(t,k){t.classList.toggle('on',s||k==at)})}
function ask(i,focus){clearTimeout(adv);qf.classList.remove('sent');at=i;QS.forEach(function(q,j){q.classList.toggle('is-on',j==i)});$('#err').textContent='';$('#qBk').hidden=!i;$('#qN').textContent=(i+1)+' of 5';$('#qNx').textContent=i==4?'Request my quote':'Continue';light();if(focus){var g=$('legend',QS[i]),y=g.getBoundingClientRect().top;g.focus({preventScroll:true});if(y<90||y>innerHeight*.6)scrollBy({top:y-150,behavior:still?'auto':'smooth'})}}
function next(){if(at<4&&!done(at)){$('#err').textContent='Pick one to carry on.';return}ask(at+1,true)}
function set(n,v){E[n].value=v;if(n!='role')ask(firstOpen())}
function service(v){E.service.value=v;when();ask(firstOpen())}
function when(){var pc=E.service.value=='Post-construction cleaning',was=E.when?E.when.value:'',o=pc?['In all three phases','For the rough clean','For the final clean','For the touch-up','Not sure yet']:['Every day','6 days a week','Every weekday','4 times a week','3 times a week','Twice a week','Once a week','Just once','Not sure yet'];
 $('#whL').textContent=pc?'Which phase?':'How often?';$('#whD').textContent=pc?'Handover date, if you have one':'Start date, if you have one';
 $('#whO').innerHTML=o.map(function(x){return'<label><input type="radio" name="when" value="'+x+'"'+(x==was?' checked':'')+'><span><i></i>'+x+'</span></label>'}).join('')}
qf.addEventListener('pointerdown',function(e){tap=!!e.target.closest('.op label')});qf.addEventListener('keydown',function(){tap=false});
qf.addEventListener('click',function(e){if(e.target.type!='radio')return;if(e.target.name=='service')when();$('#err').textContent='';light();clearTimeout(adv);if(tap&&at<3)adv=setTimeout(next,still?0:650)});
qf.addEventListener('input',function(e){e.target.removeAttribute('aria-invalid');light()});
$('#qBk').onclick=function(){ask(at-1,true)};$('#qEd').onclick=function(){ask(0,true)};
[1,2,3,4,5].forEach(function(n,i){var a=(180-i*45)*Math.PI/180;$('#pNum').innerHTML+='<text x="'+(160+112*Math.cos(a))+'" y="'+(163-112*Math.sin(a))+'">'+n+'</text>'});when();ask(0);
qf.onsubmit=function(e){e.preventDefault();if(at<4)return next();if(firstOpen()<4)return ask(firstOpen(),true);var bad=null;[[E.name,E.name.value.trim()],[E.email,E.email.validity.valid&&E.email.value]].forEach(function(x){if(x[1])x[0].removeAttribute('aria-invalid');else{x[0].setAttribute('aria-invalid',true);bad=bad||x[0]}});
 if(bad){$('#err').textContent=bad==E.name?'Please add your name.':'Please add an email address we can reply to.';bad.focus();return}
 $('#err').textContent='';qf.classList.add('sent');light();$('#qOk').focus({preventScroll:true});setTimeout(function(){var y=$('#qOk').getBoundingClientRect().top;if(y<90||y>innerHeight*.6)scrollTo({top:scrollY+y-170,behavior:still?'auto':'smooth'})},80)};

/* reviews: placeholders until the client supplies real ones */
var R=[['They took our second floor from drywall dust to walkthrough‑ready, and came back for the touch‑up when the painters did.','General contractor','Post-construction clean','site'],['I stopped getting emails about the restrooms. That’s the best review a cleaner can get.','Property manager','Shared areas','lobby'],['We open at eight and the place is always done. Same crew, same standard, every week.','Office manager','Weekday office clean','desks'],['The glass was the last thing on my list. They had it done before I asked.','Building owner','Interior glass detail','crew2']],ri=0;
$('#shaft>div').innerHTML=R.map(function(x){return'<img src="../images/'+x[3]+'.webp" alt="" loading="lazy" width="460" height="600">'}).join('');
function rev(n){var d=n<ri?-1:1;ri=(n+R.length)%R.length;$('#shaft>div').style.transform='translateY('+(-ri*25)+'%)';$('#revC').textContent=ri+1;$('#revQ').innerHTML='<div class="rq '+(d<0?'dn':'')+'"><blockquote>'+R[ri][0]+'</blockquote><p><b>'+R[ri][1]+'</b>'+R[ri][2]+'</p></div>'}
$('#revP').onclick=function(){rev(ri-1)};$('#revN').onclick=function(){rev(ri+1)};rev(0);

/* questions */
$$('.fq button').forEach(function(b){b.onclick=function(){var f=b.closest('.fq'),o=!f.classList.contains('on');f.classList.toggle('on',o);b.setAttribute('aria-expanded',o)}});

/* stairs arrive one tread at a time */
if(!still&&window.IntersectionObserver){var sr=$('.stairs');sr.classList.add('wait');new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();sr.classList.remove('wait')}},{threshold:.3}).observe(sr)}
paint();size();
})();
