/* FowlMouth Outdoors — scrapbook concept */
(function(){
"use strict";
var CDN="https://cdn.shopify.com/s/files/1/0664/3315/5270/files/";
function img(f,w){return CDN+f+"&width="+(w||600);}
var PDP="../product/?p=";
var hasGsap=typeof window.gsap!=="undefined";
if(hasGsap&&window.ScrollTrigger)gsap.registerPlugin(ScrollTrigger);
var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- catalog (real products from the live store) ---------- */
var P={
 "teal-szn":{t:"Teal SZN",p:34,ty:"hat",f:"FullSizeRender_ddd3d5a0-e999-40f8-a47d-00a990c50c18.jpg?v=1792012963",q:"Blue-wing season. Bluer language at the decoy spread.",flag:"SZN"},
 "untitled-sep1_16-51-40":{t:"Dove SZN",p:34,ty:"hat",f:"FullSizeRender_7d9b8cee-2075-4c48-b3e4-5342460faeb6.jpg?v=1788724483",q:"Opening day is basically a holiday.",flag:"SZN"},
 "crawfish-szn":{t:"Crawfish SZN",p:34,ty:"hat",f:"IMG-2917.png?v=1775093034",q:"Rated for cayenne splatter.",flag:"SZN"},
 "the-benavides-bobcat":{t:"The Benavides Bobcat",p:34,ty:"hat",f:"IMG_9023.jpg?v=1795109475",q:"Fresh off the embroidery machine.",flag:"NEW"},
 "the-good-boy":{t:"The Good Boy",p:34,ty:"hat",f:"5F1306D6-F7FC-4B12-A7C3-CFA2C762E49C.png?v=1785981010",q:"For the dog who retrieves better than you shoot."},
 "thermal-yote":{t:"Thermal Yote'",p:34,ty:"hat",f:"49F3BE2B-7311-4440-99DF-9D3931505601.jpg?v=1791865730",q:"Night-shift approved."},
 "sandhill-crane":{t:"Sandhill Crane",p:34,ty:"hat",f:"FullSizeRender_0cc396f7-db1b-41a5-bbeb-acd8ba840eb4.jpg?v=1784083967",q:"Ribeye of the sky. Allegedly."},
 "flyrack":{t:"FlyRack",p:34,ty:"hat",f:"FullSizeRender_a730c0cd-f3e8-4c8e-844a-9f926ff41360.jpg?v=1784083689",q:"For folks who tie their own."},
 "gsp-hunter":{t:"GSP Hunter",p:34,ty:"hat",f:"ABA3225B-F278-4A01-A235-3B93BD080B49.jpg?v=1782162637",q:"Pointer not included. Good intentions are."},
 "the-marlin":{t:"The Marlin'",p:34,ty:"hat",f:"AD6A4972-8D49-42B5-8BAC-60B8BA4D09F5.jpg?v=1782162637",q:"Offshore energy, dock-side budget."},
 "fowlest-behavior":{t:"Fowlest Behavior",p:34,ty:"hat",f:"9FE26027-4530-48DA-83B8-B3AAE3696975.png?v=1775082172",q:"Behavior: questionable. Stitching: perfect."},
 "fowl-otdr-1":{t:"Field Marsh",p:34,ty:"hat",f:"A5B46276-E118-468F-A1B9-FA58CC914CA9.png?v=1775082172",q:"Mud-colored on purpose."},
 "fowlmouth-outdoors-duck":{t:"Iron Wings",p:34,ty:"hat",f:"CE06F379-39BE-425C-894E-2036F3EE3821.png?v=1775082171",q:"Heavy metal, light mesh."},
 "limits":{t:"Limits",p:34,ty:"hat",f:"402CA05A-BEAD-4B81-94B3-3DA772CAAC62.png?v=1774931234",q:"Bring home your limit. Or at least the hat."},
 "hogs-dogs":{t:"Hogs & Dogs",p:34,ty:"hat",f:"201E280A-9F28-4CF6-ACE0-4845FD5C323A.png?v=1775082219",q:"Two of Texas's finest pastimes."},
 "duckin-raw-fowlmouth":{t:"Duckin' Raw",p:34,ty:"hat",f:"IMG-2872.png?v=1774827474",q:"Structured front. Unstructured mornings."},
 "fowlmouth-outdoor":{t:"Heritage Badge",p:34,ty:"hat",f:"896BAF7E-8EBB-4D51-8EF8-F670178C098A.png?v=1774931566",q:"The classic. Your granddad would nod."},
 "after-hours-tee":{t:"After Hours Tee",p:35,ty:"tee",f:"8D7A331B-4C04-4859-8DFA-6324E2AEA321.jpg?v=1792917069",q:"Neon FowlMouth sign on black. Front pocket print."},
 "fowlmouth-hoodie":{t:"Performance Hoodie",p:25,ty:"tee",f:"IMG-0868.png?v=1753320976",q:"UPF 50, quick-dry. Wear it in the boat or on the couch."},
 "presale-pearl-snap":{t:"FM Aztec Pearl Snap",p:55,ty:"tee",f:"23C68C1E-906C-4FC7-BA28-A007D6D1541D.jpg?v=1779485729",q:"Snaps for Sunday supper and Saturday fish fry."},
 "truck-decal":{t:"Truck Decal",p:10,ty:"decal",f:"0D93AC32-63BC-4FBB-828B-81A3EBF4A3E8.jpg?v=1749858168",q:"Let the tailgate do the talking."},
 "hotm-1":{t:"Hat of the Month · Monthly",p:30,ty:"club",f:"IMG_9023.jpg?v=1795109475",q:"Mystery hat, every month"},
 "hotm-6":{t:"Hat of the Month · 6 Months",p:150,ty:"club",f:"IMG_9023.jpg?v=1795109475",q:"6 mystery hats, prepaid"}
};
var TRAY=["teal-szn","untitled-sep1_16-51-40","crawfish-szn","the-benavides-bobcat","the-good-boy","fowlest-behavior","thermal-yote","gsp-hunter","sandhill-crane","flyrack","the-marlin","fowl-otdr-1","fowlmouth-outdoors-duck","limits","hogs-dogs","duckin-raw-fowlmouth","fowlmouth-outdoor"];
var TEES=["after-hours-tee","fowlmouth-hoodie","presale-pearl-snap","truck-decal"];

/* ---------- seasons ---------- */
var MONTHS=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
var SZN={
 teal:{name:"Teal SZN",c:"#1E6B66",m:[10,11,0],hat:"teal-szn",kicker:"Now open: duck & Teal SZN",title:"Teal SZN.",sub:"Embroidered hats for folks who'd rather be in the blind by 5 a.m. — and the friends who've heard every story twice."},
 crawfish:{name:"Crawfish SZN",c:"#F2601C",m:[1,2,3,4,5],hat:"crawfish-szn",kicker:"The boil is on: Crawfish SZN",title:"Crawfish SZN.",sub:"Newspaper tablecloths, a cooler of something cold and a lid that can handle a little cayenne."},
 fishin:{name:"Fishin' SZN",c:"#2E8C86",m:[6,7],hat:"flyrack",kicker:"Off-season? Never heard of it",title:"Fishin' SZN.",sub:"The birds are on break, the reds are not. Mesh-back lids for long days on the flats."},
 dove:{name:"Dove SZN",c:"#8A7643",m:[8,9],hat:"untitled-sep1_16-51-40",kicker:"Opening day is a holiday: Dove SZN",title:"Dove SZN.",sub:"Hot fields, cold drinks, sunflower seeds everywhere. Dress like you meant to be there."}
};
function sznOf(m){for(var k in SZN){if(SZN[k].m.indexOf(m)>-1)return k;}return "teal";}
var now=new Date(),curM=now.getMonth(),curS=sznOf(curM);

var bar=document.getElementById("sznBar");
MONTHS.forEach(function(mn,i){
  var s=sznOf(i),prev=i?sznOf(i-1):null;
  var b=document.createElement("button");
  b.className="mo"+(s!==prev?" first":"")+(i===curM?" now":"");
  b.setAttribute("data-s",s);b.setAttribute("data-m",mn.charAt(0));b.setAttribute("role","tab");
  b.style.setProperty("--c",SZN[s].c);
  b.innerHTML='<span class="lbl">'+SZN[s].name+'</span>'+mn;
  b.setAttribute("aria-label",mn+" — "+SZN[s].name);
  b.addEventListener("click",function(){setSzn(s,true);});
  bar.appendChild(b);
});
var lg=document.createElement("div");lg.className="szn-legend tw";lg.innerHTML=Object.keys(SZN).map(function(k){return '<span style="--c:'+SZN[k].c+'">'+SZN[k].name+'</span>';}).join("");bar.parentNode.appendChild(lg);
document.getElementById("sznToday").innerHTML="TODAY: "+MONTHS[curM]+" "+now.getDate()+" · <b>"+SZN[curS].name.toUpperCase()+" IS OPEN</b> · dates vary by state";

var heroHat=SZN[curS].hat;
function setSzn(k,anim){
  var s=SZN[k];document.body.setAttribute("data-szn",k);heroHat=s.hat;
  [].forEach.call(bar.children,function(b){b.classList.toggle("on",b.getAttribute("data-s")===k);});
  var swap=function(){
    document.getElementById("heroKicker").textContent=s.kicker;
    document.getElementById("heroSzn").textContent=s.title;
    document.getElementById("heroSub").textContent=s.sub;
    document.getElementById("licSzn").textContent=s.name;
    var pi=P[s.hat];var im=document.getElementById("heroImg");
    im.src=img(pi.f,700);im.alt=pi.t+" hat";
    document.getElementById("heroCap").textContent=pi.t+" · $"+pi.p;
  };
  if(anim&&hasGsap&&!reduce){
    var t=document.getElementById("heroTitle"),pol=document.getElementById("heroPolaroid");
    gsap.to(pol,{rotationY:90,duration:.25,ease:"power2.in",onComplete:function(){swap();gsap.fromTo(pol,{rotationY:-90},{rotationY:0,rotation:5,duration:.5,ease:"back.out(2)"});}});
    t.classList.remove("inked");void t.offsetWidth;setTimeout(function(){t.classList.add("inked");},120);
    var r=t.getBoundingClientRect();burst(r.left+r.width*.4,r.top+r.height*.6,s.c);
  } else swap();
}
setSzn(curS,false);
document.getElementById("heroAdd").addEventListener("click",function(e){add(heroHat,1,document.getElementById("heroImg"));});

/* ---------- tray patches ---------- */
var track=document.getElementById("track");
track.innerHTML=TRAY.map(function(h){var p=P[h];
  return '<article class="patch" data-h="'+h+'"><span class="staple"></span><div class="ph">'+(p.flag?'<span class="flag'+(p.flag==="SZN"?" szn":"")+'">'+p.flag+'</span>':'')+'<img loading="lazy" src="'+img(p.f,500)+'" alt="'+p.t+' hat" width="250" height="250"></div><h3>'+p.t+'</h3><p class="q tw">'+p.q+'</p><div class="meta"><span class="price">$'+p.p+'</span><a class="view tw" href="'+PDP+h+'">Details</a><button class="add" data-add="'+h+'">+ Bag it</button></div></article>';
}).join("")+'<div class="tray-end"><span>That\'s the top tray.<br>40+ more lids in the box.</span><br><a href="#crate" class="btn btn-orange">Or let us pick one →</a></div>';

var board=document.getElementById("board"),patches=[].slice.call(track.querySelectorAll(".patch"));
function rnd(a,b){return a+Math.random()*(b-a);}
function thump(el){
  board.classList.remove("shake");void board.offsetWidth;board.classList.add("shake");
  var r=el.getBoundingClientRect();ring(r.left+r.width/2,r.top+10,60,"rgba(238,230,211,.7)");
  var st=el.querySelector(".staple");if(hasGsap)gsap.fromTo(st,{scaleY:0,y:-12},{scaleY:1,y:0,duration:.2,ease:"power4.out"});
}
function drop(el,delay){
  if(el._dropped)return;el._dropped=true;
  if(!hasGsap||reduce){el.style.opacity=1;return;}
  var d=.9;
  gsap.fromTo(el,{y:-300,rotation:rnd(-22,22),opacity:0},{y:0,rotation:rnd(-4,4),opacity:1,duration:d,delay:delay||0,ease:"bounce.out"});
  gsap.delayedCall((delay||0)+d*.36,function(){thump(el);});
}
var desktop=window.matchMedia("(min-width: 861px)").matches;
if(hasGsap&&!reduce){
  gsap.set(patches,{opacity:0});
  if(desktop&&window.ScrollTrigger){
    var dist=function(){return Math.max(0,track.scrollWidth-board.clientWidth);};
    var tween=gsap.to(track,{x:function(){return -dist();},ease:"none",
      scrollTrigger:{trigger:".tray-pin",start:"top top",end:function(){return "+="+dist();},pin:true,scrub:.8,invalidateOnRefresh:true,anticipatePin:1,
        onUpdate:function(st){document.getElementById("trayBar").style.width=(st.progress*100)+"%";}}});
    var bw=board.clientWidth;
    var first=patches.filter(function(p){return p.offsetLeft<bw-80;}),rest=patches.filter(function(p){return first.indexOf(p)<0;});
    ScrollTrigger.create({trigger:board,start:"top 75%",once:true,onEnter:function(){first.forEach(function(p,i){drop(p,i*.14);});}});
    rest.forEach(function(p){ScrollTrigger.create({trigger:p,containerAnimation:tween,start:"left 92%",once:true,onEnter:function(){drop(p,0);}});});
  } else {
    board.classList.add("native");
    var seen=false;
    var check=function(){if(!seen)return;var br=board.getBoundingClientRect();var i=0;
      patches.forEach(function(p){if(p._dropped)return;var r=p.getBoundingClientRect();if(r.left<br.right-40&&r.right>br.left){drop(p,(i++)*.12);}});
      document.getElementById("trayBar").style.width=(board.scrollLeft/Math.max(1,board.scrollWidth-board.clientWidth)*100)+"%";};
    new IntersectionObserver(function(es){if(es[0].isIntersecting){seen=true;check();}},{threshold:.3}).observe(board);
    board.addEventListener("scroll",check,{passive:true});
  }
}

/* ---------- tees ---------- */
document.getElementById("clips").innerHTML=TEES.map(function(h){var p=P[h];
  return '<article class="clip"><span class="tape"></span><img loading="lazy" src="'+img(p.f,600)+'" alt="'+p.t+'" width="300" height="375"><h3>'+p.t+'</h3><p class="tw">'+p.q+'</p><div class="meta"><span class="price">$'+p.p+'</span><button class="add" data-add="'+h+'">+ Bag it</button></div></article>';
}).join("");

/* ---------- crate unboxing ---------- */
var straw=document.getElementById("straw");
for(var i=0;i<26;i++){var s=document.createElement("i");s.style.left=(i/26*100+rnd(-1,1))+"%";s.style.transform="rotate("+rnd(-35,35)+"deg)";s.style.height=rnd(18,40)+"px";s.style.background=["#d8b46a","#c9a157","#e3c584"][i%3];straw.appendChild(s);}
if(hasGsap&&window.ScrollTrigger&&!reduce){
  var popped=false,hat=document.getElementById("crateHat");
  gsap.set(hat,{y:90,scale:.75});
  var tl=gsap.timeline({scrollTrigger:desktop?{trigger:".crate-pin",start:"top top",end:"+=130%",pin:true,scrub:.7,anticipatePin:1,onUpdate:onCrate}:{trigger:".crate-stage",start:"top 75%",end:"bottom 45%",scrub:.7,onUpdate:onCrate}});
  tl.to("#crateLid",{rotation:-24,y:-130,x:40,duration:1,ease:"power2.out"})
    .to("#straw i",{y:function(){return rnd(-90,-30);},x:function(){return rnd(-50,50);},rotation:function(){return rnd(-180,180);},opacity:0,duration:.8,stagger:.01},"-=.6")
    .to(hat,{y:-210,scale:1,duration:1,ease:"power2.out"},"-=.7")
    .to(".crate-tag",{opacity:1,duration:.2})
    .to("#crateLid",{rotation:-60,x:-260,y:40,opacity:.0,duration:.6},"-=.4");
  function onCrate(st){
    if(st.progress>.72&&!popped){popped=true;
      gsap.fromTo(hat,{rotation:0},{rotation:-6,duration:.7,ease:"elastic.out(1.2,.4)"});
      var r=hat.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,"#F2601C");}
    if(st.progress<.5)popped=false;
  }
}
document.getElementById("joinClub").addEventListener("click",function(){
  var v=document.querySelector('input[name="plan"]:checked').value;
  add(v==="6"?"hotm-6":"hotm-1",1,document.querySelector("#crateHat img"));
});

/* ---------- stamp headlines ---------- */
var stamps=[].slice.call(document.querySelectorAll(".stamp"));
if("IntersectionObserver" in window){
  var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("inked");so.unobserve(e.target);
    var r=e.target.getBoundingClientRect();ring(r.left+40,r.top+r.height/2,90,"rgba(34,35,26,.35)");}});},{threshold:.6});
  stamps.forEach(function(s){so.observe(s);});
} else stamps.forEach(function(s){s.classList.add("inked");});

