(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var SITE='https://dietdiscipline.com/';
var ACTS=['Prioritize','Check your situation','Optional','No change supported'];
var EV={'Established in people':3,'Limited in people':2,'Lab or animal signal':1};
var bySlug={};DIRTY.forEach(function(d){bySlug[d.slug]=d});
function evBars(ev){return '<span class="ev e'+EV[ev]+'" role="img" aria-label="'+esc(ev)+'"><i></i><i></i><i></i></span>'}
function tag(act){return '<span class="tag a'+ACTS.indexOf(act)+'">'+esc(act)+'</span>'}
/* first sentence of the site's own swap text */
function firstSwap(d){var s=(d.swaps[0]||''),m=s.match(/^.*?[.!?](?=\s+[A-Z])/);return m?m[0]:s}

/* ---------- shopping list ---------- */
var KEY='dd-list',list=[];
try{list=JSON.parse(localStorage.getItem(KEY)||'[]').filter(function(k){return typeof k==='string'&&((k[0]==='f'&&FOODS[k.slice(2)])||(k[0]==='s'&&bySlug[k.slice(2)]))})}catch(e){list=[]}
function has(k){return list.indexOf(k)>-1}
function toggle(k){
  if(has(k)){list=list.filter(function(x){return x!==k});toast('Removed from your list')}
  else{list.push(k);toast('Added to your list')}
  sync();
}
function sync(){
  try{localStorage.setItem(KEY,JSON.stringify(list))}catch(e){}
  $$('[data-count]').forEach(function(n){n.textContent=list.length});
  $$('[data-add]').forEach(function(b){paintAdd(b)});
  drawList();
}
function paintAdd(b){var on=has(b.dataset.add);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.textContent=on?'On your list':(b.dataset.label||'Add to list')}
function addBtn(k,label,name){return '<button type="button" class="add'+(has(k)?' on':'')+'" aria-pressed="'+has(k)+'" data-add="'+k+'" data-label="'+label+'" aria-label="'+label+': '+esc(name)+'">'+(has(k)?'On your list':label)+'</button>'}
var toastT;function toast(t){var n=$('#toast');n.textContent=t;n.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){n.classList.remove('on')},1700)}

