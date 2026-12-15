(function(){
var B={
 siligrams:{name:'Siligrams',dot:'#5b3f8c',ship:50,
  v:{'--bg':'#fbf9fd','--ink':'#2b2238','--acc':'#5b3f8c','--acc-ink':'#fff','--soft':'#efe9f6','--font-h':'"Fraunces",serif','--font-b':'"Inter",sans-serif','--h-weight':'600','--h-case':'none','--radius':'999px','--logo-ls':'-.02em','--logo-case':'none'},
  logo:'siligrams',announce:'Made in the USA · Free proof on every custom order',
  kicker:'Custom ice, done right',h1:'Your logo, frozen in every glass.',sub:'Personalised silicone ice trays and bar mats for home bars, weddings and brands.',proof:'Custom and ready-to-ship',
  usps:[['✦','Free digital proof','Approve it before we pour'],['⚑','Made in the USA','Food-safe platinum silicone'],['❄','Ready-to-ship too','Trays in stock from $9']],
  products:[['Winter Wonderland Ice Cube Trays',29,'Seasonal'],['Hobby Ice Trays',29,'Best seller'],['Ready to Ship Ice Trays',9,'Ships today']],
  upsells:[['Gold Fabric Gift Bag',5,'Makes it giftable'],['Skip Production Line',39,'Jump the queue'],['Gift Message',5,'Handwritten card']],
  quote:'"Our guests could not stop taking photos of the ice. Worth every penny."',who:'Sample review · your real reviews load here'},
 facetory:{name:'FaceTory',dot:'#1d2b8f',ship:35,
  v:{'--bg':'#fffafb','--ink':'#141a4a','--acc':'#1d2b8f','--acc-ink':'#fff','--soft':'#fbe5ea','--font-h':'"Josefin Sans",sans-serif','--font-b':'"Josefin Sans",sans-serif','--h-weight':'600','--h-case':'uppercase','--radius':'4px','--logo-ls':'.18em','--logo-case':'uppercase'},
  logo:'Facetory',announce:'Free shipping on orders of $35+ across the contiguous US',
  kicker:'K-beauty, made easy',h1:'Glow in fifteen minutes.',sub:'K-beauty sheet masks and serums for every skin mood.',proof:'Sheet masks, serums & sets',
  usps:[['♡','Masks for every mood','Calm, glow, firm, refresh'],['✧','Bundles & sets','Better value than singles'],['↻','Subscribe & save','Fresh masks every month']],
  products:[['Sea The Radiance Sheet Mask',13.95,'New'],['Glow Serum Face Milk',19.99,'Best seller'],['Urban Calm Treatment Bundle',51,'Value $92']],
  upsells:[['Everyday Collection Set of 8',14.99,'Value $20'],['Bouncy Bum Butt Mask',12.95,'Body care'],['Body Spa Bundle',12.95,'Treat yourself']],
  quote:'"My skin has never looked this good. The Urban Calm set is a weekly ritual now."',who:'Sample review · your real reviews load here'},
 wickit:{name:'Wickit',dot:'#e0754a',ship:30,
  v:{'--bg':'#f6f9fd','--ink':'#1e3a63','--acc':'#e0754a','--acc-ink':'#fff','--soft':'#e3ecf7','--font-h':'"Archivo",sans-serif','--font-b':'"Archivo",sans-serif','--h-weight':'900','--h-case':'uppercase','--radius':'999px','--logo-ls':'.02em','--logo-case':'uppercase'},
  logo:'Wickit',announce:'Launch special · Free shipping',
  kicker:'Laundry, upgraded',h1:'Way more than softener.',sub:'The only laundry additive that is good for all your clothes, even activewear.',proof:'Safe on high-tech fabrics',
  usps:[['◎','Keeps fabric wicking','No coating like softener'],['♻','Good for the environment','Great for clothes too'],['✓','Works in any wash','Just add to the cycle']],
  products:[['Wickit Big Bottle',18.99,'Best seller'],['Wickit Activewear Enhancer',18.99,'For gym kit'],['Big Bottle + Activewear Duo',34.99,'Bundle idea']],
  upsells:[['Wickit Activewear Enhancer',18.99,'For gym kit'],['Big Bottle + Activewear Duo',34.99,'Save $3']],
  quote:'"My running shirts actually smell fresh again. Never going back to softener."',who:'Sample review · your real reviews load here'},
 bamboobies:{name:'Bamboobies',dot:'#e8337d',ship:75,
  v:{'--bg':'#fff8fb','--ink':'#2a2228','--acc':'#e8337d','--acc-ink':'#fff','--soft':'#fde7f0','--font-h':'"Poppins",sans-serif','--font-b':'"Poppins",sans-serif','--h-weight':'500','--h-case':'none','--radius':'999px','--logo-ls':'0','--logo-case':'none','--logo-c':'#e8337d'},
  logo:'Bamboobies',announce:'Free US ground shipping on orders over $75',
  kicker:'Nursing essentials',h1:'Motherhood, made a little easier.',sub:'Thoughtful, washable bamboo essentials for your everyday nursing journey.',proof:'Free shipping over $75',
  usps:[['❀','Soft bamboo','Gentle on sensitive skin'],['↻','Washable & reusable','Less waste, more savings'],['♡','Made for moms','Bras, pads & balms']],
  products:[['Yoga Nursing Bra',27,'Best seller'],['Regular Nursing Pads',12.99,'Reusable'],['Organic Nipple Balm',12.99,'Organic']],
  upsells:[['Overnight Nursing Pads',12.99,'Extra absorbent'],['Seamless Nursing Tank',19.99,'Layer it'],['Organic Pumping Lubricant',12.99,'Pump comfort']],
  quote:'"The only pads that did not leave me soaked at 3am. Bought three more packs."',who:'Sample review · your real reviews load here'},
 lilas:{name:'Lilas',dot:'#6b8f71',ship:40,
  v:{'--bg':'#faf9fc','--ink':'#2f3a31','--acc':'#6b8f71','--acc-ink':'#fff','--soft':'#ece8f4','--font-h':'"Cormorant Garamond",serif','--font-b':'"Inter",sans-serif','--h-weight':'600','--h-case':'none','--radius':'10px','--logo-ls':'.32em','--logo-case':'uppercase'},
  logo:'Lilas',announce:'Satisfaction guaranteed · Try it, love it, or get your money back',
  kicker:'Wellness for women, by women',h1:'Natural relief that goes where you do.',sub:'All-natural pain relief patches for periods, backs, knees and tension headaches.',proof:'1,400+ five-star reviews',
  usps:[['❋','All-natural','Plant-powered relief'],['◷','Discreet','Wear it under clothes'],['✓','Money-back promise','Love it or it is free']],
  products:[['Period Pain Relief Patch',26.99,'Best seller'],['Back Pain Relief Patch',27.99,'Pack of 10'],['Complete Comfort Bundle',35.99,'Best value']],
  upsells:[['Head Tension Relief Patch',26.99,'Pack of 10'],['Knee Pain Relief Patch',27.99,'Pack of 10'],['Complete Comfort Bundle',35.99,'Swap & save']],
  quote:'"The period patch is the first thing that has actually helped. I keep one in every bag."',who:'Sample review · your real reviews load here'},
 blowfish:{name:'Blowfish',dot:'#1e8fe8',ship:30,
  v:{'--bg':'#f7fbff','--ink':'#0f2a44','--acc':'#1e8fe8','--acc-ink':'#fff','--soft':'#e2f0fc','--font-h':'"Nunito",sans-serif','--font-b':'"Nunito",sans-serif','--h-weight':'800','--h-case':'none','--radius':'12px','--logo-ls':'-.01em','--logo-case':'lowercase','--logo-c':'#1e8fe8'},
  logo:'blowfish',announce:'Free shipping on all U.S. orders over $30',
  kicker:'For hangovers',h1:'Wake up and feel human again.',sub:'The morning-after hangover remedy, from the Blowfish team.',proof:'Guaranteed hangover relief',
  usps:[['⚡','Morning-after formula','Fizzy and easy'],['✓','Guaranteed','Relief or your money back'],['↻','Subscribe & save','Never run out']],
  products:[['Personal Pack',25,'Best seller'],['Party Box',60,'For the group'],['Night & Day System',40,'New']],
  upsells:[['Wingman',19,'Pocket size'],['Four Box Bundle',40,'Stock up'],['Solo Pack Subscription',35,'Save every month']],
  quote:'"Saved my Sunday more times than I can count. Party Box lives in our cupboard."',who:'Sample review · your real reviews load here'}
};
var order=['siligrams','facetory','wickit','bamboobies','lilas','blowfish'];
var cur='siligrams',cart=[];
var $=function(id){return document.getElementById(id)};
var store=$('store');
function money(n){return '$'+n.toFixed(2)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

var sw=$('switch');
order.forEach(function(k){var b=document.createElement('button');b.setAttribute('role','tab');b.dataset.k=k;b.innerHTML='<i style="background:'+B[k].dot+'"></i>'+B[k].name;b.onclick=function(){set(k)};sw.appendChild(b)});

function set(k){
  cur=k;var d=B[k];cart=[];
  Object.keys(d.v).forEach(function(p){store.style.setProperty(p,d.v[p])});
  if(!d.v['--logo-c'])store.style.removeProperty('--logo-c');
  sw.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.k===k)});
  $('sAnnounce').textContent=d.announce;$('sLogo').textContent=d.logo;$('sFootLogo').textContent=d.logo;$('sThemeTag').textContent=d.name;
  $('sKicker').textContent=d.kicker;$('sH1').textContent=d.h1;$('sSub').textContent=d.sub;$('sProof').textContent=d.proof;
  $('heroArt').innerHTML='<div class="pack"><small>'+esc(d.name)+'</small><strong>'+esc(d.products[0][0])+'</strong></div><div class="pack alt"><small>'+esc(d.name)+'</small><strong>'+esc(d.products[1][0])+'</strong></div>';
  $('sUsps').innerHTML=d.usps.map(function(u){return '<div class="usp"><i>'+u[0]+'</i><div><b>'+esc(u[1])+'</b><span>'+esc(u[2])+'</span></div></div>'}).join('');
  $('sGrid').innerHTML=d.products.map(function(p,i){return '<div class="card-p"><div class="art"><span class="tag">'+esc(p[2])+'</span><div class="pack"><small>'+esc(d.name)+'</small><strong>'+esc(p[0])+'</strong></div></div><h4>'+esc(p[0])+'</h4><div class="row"><span class="price">'+money(p[1])+'</span><button data-i="'+i+'">Add to bag</button></div></div>'}).join('');
  $('sGrid').querySelectorAll('button').forEach(function(b){b.onclick=function(){var p=d.products[+b.dataset.i];add(p[0],p[1]);open()}});
  $('sQuote').textContent=d.quote;$('sWho').textContent='— '+d.who;
  render();
}
function add(n,p){var f=cart.find(function(c){return c.n===n});if(f)f.q++;else cart.push({n:n,p:p,q:1});render();var c=$('cartCount');c.classList.add('pop');setTimeout(function(){c.classList.remove('pop')},250)}
function render(){
  var d=B[cur],qty=0,tot=0;cart.forEach(function(c){qty+=c.q;tot+=c.q*c.p});
  $('cartCount').textContent=qty;$('scCount').textContent=qty?'('+qty+')':'';$('scTotal').textContent=money(tot);
  var left=d.ship-tot;$('shipBar').style.width=Math.min(100,tot/d.ship*100)+'%';
  $('shipMsg').innerHTML=tot===0?'Add <b>'+money(d.ship)+'</b> to unlock free shipping':left>0?'You’re <b>'+money(left)+'</b> away from free shipping':'<b>Nice, you’ve unlocked free shipping!</b>';
  $('scItems').innerHTML=cart.length?cart.map(function(c,i){return '<div class="li"><div class="th"><span></span></div><div><h5>'+esc(c.n)+'</h5><div class="q"><button data-a="-" data-i="'+i+'" aria-label="Decrease">−</button><span>'+c.q+'</span><button data-a="+" data-i="'+i+'" aria-label="Increase">+</button></div></div><span class="pr">'+money(c.p*c.q)+'</span></div>'}).join(''):'<p class="sc-empty">Your bag is empty. Add a best seller to see the cart in action.</p>';
  $('scItems').querySelectorAll('button').forEach(function(b){b.onclick=function(){var c=cart[+b.dataset.i];c.q+=b.dataset.a==='+'?1:-1;if(c.q<1)cart.splice(+b.dataset.i,1);render()}});
  var inCart=cart.map(function(c){return c.n});
  $('scUp').innerHTML=d.upsells.map(function(u,i){var has=inCart.indexOf(u[0])>-1;return '<div class="up"><div class="th"><span></span></div><div><h6>'+esc(u[0])+'</h6><p>'+money(u[1])+' · '+esc(u[2])+'</p></div><button data-i="'+i+'"'+(has?' disabled':'')+'>'+(has?'Added':'+ Add')+'</button></div>'}).join('');
  $('scUp').querySelectorAll('button').forEach(function(b){b.onclick=function(){var u=d.upsells[+b.dataset.i];add(u[0],u[1])}});
}
function open(){store.classList.add('open');$('cart').setAttribute('aria-hidden','false')}
function close(){store.classList.remove('open');$('cart').setAttribute('aria-hidden','true')}
$('openCart').onclick=open;$('closeCart').onclick=close;$('scrim').onclick=close;
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
$('heroAdd').onclick=function(){var p=B[cur].products[0];add(p[0],p[1]);open()};
set(cur);
})();