/* ---------- duck-call ripples ---------- */
var cv=document.getElementById("ripples"),cx=cv.getContext("2d"),R=[],T=[],dpr=Math.min(2,window.devicePixelRatio||1),running=false;
function size(){cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;cx.setTransform(dpr,0,0,dpr,0,0);}
size();addEventListener("resize",size);
function ring(x,y,max,col,delay){if(reduce)return;R.push({x:x,y:y,r:2,max:max||40,col:col||"rgba(30,107,102,.55)",d:delay||0,life:1});loop();}
function burst(x,y,col){ring(x,y,70,col);ring(x,y,110,col,6);ring(x,y,150,col,12);}
var QUACKS=["*quack*","*kek kek*","*feed call*","*hail call*","*quack quack*"];
function loop(){if(running)return;running=true;requestAnimationFrame(frame);}
function frame(){
  cx.clearRect(0,0,innerWidth,innerHeight);
  R=R.filter(function(o){if(o.d>0){o.d--;return true;}o.r+=(o.max-o.r)*.06+.6;o.life=1-o.r/o.max;
    if(o.life<=0)return false;
    cx.beginPath();cx.ellipse(o.x,o.y,o.r,o.r*.55,0,0,Math.PI*2);cx.lineWidth=1.6;cx.strokeStyle=o.col.replace(/[\d.]+\)$/,function(a){return (parseFloat(a)*o.life).toFixed(3)+")";});cx.stroke();
    cx.beginPath();cx.ellipse(o.x,o.y+1.5,o.r,o.r*.55,0,0,Math.PI*2);cx.lineWidth=1;cx.strokeStyle="rgba(238,230,211,"+(.5*o.life).toFixed(3)+")";cx.stroke();
    return true;});
  T=T.filter(function(t){t.y-=.6;t.a-=.012;if(t.a<=0)return false;cx.font="15px 'Special Elite', monospace";cx.fillStyle="rgba(242,96,28,"+t.a.toFixed(3)+")";cx.fillText(t.s,t.x,t.y);return true;});
  if(R.length||T.length)requestAnimationFrame(frame);else{running=false;cx.clearRect(0,0,innerWidth,innerHeight);}
}
var lx=0,ly=0,lt=0,fine=window.matchMedia("(pointer:fine)").matches;
if(fine)addEventListener("pointermove",function(e){var n=performance.now(),dx=e.clientX-lx,dy=e.clientY-ly;
  if(n-lt>70&&dx*dx+dy*dy>900){lx=e.clientX;ly=e.clientY;lt=n;ring(lx,ly,34+Math.min(30,Math.sqrt(dx*dx+dy*dy)/3));}},{passive:true});