function covered(foods){var c={};Object.keys(NUTRIENTS).forEach(function(n){if(NUTRIENTS[n].some(function(r){return foods.indexOf(r[0])>-1}))c[n]=1});return c}
function suggestions(foods){
  /* suggest the foods that add the most nutrients the list does not have yet */
  var have=covered(foods),out=[],pool=Object.keys(FOODS).filter(function(f){return foods.indexOf(f)<0&&f!=='moringa'&&f!=='turmeric'});
  for(var i=0;i<3;i++){
    var best=null,gain=[];
    pool.forEach(function(f){var g=Object.keys(NUTRIENTS).filter(function(n){return !have[n]&&NUTRIENTS[n].some(function(r){return r[0]===f})});if(g.length>gain.length){best=f;gain=g}});
    if(!best)break;
    out.push({f:best,g:gain});gain.forEach(function(n){have[n]=1});pool.splice(pool.indexOf(best),1);
  }
  return out;
}
function foodRow(f,sub,btn){return '<div class="it"><img src="assets/food/'+f+'.webp" alt="" width="64" height="64"><div><b>'+esc(FOODS[f].name)+'</b><small>'+esc(sub)+'</small></div>'+btn+'</div>'}
var KIT=[['prod3','Glass meal prep containers','10 pack, 22 oz','m-mcirco-10-pack-22-oz-glass-meal-prep-containers'],['prod2','Digital food scale','For checking a real serving','kitchentour-digital-food-scale'],['prod1','Large salad spinner','OXO Good Grips','oxo-good-grips-large-salad-spinner-6-22-qt']];
function drawList(){
  var foods=list.filter(function(k){return k[0]==='f'}).map(function(k){return k.slice(2)}),sw=list.filter(function(k){return k[0]==='s'}).map(function(k){return bySlug[k.slice(2)]});
  var h='',total=Object.keys(NUTRIENTS).length;
  if(!list.length)h+='<h3>Nothing here yet</h3><p>Add whole foods and swaps as you explore, then take the list to the store. These three cover the most tracked nutrients between them.</p>';
  if(foods.length){
    h+='<h3>Buy</h3>'+foods.map(function(f){return foodRow(f,'Serving: '+FOODS[f].serve,'<button class="rm" type="button" data-rm="f:'+f+'" aria-label="Remove '+esc(FOODS[f].name)+'">Remove</button>')}).join('');
    var c=Object.keys(covered(foods));
    h+='<div class="cover"><p>'+c.length+' of '+total+' tracked nutrients covered</p><div class="dots">'+Object.keys(NUTRIENTS).map(function(n){return '<i class="'+(c.indexOf(n)>-1?'on':'')+'" title="'+esc(n)+'"></i>'}).join('')+'</div><small>Covered means one food on your list gives at least 10% of the US Daily Value per serving. It\'s a way to compare foods, not a target.</small></div>';
  }
  if(sw.length)h+='<h3>Look for on the label</h3>'+sw.map(function(d){return '<div class="it sw"><div><b>'+esc(d.title)+'</b><small>'+esc(firstSwap(d))+'</small></div><button class="rm" type="button" data-rm="s:'+d.slug+'" aria-label="Remove '+esc(d.title)+'">Remove</button></div>'}).join('');
  var sg=suggestions(foods);
  if(sg.length)h+='<div class="noprint"><h3>'+(foods.length?'Fills a gap in your list':'Start with these')+'</h3>'+sg.map(function(s){return foodRow(s.f,(foods.length?'Adds ':'Carries ')+s.g.slice(0,3).join(', ')+(s.g.length>3?' and '+(s.g.length-3)+' more':''),addBtn('f:'+s.f,'Add',FOODS[s.f].name))}).join('')+'</div>';
  h+='<div class="noprint"><h3>For the kitchen</h3><p class="fine">Affiliate links. They may earn a small commission at no extra cost to you.</p>'+KIT.map(function(p){return '<div class="it"><img src="assets/'+p[0]+'.webp" alt="" width="64" height="64"><div><b>'+p[1]+'</b><small>'+p[2]+'</small></div><a class="more" href="'+SITE+'product/'+p[3]+'/" aria-label="View '+p[1]+'">View</a></div>'}).join('')+
  '<div class="dr-coach"><b>Buying it is one thing. Eating it is another.</b><p>Coaching is eight weeks of one small step at a time.</p><a class="more" href="'+SITE+'coaching/">See coaching</a></div></div>';
  var body=$('#drBody'),y=body.scrollTop;body.innerHTML=h;body.scrollTop=y;
  $('#drFoot').innerHTML=list.length?'<button class="btn" type="button" id="copyList">Copy list</button><button class="btn ghost" type="button" id="printList">Print it</button>':'';
}
function listText(){
  var f=list.filter(function(k){return k[0]==='f'}).map(function(k){return '- '+FOODS[k.slice(2)].name}),s=list.filter(function(k){return k[0]==='s'}).map(function(k){var d=bySlug[k.slice(2)];return '- '+d.title+': '+firstSwap(d)});
  return 'My shopping list\n'+(f.length?'\nBuy\n'+f.join('\n')+'\n':'')+(s.length?'\nLook for on the label\n'+s.join('\n')+'\n':'');
}
var dr=$('#drawer'),scrim=$('#scrim'),back;
function openList(){back=document.activeElement;dr.inert=false;dr.classList.add('open');scrim.hidden=false;document.documentElement.style.overflow='hidden';$('#drClose').focus()}
function closeList(){if(!dr.classList.contains('open'))return;dr.classList.remove('open');dr.inert=true;scrim.hidden=true;document.documentElement.style.overflow='';if(back)back.focus()}
scrim.addEventListener('click',closeList);$('#drClose').addEventListener('click',closeList);
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){closeList();menu(false)}
  if(e.key==='Tab'&&dr.classList.contains('open')){
    var f=$$('a[href],button',dr),a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}
    else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
  }
});
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-add],[data-rm],[data-open-list],#copyList,#printList');if(!t)return;
  if(t.dataset.add||t.dataset.rm){var inDr=dr.contains(t);toggle(t.dataset.add||t.dataset.rm);if(inDr&&!dr.contains(document.activeElement))$('#drClose').focus()}
  else if(t.id==='copyList'){
    var ok=function(){toast('List copied')},no=function(){toast('Copy was blocked. Try Print instead')};
    if(navigator.clipboard)navigator.clipboard.writeText(listText()).then(ok,no);else no();
  }
  else if(t.id==='printList')window.print();
  else openList();
});