addEventListener("pointerdown",function(e){if(e.target.closest(".cart,.scrim"))return;burst(e.clientX,e.clientY,"rgba(30,107,102,.6)");
  if(Math.random()<.55){T.push({x:e.clientX+12,y:e.clientY-10,a:1,s:QUACKS[Math.floor(Math.random()*QUACKS.length)]});loop();}},{passive:true});

/* ---------- side cart ---------- */
var KEY="fm-scrap-cart",cart=[];
try{cart=JSON.parse(localStorage.getItem(KEY))||[];}catch(e){cart=[];}
cart=cart.filter(function(l){return P[l.h];});
var $=function(id){return document.getElementById(id);};
var cartEl=$("cart"),scrim=$("scrim");
function save(){try{localStorage.setItem(KEY,JSON.stringify(cart));}catch(e){}}
function money(n){return "$"+n.toFixed(2);}
function openCart(){cartEl.classList.add("open");scrim.classList.add("on");cartEl.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}
function closeCart(){cartEl.classList.remove("open");scrim.classList.remove("on");cartEl.setAttribute("aria-hidden","true");document.body.style.overflow="";}
$("cartBtn").addEventListener("click",openCart);$("cartClose").addEventListener("click",closeCart);scrim.addEventListener("click",closeCart);
$("emptyGo").addEventListener("click",closeCart);
addEventListener("keydown",function(e){if(e.key==="Escape")closeCart();});

function add(h,q,srcImg){
  var l=cart.filter(function(x){return x.h===h;})[0];
  if(l)l.q+=q;else cart.push({h:h,q:q});
  save();render();
  var cb=$("cartBtn");
  if(srcImg&&hasGsap&&!reduce&&!cartEl.classList.contains("open")){
    var r=srcImg.getBoundingClientRect(),c=cb.getBoundingClientRect(),f=document.createElement("img");
    f.src=img(P[h].f,200);f.className="fly";f.style.left=(r.left+r.width/2-35)+"px";f.style.top=(r.top+r.height/2-35)+"px";document.body.appendChild(f);
    gsap.to(f,{left:c.left+c.width/2-35,top:c.top-10,scale:.35,rotation:360,duration:.7,ease:"power2.in",onComplete:function(){f.remove();cb.classList.remove("bump");void cb.offsetWidth;cb.classList.add("bump");setTimeout(openCart,180);}});
  } else openCart();
  toast(P[h].t+" bagged.");
}
document.addEventListener("click",function(e){var b=e.target.closest("[data-add]");if(!b)return;
  var card=b.closest(".patch,.clip,.up");add(b.getAttribute("data-add"),1,card?card.querySelector("img"):null);});

function render(){
  var hats=0,sub=0,count=0;
  $("lines").innerHTML=cart.map(function(l,i){var p=P[l.h];sub+=p.p*l.q;count+=l.q;if(p.ty==="hat"||p.ty==="club")hats+=l.q;
    return '<li class="line"><img src="'+img(p.f,200)+'" alt=""><div><h4>'+p.t+'</h4><span class="tw">'+(p.ty==="club"?"Ships monthly":"One size · adjustable")+'</span><br><span class="qty"><button aria-label="Less" data-q="'+i+'" data-d="-1">−</button><span>'+l.q+'</span><button aria-label="More" data-q="'+i+'" data-d="1">+</button></span></div><div class="rt"><strong>'+money(p.p*l.q)+'</strong><button class="rm tw" data-rm="'+i+'">Remove</button></div></li>';}).join("");
  $("cartCount").textContent=count;$("sub").textContent=money(sub);
  cartEl.classList.toggle("is-empty",!cart.length);
  var pct=Math.min(1,hats/2),msg;
  if(hats>=2)msg="Nice shot — <b>free shipping</b> bagged.";
  else if(hats===1)msg="One more hat and <b>shipping's on us</b>.";
  else msg="Add 2 hats and <b>shipping's on us</b>.";
  $("shipMsg").innerHTML=msg;$("shipFill").style.width=(pct*100)+"%";$("shipDuck").style.left=(pct*100)+"%";
  document.querySelector(".ship").classList.toggle("done",hats>=2);
  // upsells: things not in the bag, season hat first
  var inBag=cart.map(function(l){return l.h;}),club=inBag.some(function(h){return P[h].ty==="club";});
  var pool=[SZN[document.body.getAttribute("data-szn")].hat,"truck-decal","hotm-1","after-hours-tee","the-good-boy"].filter(function(h){return inBag.indexOf(h)<0&&!(club&&P[h].ty==="club");});
  var why={"truck-decal":"Most add one for the tailgate","hotm-1":"New mystery lid every month","fowlmouth-hoodie":"UPF 50 · pairs with any lid","the-good-boy":"Best seller with dog people","after-hours-tee":"Matches every hat in the box"};
  $("ups").innerHTML=pool.slice(0,3).map(function(h){var p=P[h];
    return '<div class="up"><img src="'+img(p.f,160)+'" alt=""><div><b>'+(h==="hotm-1"?"Hat of the Month":p.t)+'</b><span class="tw">'+(why[h]||"In season right now")+' · $'+p.p+'</span></div><button data-add="'+h+'">+ Add</button></div>';}).join("");
}
$("lines").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
  if(b.hasAttribute("data-rm")){cart.splice(+b.getAttribute("data-rm"),1);}
  else if(b.hasAttribute("data-q")){var l=cart[+b.getAttribute("data-q")];l.q+=+b.getAttribute("data-d");if(l.q<1)cart.splice(+b.getAttribute("data-q"),1);}
  save();render();});