/* ---------- menu ---------- */
var burger=$('.burger'),nav=$('#nav');
function menu(o){nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)}
burger.addEventListener('click',function(){menu(!nav.classList.contains('open'))});
nav.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});

/* ---------- hero package ---------- */
var HERO=[['Enriched flour, water, '],['high fructose corn syrup','high-fructose-corn-syrup-2'],[', '],['soybean oil','refined-seed-oils'],[', salt, yeast, '],['azodicarbonamide','ada'],[', calcium propionate, '],['Red 40','red-dye'],[', '],['BHT','bht-butylated-hydroxytoluene'],['.']];
/* find entries by matching, so this never depends on slug spelling */
function lookup(name){var h=ddLdMatchLabel(name,DIRTY);return h.length?h[0].e:null}
var hl=$('#heroList');
HERO.forEach(function(p){
  if(!p[1]){hl.appendChild(document.createTextNode(p[0]));return}
  var d=lookup(p[0]);if(!d){hl.appendChild(document.createTextNode(p[0]));return}
  var b=document.createElement('button');b.type='button';b.textContent=p[0];b.setAttribute('aria-pressed','false');
  b.addEventListener('click',function(){heroShow(d,b)});hl.appendChild(b);
});
function heroShow(d,b){
  $$('button',hl).forEach(function(x){x.setAttribute('aria-pressed',x===b)});
  $('#heroCard').innerHTML='<b>'+esc(d.title)+'</b><p class="pb-row"><span>Evidence</span><span>'+esc(d.ev)+'</span></p><p class="pb-row"><span>What was found</span><span>'+esc(d.scope)+'</span></p><p class="pb-row"><span>What to do</span><span>'+esc(d.act)+'</span></p>';
}
var hb=$('button',hl);if(hb)heroShow(lookup(hb.textContent),hb);

/* ---------- decoder ---------- */
var EXAMPLE='Enriched flour (wheat flour, niacin, reduced iron), water, high fructose corn syrup, soybean oil, salt, yeast, azodicarbonamide, monoglycerides, calcium propionate, artificial color (Red 40), BHT added to preserve freshness.';
var ing=$('#ing'),out=$('#decOut');
var EMPTY='<div class="dec-empty"><p class="verdict">Your results show up here</p><ol><li><b>What was found</b>The exact name on your label, matched to an entry.</li><li><b>How strong the evidence is</b>From established in people to a lab or animal signal.</li><li><b>What to use instead</b>Save the swaps you like to your shopping list.</li></ol></div>';
out.innerHTML=EMPTY;
function decode(){
  var raw=ing.value;
  if(!raw.trim()){out.innerHTML='<p class="verdict">Paste an ingredient list first</p><p style="margin-top:14px">Or press “Try an example” to see how it works.</p>';return}
  var hits=ddLdMatchLabel(raw,DIRTY),skipped=hits.skipped||[],terms=hits.filter(function(h){return h.e.explainer});
  hits=hits.filter(function(h){return !h.e.explainer}).sort(function(a,b){return ACTS.indexOf(a.e.act)-ACTS.indexOf(b.e.act)||EV[b.e.ev]-EV[a.e.ev]});
  var h='<p class="verdict">'+(hits.length?hits.length+(hits.length===1?' entry':' entries')+' matched your label':'No matching names found')+'</p>';
  if(skipped.length)h+='<p style="margin-top:12px">Not counted, because the text says the product doesn\'t have '+(skipped.length>1?'them':'it')+': <b>'+skipped.map(esc).join(', ')+'</b>.</p>';
  if(!hits.length)h+='<p style="margin-top:14px">This is not a safety or health rating. It only covers a set list of names, and unusual spellings can be missed. Check the portion, the added sugar and the sodium too.</p>';
  hits.forEach(function(x){var d=x.e;
    h+='<article class="hit"><div class="hit-top"><h3>'+esc(d.title)+'</h3>'+tag(d.act)+'</div><p class="found">On your label as <b>'+x.found.map(esc).join(', ')+'</b>. Evidence: '+esc(d.ev.toLowerCase())+'.</p>'+(d.note?'<p class="found">'+esc(d.note)+'</p>':'')+
    (d.swaps.length?'<p class="swap"><b>Instead:</b> '+esc(firstSwap(d))+'</p>':'')+'<div class="hit-act">'+(d.swaps.length?addBtn('s:'+d.slug,'Save swap',d.title):'')+'<a href="'+esc(d.link)+'">Read the evidence</a></div></article>'});
  terms.forEach(function(x){h+='<article class="hit"><h3>'+esc(x.e.title)+'</h3><p class="found">A label term explained, not a rating.</p><div class="hit-act"><a href="'+esc(x.e.link)+'">What it does and doesn\'t tell you</a></div></article>'});
  if(hits.length)h+='<p class="fine" style="margin-top:16px">Not a safety score. It can\'t see how processed a food is.</p>';
  out.innerHTML=h;out.scrollTop=0;
  if(window.innerWidth<=1000)out.scrollIntoView({block:'start'});
}
$('#decGo').addEventListener('click',decode);
$('#decDemo').addEventListener('click',function(){ing.value=EXAMPLE;decode()});
ing.addEventListener('keydown',function(e){if((e.metaKey||e.ctrlKey)&&e.key==='Enter')decode()});
ing.addEventListener('input',function(){if(!ing.value.trim())out.innerHTML=EMPTY;else if($('.hit',out))out.innerHTML='<p class="verdict">Label changed. Check it again</p>'});