$("checkout").addEventListener("click",function(){toast(cart.length?"Demo: this hands off to Shopify checkout.":"Bag's empty — grab a lid first.");});
render();

var tt;function toast(m){var t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(function(){t.classList.remove("on");},2200);}

/* ---------- flock signup ---------- */
$("flockForm").addEventListener("submit",function(e){e.preventDefault();$("flockMsg").textContent="You're in the flock. Watch your inbox for the next drop.";var r=e.target.getBoundingClientRect();burst(r.left+r.width/2,r.top+20,"rgba(242,96,28,.7)");e.target.reset();});

/* hero entrance */
if(hasGsap&&!reduce){
  gsap.from(".license",{y:80,rotation:-20,opacity:0,duration:1,ease:"back.out(1.6)",delay:.2});
  gsap.from(".polaroid",{y:-140,rotation:24,opacity:0,duration:1.1,ease:"bounce.out",delay:.35});
  gsap.from(".ticket",{x:-60,opacity:0,duration:.7,ease:"back.out(2)",delay:.8});
  gsap.from(".doodle",{opacity:0,y:20,stagger:.15,duration:.8,delay:1});
  gsap.to(".d1",{x:30,y:-8,duration:3,yoyo:true,repeat:-1,ease:"sine.inOut"});
  gsap.to(".d2",{x:-20,y:6,duration:2.6,yoyo:true,repeat:-1,ease:"sine.inOut"});
}
addEventListener("load",function(){if(window.ScrollTrigger)ScrollTrigger.refresh();});
})();