/* ---------- dirty list ---------- */
var dt=$('#dirtyTabs'),dout=$('#dirtyOut');
dt.innerHTML=ACTS.map(function(a,i){return '<button type="button" role="tab" id="dtab'+i+'" aria-controls="dirtyOut"><span>'+DIRTY.filter(function(d){return d.act===a}).length+'</span>'+a+'</button>'}).join('');
function showDirty(i){
  $$('button',dt).forEach(function(b,j){b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});
  dout.setAttribute('aria-labelledby','dtab'+i);
  dout.innerHTML=DIRTY.filter(function(d){return d.act===ACTS[i]}).sort(function(a,b){return EV[b.ev]-EV[a.ev]}).map(function(d){return '<a class="entry" href="'+esc(d.link)+'">'+evBars(d.ev)+'<span><b>'+esc(d.title)+'</b><small>'+esc(d.scope)+'</small></span></a>'}).join('');
}
$$('button',dt).forEach(function(b,i){b.addEventListener('click',function(){showDirty(i)});b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){var n=(i+d+4)%4;showDirty(n);$$('button',dt)[n].focus()}})});
showDirty(0);

/* ---------- nutrients ---------- */
var PICK=['Iron','Magnesium','Vitamin C','Folate','Potassium','Zinc','Vitamin K','Vitamin B12','Vitamin D','Calcium','Vitamin A','Vitamin E'];
var nc=$('#nutChips'),nout=$('#nutOut');
nc.innerHTML=PICK.map(function(n){return '<button type="button" data-n="'+n+'">'+n+'</button>'}).join('');
function showNut(n){
  $$('button',nc).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.n===n)});
  nout.innerHTML=NUTRIENTS[n].slice(0,5).map(function(r){var f=FOODS[r[0]];return '<article class="food"><img src="assets/food/'+r[0]+'.webp" alt="'+esc(f.name)+'" width="360" height="360"><p class="pct" style="margin:0;color:var(--teal)">'+r[1]+'%<small>Daily Value</small></p><div class="bar"><i style="width:'+Math.min(100,r[1])+'%"></i></div><h3><a href="'+SITE+'hub/'+r[0]+'/">'+esc(f.name)+'</a></h3><p>'+esc(f.serve)+'</p>'+addBtn('f:'+r[0],'Add to list',f.name)+'</article>'}).join('');
}
nc.addEventListener('click',function(e){var b=e.target.closest('button');if(b)showNut(b.dataset.n)});
showNut('Iron');

/* ---------- lessons ---------- */
var MODS=[
['The Foundation',[
[7,"You've Eaten 30,000+ Meals and Nobody Ever Explained What Food Actually Is","Everything eaten breaks down into five raw materials, and each has a job.",'what-is-food-starter-guide'],
[5,"You're Burning Calories Right Now. Sitting There. Reading This","How your body actually spends energy, and why most of it has nothing to do with the gym.",'youre-burning-calories-right-now-sitting-there-reading-this'],
[9,"Carbs Aren't the Enemy. Your Body Runs on Them","What carbohydrates are, and which ones earn a place on your plate.",'carbs-arent-the-enemy-your-body-runs-on-them'],
[10,"Your Brain Is About 60% Fat by Dry Weight. Here's What Fat Actually Does","What fat is, what it does in the body, and the questions that sort out claims about it.",'your-brain-is-60-percent-fat-heres-why-that-changes-everything'],
[8,"Your Body Replaces 330 Billion Cells a Day. Protein Is the Raw Material","The rebuild request your body files every single day.",'your-body-replaces-330-billion-cells-a-day-protein-is-the-raw-material'],
[17,"Apeel: What Is Really Coating Your Produce?","An optional investigation, best read after Part 7.",'apeel-what-is-really-coating-your-produce']]],
['Reading food',[
[9,"The Nutrition Label Is Talking to You. Here's How to Listen","The 30-second skill: what a label must disclose versus what it wants you to notice.",'the-nutrition-label-is-talking-to-you-heres-how-to-listen'],
[10,"You Could Eat Enough Calories and Still Be Malnourished. Here's How","How a full plate can still leave your body short.",'you-could-eat-enough-calories-and-still-be-malnourished']]],
['Fiber and water',[
[8,"You're Not Bad at Eating Healthy: You're Probably 10-20 Grams Short on Fiber","The fourth macro nobody tracks.",'fiber-gap-10-20-grams'],
[7,"Your Brain Is 75% Water. Everything Changes When You Don't Drink Enough","Hydration as a nutrient: the essential that never shows up on a label.",'your-brain-is-75-percent-water-everything-changes-when-you-dont-drink-enough']]],
['Gut, brain and sleep',[
[10,"Your Gut Has a Billion Roommates. Here Is How to Keep Them Happy","Meet your microbiome: the ecosystem that eats everything you eat.",'your-gut-has-a-billion-roommates-here-is-how-to-keep-them-happy'],
[7,"The Gut-Brain Axis in Plain English: What's Real, What's Hype","The two-way line between your gut and your brain, minus the hype.",'gut-brain-axis-plain-english'],
[6,"What Diet and Sleep Studies Found About Fiber, Sugar and Sleep","What the studies found about fiber, sugar and meal timing.",'what-you-ate-today-is-deciding-how-you-sleep-tonight'],
[7,"Why One Superfood Won't Save You, But a Pattern Will","No single food rescues a week of eating. The pattern is what your body notices.",'anti-inflammatory-pattern-eating']]],
['Making it stick',[
[6,"The Eating-Speed Trap: Why Fast Food Isn't Just What You Eat, It's How You Eat","What changes when you slow down.",'the-eating-speed-trap'],
[7,"Meal Prep Is Not About Tupperware. It Is About Removing Decisions","Setting up your week so the good choice is the easy one.",'meal-prep-is-not-about-tupperware-it-is-about-removing-decisions']]]];
var route=$('#route'),all=[],k=0;
MODS.forEach(function(m,mi){
  var t=m[1].reduce(function(a,l){return a+l[0]},0),el=document.createElement('div');el.className='mod';el.style.flex=t+' 1 0';
  el.innerHTML='<p>'+m[0]+'</p><div>'+m[1].map(function(l){all.push({m:mi,l:l});k++;return '<button type="button" data-l="'+(k-1)+'" style="flex-grow:'+l[0]+'" aria-label="Part '+k+', '+l[0]+' minutes: '+esc(l[1])+'">'+k+'</button>'}).join('')+'</div>';
  route.appendChild(el);
});
function showLesson(i){
  var a=all[i],l=a.l;$$('button',route).forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.l===i)});
  $('#lesson').innerHTML='<div class="lesson-img"><img src="assets/m'+a.m+'.webp" alt="" loading="lazy"></div><div class="lesson-txt"><p class="meta">Part '+(i+1)+' of 16, '+l[0]+' min read</p><h3>'+esc(l[1])+'</h3><p>'+esc(l[2])+'</p><div class="acts"><a class="btn" href="'+SITE+'health-insights/'+l[3]+'/">Read part '+(i+1)+'</a>'+(i<15?'<button type="button" class="link" data-next="'+(i+1)+'">Next: part '+(i+2)+'</button>':'<a class="more" href="'+SITE+'start-here/">See the whole path</a>')+'</div></div>';
}
route.addEventListener('click',function(e){var b=e.target.closest('button');if(b)showLesson(+b.dataset.l)});
$('#lesson').addEventListener('click',function(e){var b=e.target.closest('[data-next]');if(b){showLesson(+b.dataset.next);var n=$('#lesson .link,#lesson .more');if(n)n.focus({preventScroll:true})}});
showLesson(0);

/* ---------- quiz (questions and answers from the live site) ---------- */
var Q=[
["What's the biggest thing standing between you and eating well?",["Not enough time","Cravings or emotional eating","Low motivation or willpower","Too much conflicting advice","I start strong, then lose momentum"]],
["What do you most want to finally understand?",["What's actually in the packaged food I eat","Which everyday foods are genuinely good for me","Why my energy, digestion or sleep feels off","How to turn what I know into what I actually do"]],
["When you're learning something new, what sticks?",["Short, useful facts I can act on today","Deeper articles that explain the why","Clear food lists and profiles","A guided path, in order"]]];
var H=SITE+'health-insights/';
var R1=[['Read Part 16: Meal Prep',H+all[15].l[3]+'/','It makes the weeknight decision once, so it takes less time later.'],['Read Part 15: The Eating-Speed Trap',H+all[14].l[3]+'/','One habit to practice at your next meal: slowing down.'],['Look at coaching',SITE+'coaching/','One goal, one small step a week, and a weekly call.'],['See how the evidence is labeled','#dirty-list','Every entry says how strong the evidence is and names its source.'],['Look at coaching',SITE+'coaching/','Eight weeks with a weekly call to keep it moving.']];
var R2=[['Check a label','#decoder','Paste the ingredients of something in your kitchen right now.'],['Find a food by nutrient','#nutrients','See which whole foods carry what you want more of.'],['Read Part 11: Your Gut',H+all[10].l[3]+'/','The start of four lessons on gut, brain and sleep. For ongoing symptoms, see a doctor.'],['Read Part 16: Meal Prep',H+all[15].l[3]+'/','The lesson on turning knowledge into a normal week.']];
var R3=[['Open the Swap Finder',SITE+'swap-finder/','Look up one thing you already buy.'],['Browse Health Insights',SITE+'health-insights/','Long-form articles with sources named.'],['Browse the Nutrition Hub',SITE+'nutrition-hub/','58 whole food profiles in one place.'],['Start the Food Literacy Path','#path','16 short reads, in order, from Part 1.']];
var qb=$('#qbox'),ans=[];
function quiz(focus){
  var i=ans.length,h='<div class="qstep" aria-hidden="true">'+[0,1,2].map(function(j){return '<i class="'+(j<=i?'on':'')+'"></i>'}).join('')+'</div>';
  if(i<3){h+='<h3 tabindex="-1">'+Q[i][0]+'</h3>'+Q[i][1].map(function(o,j){return '<button type="button" class="qopt" data-q="'+j+'">'+o+'</button>'}).join('')+(i?'<button type="button" class="link" data-back>Back</button>':'')}
  else{
    var seen={},r=[R2[ans[1]],R3[ans[2]],R1[ans[0]]].filter(function(x){if(seen[x[0]])return false;return seen[x[0]]=1});
    h+='<h3 tabindex="-1">Here\'s where to start</h3>'+r.map(function(x){return '<div class="qres"><a href="'+x[1]+'">'+x[0]+'</a><p>'+x[2]+'</p></div>'}).join('')+
    '<form class="mail" data-mail novalidate><label for="qEmail">Want this by email, plus new lessons as they land? Optional.</label><div><input id="qEmail" type="email" autocomplete="email" placeholder="you@example.com" required><button class="btn" type="submit">Send it</button></div><p class="msg" role="status"></p></form><button type="button" class="link" data-restart>Start again</button>';
  }
  qb.innerHTML=h;if(focus)$('h3',qb).focus({preventScroll:true});
}
qb.addEventListener('click',function(e){var t=e.target.closest('[data-q],[data-back],[data-restart]');if(!t)return;if(t.dataset.q)ans.push(+t.dataset.q);else if('back' in t.dataset)ans.pop();else ans=[];quiz(true)});
quiz();

/* ---------- email forms: this is a design preview, so nothing is sent ---------- */
document.addEventListener('submit',function(e){
  var f=e.target.closest('[data-mail]');if(!f)return;e.preventDefault();
  var i=$('input',f),m=$('.msg',f),ok=i.value.trim()&&i.checkValidity();
  i.setAttribute('aria-invalid',!ok);
  m.textContent=ok?'This is a design preview, so nothing was sent.':'Enter an email like you@example.com.';
  if(!ok)i.focus();
});
sync();
})();
