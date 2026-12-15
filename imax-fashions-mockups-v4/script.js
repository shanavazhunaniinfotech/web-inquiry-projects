/* =========================================================
   I-Max Fashions — V4 · Brooklyn Edit concept engine
   Product data (data.js) is a snapshot of the live Shopify catalogue
   (imaxfashions.com/products.json). Variant IDs are real, so Checkout
   and "Buy with Shop Pay" hand the bag to the store's own checkout.
   ========================================================= */
(function(){
'use strict';

var STORE='https://imaxfashions.com';
var CDN='https://cdn.shopify.com/s/files/1/2251/1887/';
var FREE=50;
var KEY={cart:'imx6_cart',wish:'imx6_wish',recent:'imx6_recent',notes:'imx6_notes'};
var body=document.body;
var ROOT=body.getAttribute('data-root')||'';
var PAGE=body.getAttribute('data-page');
var P=(window.IMX_PRODUCTS||[]);
var byH={},byV={};
P.forEach(function(p){byH[p.h]=p;p.v.forEach(function(v){byV[v[0]]={p:p,v:v};});});
var anim={reveal:function(){},gallery:function(){},tiles:function(){}};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var isTouch=window.matchMedia('(hover: none)').matches;

/* ---------- helpers ---------- */
function $(s,c){return (c||document).querySelector(s);}
function $$(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s));}
function h(html){var t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild;}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function money(n){n=Math.round(n*100)/100;return '$'+(n%1?n.toFixed(2):String(n));}
function img(path,w){if(!path)return '';if(/^https?:/.test(path))return path;return CDN+path+'?width='+(w||600);}
function srcset(path){return [360,540,720,960].map(function(w){return img(path,w)+' '+w+'w';}).join(', ');}
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function url(path){return ROOT+path;}
function pUrl(p){return url('product/?p='+encodeURIComponent(p.h));}
function cUrl(q){return url('collection/?'+q);}
function qs(){var o={};location.search.replace(/^\?/,'').split('&').forEach(function(kv){if(!kv)return;var a=kv.split('=');o[decodeURIComponent(a[0])]=decodeURIComponent((a[1]||'').replace(/\+/g,' '));});return o;}
function uniq(a){var s={},o=[];a.forEach(function(x){if(!s[x]){s[x]=1;o.push(x);}});return o;}
function pick(a,n){return a.slice(0,n);}

/* ---------- product model ---------- */
var SIZE_ORDER=['XXS','XS','S','SMALL','M','MEDIUM','L','LARGE','XL','X-LARGE','XXL','2XL','XX-LARGE','3XL','4XL','5XL'];
function sizeKey(s){var u=String(s).toUpperCase().trim();var i=SIZE_ORDER.indexOf(u);if(i>-1)return i;var m=u.match(/[\d.]+/);if(m){var n=parseFloat(m[0]);var m2=u.match(/[X×]\s*(\d+)/);return 100+n+(m2?parseFloat(m2[1])/100:0);}return 999;}
function sizeLabel(s){var u=String(s).trim();var map={'Small':'S','Medium':'M','Large':'L','X-Large':'XL','XX-Large':'XXL','2XL':'XXL','XXX-Large':'3XL','XXXX-Large':'4XL','One Size':'One size','Default Title':'One size'};if(map[u])return map[u];var m=u.match(/^(\d+)\s*W?\s*[x×]\s*(\d+)\s*L?$/i);if(m)return m[1]+'×'+m[2];return u;}
function colors(p){return uniq(p.v.map(function(v){return v[1];}));}
function sizesFor(p,c){var list=p.v.filter(function(v){return c==null||v[1]===c;});var by={};list.forEach(function(v){var k=v[2];if(!by[k]||v[5])by[k]=v;});return Object.keys(by).sort(function(a,b){return sizeKey(a)-sizeKey(b);}).map(function(k){return by[k];});}
function minPrice(p){return Math.min.apply(null,p.v.map(function(v){return v[3];}));}
function cmpPrice(p){var v=p.v.filter(function(v){return v[4]>v[3]*1.04;})[0];return v?v[4]:0;}
function avail(p){return p.v.some(function(v){return v[5];});}
function firstColor(p){var cs=colors(p);for(var i=0;i<cs.length;i++){if(p.v.some(function(v){return v[1]===cs[i]&&v[5];}))return cs[i];}return cs[0];}
function colorImg(p,c){var v=p.v.filter(function(v){return v[1]===c;})[0];return v?p.imgs[v[6]]||p.imgs[0]:p.imgs[0];}
function oneSize(p){var s=uniq(p.v.map(function(v){return v[2];}));return s.length===1;}
function lowStock(p,c){var s=sizesFor(p,c);var a=s.filter(function(v){return v[5];}).length;return s.length>2&&a>0&&a<=2?a:0;}
var SUB={outerwear:'Jackets & outerwear',sweats:'Hoodies & sweats',tops:'Tees, polos & tops',denim:'Jeans & pants',sneakers:'Sneakers',boots:'Boots',bags:'Backpacks',hats:'Hats & beanies',acc:'Belts & gloves',care:'Sneaker care'};
function sub(p){var t=p.type||'';
  if(/Dress|Skirt/i.test(p.t+' '+t))return /Skirt/i.test(t)?'denim':'tops';
  if(/Jacket|Coat|Vest/i.test(t))return 'outerwear';
  if(/Hood|Sweat/i.test(t))return 'sweats';
  if(/T-Shirt|Polo|Shirt|Top/i.test(t))return 'tops';
  if(/Jean|Pant|Short/i.test(t))return 'denim';
  if(/Sneaker/i.test(t))return 'sneakers';
  if(/Boot/i.test(t))return 'boots';
  if(/Backpack/i.test(t))return 'bags';
  if(/Hat|Beanie/i.test(t))return 'hats';
  if(/Care/i.test(t)||p.c==='care')return 'care';
  return 'acc';}
var FAM=[['Black',/black|noir|jet|onyx|ebony|bk\b/i,'#151515'],['White',/white|ivory|chalk|cloud/i,'#f7f7f4'],['Grey',/gr[ae]y|charcoal|heather|silver|smoke|ash|pewter|granite|concrete/i,'#9a9a98'],['Navy',/navy|midnight/i,'#1e2a44'],['Blue',/blue|denim|indigo|wash|royal|sky|teal|aqua|cobalt|stone|rinse|lookin/i,'#3f6ea5'],['Green',/green|olive|moss|forest|sage|army|camo|hunter|khaki green/i,'#4f6a43'],['Brown',/brown|tan|walnut|earth|chocolate|camel|mocha|coffee|cognac|carhartt brown|wheat|bark|chestnut|cedar|cigar|tobacco|rust|bison/i,'#7a5232'],['Beige',/beige|cream|oat|sand|natural|bone|ecru|khaki|taupe|birch|stone|nude|almond|latte/i,'#d9cbb0'],['Red',/red|burgundy|ruby|mahogany|wine|maroon|cardinal|crimson/i,'#b3242a'],['Pink',/pink|rose|blush|mauve|berry/i,'#e7a0b3'],['Yellow',/yellow|gold|mustard|lemon/i,'#e5b836'],['Orange',/orange|coral|peach/i,'#e8712c'],['Purple',/purple|violet|lilac|lavender|plum/i,'#7d5aa6']];
function fam(c){if(!c)return 'Multi';for(var i=0;i<FAM.length;i++)if(FAM[i][1].test(c))return FAM[i][0];return 'Multi';}
function famHex(f){for(var i=0;i<FAM.length;i++)if(FAM[i][0]===f)return FAM[i][2];return 'conic-gradient(#e5b836,#b3242a,#3f6ea5,#4f6a43,#e5b836)';}
function swHex(c){return famHex(fam(c));}

/* ---------- icons ---------- */
var ICONS='<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+
'<symbol id="i-truck" viewBox="0 0 24 24"><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></symbol>'+
'<symbol id="i-return" viewBox="0 0 24 24"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></symbol>'+
'<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6z"/><path d="m8.8 12 2.2 2.2 4.4-4.4"/></symbol>'+
'<symbol id="i-store" viewBox="0 0 24 24"><path d="M4 9.5V20h16V9.5M3 4h18l1 5.5H2zM9 20v-6h6v6"/></symbol>'+
'<symbol id="i-card" viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/></symbol>'+
'<symbol id="i-arrow-r" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>'+
'<symbol id="i-arrow-l" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></symbol>'+
'<symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>'+
'<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></symbol>'+
'<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></symbol>'+
'<symbol id="i-bag" viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/></symbol>'+
'<symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/></symbol>'+
'<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/></symbol>'+
'<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>'+
'<symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14"/></symbol>'+
'<symbol id="i-sliders" viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></symbol>'+
'<symbol id="i-ruler" viewBox="0 0 24 24"><path d="m3 16 13-13 5 5-13 13z"/><path d="m7 12 2 2M10 9l2 2M13 6l2 2"/></symbol>'+
'<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></symbol>'+
'<symbol id="i-lock" viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></symbol>'+
'<symbol id="i-bolt" viewBox="0 0 24 24"><path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/></symbol>'+
'<symbol id="i-insta" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/></symbol>'+
'<symbol id="i-fb" viewBox="0 0 24 24"><path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9a.5.5 0 0 1 .5-.5z"/></symbol>'+
'<symbol id="i-tiktok" viewBox="0 0 24 24"><path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.5 2.5 2.3 4 5 4"/></symbol>'+
'<symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/></symbol>'+
'</svg>';

/* ---------- chrome (header, drawers, footer) ---------- */
function megaCol(title,links){return '<div><h3>'+title+'</h3><ul>'+links.map(function(l){return '<li><a href="'+l[1]+'">'+l[0]+(l[2]?' <small>'+l[2]+'</small>':'')+'</a></li>';}).join('')+'</ul></div>';}
function count(f){return P.filter(f).length;}
function brandsBy(f){var m={};P.filter(f).forEach(function(p){m[p.b]=(m[p.b]||0)+1;});return Object.keys(m).sort(function(a,b){return m[b]-m[a];});}
function buildMega(dept){
  var g=dept==='men'?'m':'w';
  var cats=Object.keys(SUB).filter(function(k){return count(function(p){return (p.g===g||p.g==='u')&&sub(p)===k;})>0;});
  var c1=cats.map(function(k){return [SUB[k],cUrl('c='+(dept)+'&s='+k),count(function(p){return (p.g===g||p.g==='u')&&sub(p)===k;})];});
  var br=brandsBy(function(p){return p.g===g;}).slice(0,9).map(function(b){return [b,cUrl('c='+dept+'&brand='+encodeURIComponent(b))];});
  var feat=dept==='men'?[['Outerwear','https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=600&q=70&auto=format&fit=crop',cUrl('c=men&s=outerwear')],['Workwear','https://images.unsplash.com/photo-1520975954732-35dd22299614?w=600&q=70&auto=format&fit=crop',cUrl('c=men&brand=Carhartt')]]:[['Denim edit','https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=70&auto=format&fit=crop',cUrl('c=women&s=denim')],['Boots','https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=70&auto=format&fit=crop',cUrl('c=boots')]];
  return '<div class="wrap mega__inner">'+megaCol('Shop '+dept,[['New arrivals',cUrl('c='+dept+'&sort=new')],['Shop all '+dept,cUrl('c='+dept)]].concat(c1))+megaCol('Top brands',br)+megaCol('Quick links',[['Under $50',cUrl('c='+dept+'&max=50')],['Sneaker care',cUrl('c=care')],['Hats & beanies',cUrl('c=accessories&s=hats')],['Store pickup','#store-info']])+
  '<div class="mega__feat">'+feat.map(function(f){return '<a class="mega__card" href="'+f[2]+'"><img src="'+f[1]+'" alt="" loading="lazy"><span>'+f[0]+'</span></a>';}).join('')+'</div></div>';
}
function chromeTop(){
  return ICONS+
  '<div class="announce"><div class="wrap announce__inner"><div class="announce__side"><a href="tel:+17182720196">(718) 272-0196</a></div><div class="announce__rot" id="announce">'+
  '<p class="on"><svg class="i" style="width:15px;height:15px"><use href="#i-truck"/></svg> Free U.S. shipping on orders over $50</p>'+
  '<p><svg class="i" style="width:15px;height:15px"><use href="#i-return"/></svg> Free 30-day returns. We send the label.</p>'+
  '<p><svg class="i" style="width:15px;height:15px"><use href="#i-store"/></svg> Order online, pick up same day in Brooklyn</p>'+
  '<p><svg class="i" style="width:15px;height:15px"><use href="#i-card"/></svg> Pay in 4 interest-free with Shop Pay</p>'+
  '</div><div class="announce__side"><a href="#store-info">Store &amp; hours</a><a href="#">Track order</a></div></div></div>'+
  '<header class="hdr" id="hdr"><div class="wrap hdr__inner">'+
    '<nav class="nav" aria-label="Main">'+
      '<a class="nav__new" href="'+cUrl('c=new')+'">New in</a>'+
      '<button aria-expanded="false" data-mega="men">Men</button>'+
      '<button aria-expanded="false" data-mega="women">Women</button>'+
      '<a href="'+cUrl('c=sneakers')+'">Sneakers</a>'+
      '<a href="'+cUrl('c=boots')+'">Boots</a>'+
      '<a href="'+cUrl('c=accessories')+'">Accessories</a>'+
      '<a href="'+url('index.html')+'#brands">Brands</a>'+
    '</nav>'+
    '<button class="tool burger" id="burger" aria-label="Open menu"><svg class="i"><use href="#i-menu"/></svg></button>'+
    '<a class="logo" href="'+url('index.html')+'" aria-label="I-Max Fashions home"><b>I-MAX</b><small>FASHIONS · BROOKLYN</small></a>'+
    '<div class="hdr__tools">'+
      '<button class="searchbtn" id="open-search" aria-label="Search"><svg class="i"><use href="#i-search"/></svg><span>Search Carhartt, Merrell…</span><kbd>/</kbd></button>'+
      '<a class="tool" href="'+STORE+'/account" aria-label="Account"><svg class="i"><use href="#i-user"/></svg></a>'+
      '<button class="tool" id="open-wish" aria-label="Wishlist"><svg class="i"><use href="#i-heart"/></svg><span class="badge-count" id="wish-count">0</span></button>'+
      '<button class="tool" id="open-cart" aria-label="Open bag"><svg class="i"><use href="#i-bag"/></svg><span class="badge-count" id="cart-count">0</span></button>'+
    '</div></div>'+
    '<div class="mega" id="mega-men" data-mega-panel="men">'+buildMega('men')+'</div>'+
    '<div class="mega" id="mega-women" data-mega-panel="women">'+buildMega('women')+'</div>'+
  '</header>';
}
function chromeBottom(){
  var yr=new Date().getFullYear();
  return '<footer class="foot" id="store-info"><div class="wrap">'+
  '<div class="foot__top">'+
    '<div class="foot__about"><a class="logo" href="'+url('index.html')+'"><b>I-MAX</b><small>FASHIONS · BROOKLYN</small></a><p>Name-brand clothing, sneakers and boots, picked in our store at 1466 Rockaway Pkwy, Brooklyn, NY 11236.</p>'+
    '<div class="foot__social"><a href="https://www.instagram.com/imaxfashions/" aria-label="Instagram"><svg class="i"><use href="#i-insta"/></svg></a><a href="https://facebook.com/imaxfashions" aria-label="Facebook"><svg class="i"><use href="#i-fb"/></svg></a><a href="#" aria-label="TikTok"><svg class="i"><use href="#i-tiktok"/></svg></a><a href="mailto:support@imaxfashions.com" aria-label="Email"><svg class="i"><use href="#i-mail"/></svg></a></div></div>'+
    '<div><h4>Shop</h4><ul><li><a href="'+cUrl('c=new')+'">New in</a></li><li><a href="'+cUrl('c=men')+'">Men</a></li><li><a href="'+cUrl('c=women')+'">Women</a></li><li><a href="'+cUrl('c=sneakers')+'">Sneakers</a></li><li><a href="'+cUrl('c=boots')+'">Boots</a></li><li><a href="'+cUrl('c=care')+'">Sneaker care</a></li></ul></div>'+
    '<div><h4>Help</h4><ul><li><a href="#">Track your order</a></li><li><a href="#">Shipping</a></li><li><a href="#">Returns &amp; exchanges</a></li><li><a href="#">Size guide</a></li><li><a href="mailto:support@imaxfashions.com">Contact us</a></li></ul></div>'+
    '<div><h4>Visit</h4><ul><li>1466 Rockaway Pkwy</li><li>Brooklyn, NY 11236</li><li><a href="tel:+17182720196">(718) 272-0196</a></li><li><a href="https://maps.google.com/?q=1466+Rockaway+Pkwy+Brooklyn+NY+11236" target="_blank" rel="noopener">Directions →</a></li></ul></div>'+
    '<div><h4>Top brands</h4><ul>'+brandsBy(function(){return true;}).slice(0,6).map(function(b){return '<li><a href="'+cUrl('c=all&brand='+encodeURIComponent(b))+'">'+esc(b)+'</a></li>';}).join('')+'</ul></div>'+
  '</div>'+
  '<div class="foot__big" aria-hidden="true">I-MAX</div>'+
  '<div class="foot__bottom"><span>© '+yr+' I-Max Fashions, Brooklyn NY · Concept by SRH Web Agency</span><div class="paylogos"><span>VISA</span><span>MC</span><span>AMEX</span><span>DISCOVER</span><span>PAYPAL</span><span>SHOP PAY</span><span>APPLE PAY</span></div></div>'+
  '</div></footer>'+
  '<div class="scrim" id="scrim"></div>'+
  '<aside class="drawer" id="cart" aria-label="Your bag" aria-hidden="true"><div class="drawer__head"><h2>Your bag <span id="cart-n">(0)</span></h2><button class="x" data-close aria-label="Close bag"><svg class="i"><use href="#i-x"/></svg></button></div>'+
    '<div class="ship" id="ship"></div><div class="drawer__body" id="cart-body" data-lenis-prevent></div><div class="cart-foot" id="cart-foot"></div></aside>'+
  '<aside class="drawer" id="wish" aria-label="Wishlist" aria-hidden="true"><div class="drawer__head"><h2>Saved <span id="wish-n">(0)</span></h2><button class="x" data-close aria-label="Close"><svg class="i"><use href="#i-x"/></svg></button></div><div class="drawer__body" id="wish-body" data-lenis-prevent></div></aside>'+
  '<aside class="drawer drawer--left" id="menu" aria-label="Menu" aria-hidden="true"><div class="drawer__head"><a class="logo" href="'+url('index.html')+'" style="align-items:flex-start"><b>I-MAX</b><small>FASHIONS · BROOKLYN</small></a><button class="x" data-close aria-label="Close menu"><svg class="i"><use href="#i-x"/></svg></button></div><div class="drawer__body" id="menu-body" data-lenis-prevent></div></aside>'+
  '<div class="search" id="search" role="dialog" aria-label="Search" aria-hidden="true"><div class="wrap search__bar"><svg class="i"><use href="#i-search"/></svg><input id="search-input" type="search" placeholder="Search brands, styles, sizes…" autocomplete="off"><button class="x" data-close aria-label="Close search"><svg class="i"><use href="#i-x"/></svg></button></div><div class="search__body" data-lenis-prevent><div class="wrap search__cols"><div><h4>Popular</h4><div class="search__terms" id="search-terms"></div></div><div><h4 id="search-h">Trending right now</h4><div class="search__results" id="search-results"></div></div></div></div></div>'+
  '<div class="modal" id="modal" aria-hidden="true"><div class="modal__box" role="dialog" aria-modal="true"><button class="x modal__x" data-close aria-label="Close"><svg class="i"><use href="#i-x"/></svg></button><div id="modal-body"></div></div></div>'+
  '<div class="zoom" id="zoom"><button class="x" aria-label="Close zoom"><svg class="i"><use href="#i-x"/></svg></button><img alt=""></div>'+
  '<div class="toast" id="toast" role="status" aria-live="polite"></div>'+
  '<button class="notes-toggle" id="notes-toggle" aria-pressed="false" aria-label="Why this layout?"><i>?</i><span>Why this layout?</span></button>';
}
$('#chrome-top').outerHTML=chromeTop();
$('#chrome-bottom').outerHTML=chromeBottom();

/* ---------- overlays ---------- */
var scrim=$('#scrim'),openEl=null,lenis=null;
function lock(on){document.documentElement.style.overflow=on?'hidden':'';if(lenis){on?lenis.stop():lenis.start();}}
function open(el){if(openEl&&openEl!==el)close(true);openEl=el;el.classList.add('open');el.setAttribute('aria-hidden','false');scrim.classList.add('on');lock(true);
  var f=el.querySelector('input,button:not([data-close]),a');if(f&&el.id!=='cart')setTimeout(function(){f.focus({preventScroll:true});},350);}
function close(silent){if(!openEl)return;openEl.classList.remove('open');openEl.setAttribute('aria-hidden','true');openEl=null;if(!silent){scrim.classList.remove('on');lock(false);}closeMega();}
scrim.addEventListener('click',function(){close();});
document.addEventListener('click',function(e){var c=e.target.closest('[data-close]');if(c&&!c.hasAttribute('data-close-filters'))close();});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){close();closeZoom();closeMega();}
  if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();openSearch();}
});

/* mega */
var megaTimer;
function closeMega(){$$('.mega').forEach(function(m){m.classList.remove('open');});var hh=$('#hdr');if(hh)hh.classList.remove('mega-on');$$('[data-mega]').forEach(function(b){b.setAttribute('aria-expanded','false');});}
$$('[data-mega]').forEach(function(b){
  var panel=$('#mega-'+b.dataset.mega);
  function show(){clearTimeout(megaTimer);closeMega();panel.classList.add('open');$('#hdr').classList.add('mega-on');b.setAttribute('aria-expanded','true');}
  function hide(){megaTimer=setTimeout(closeMega,180);}
  b.addEventListener('mouseenter',show);b.addEventListener('mouseleave',hide);
  b.addEventListener('click',function(){panel.classList.contains('open')?closeMega():show();});
  panel.addEventListener('mouseenter',function(){clearTimeout(megaTimer);});panel.addEventListener('mouseleave',hide);
});

/* header hide on scroll */
var hdr=$('#hdr'),lastY=0;
function onScroll(){var y=window.scrollY;hdr.classList.toggle('is-scrolled',y>10);
  var hide=y>lastY&&y>400&&!openEl&&!$('.mega.open');hdr.classList.toggle('is-hidden',hide);body.classList.toggle('hdr-hidden',hide);lastY=y;}
window.addEventListener('scroll',onScroll,{passive:true});

/* announcement rotator */
(function(){var ps=$$('#announce p'),i=0;if(ps.length<2)return;setInterval(function(){var a=ps[i];a.classList.remove('on');a.classList.add('off');i=(i+1)%ps.length;var b=ps[i];b.classList.remove('off');void b.offsetWidth;b.classList.add('on');setTimeout(function(){a.classList.remove('off');},700);},4200);})();

/* mobile menu */
(function(){
  var m=$('#menu-body');
  function acc(title,links){return '<details class="fgroup" style="padding:0 22px"><summary style="font:400 30px/1 var(--f-serif);letter-spacing:-.01em;text-transform:none;padding:18px 0">'+title+'</summary><div class="fgroup__in">'+links.map(function(l){return '<a class="fopt" href="'+l[1]+'">'+l[0]+(l[2]?'<small>'+l[2]+'</small>':'')+'</a>';}).join('')+'</div></details>';}
  function dept(d){var g=d==='men'?'m':'w';return [['Shop all '+d,cUrl('c='+d)],['New arrivals',cUrl('c='+d+'&sort=new')]].concat(Object.keys(SUB).map(function(k){var n=count(function(p){return (p.g===g||p.g==='u')&&sub(p)===k;});return n?[SUB[k],cUrl('c='+d+'&s='+k),n]:null;}).filter(Boolean));}
  m.innerHTML='<div style="padding:16px 22px 6px"><button class="searchbtn" style="width:100%;min-width:0;background:var(--bg);display:flex" data-open-search><svg class="i"><use href="#i-search"/></svg><span style="display:inline">Search 30+ brands</span></button></div>'+
  '<a class="fopt" style="padding:18px 22px;font:400 30px/1 var(--f-serif);letter-spacing:-.01em;color:var(--accent);border-bottom:1px solid var(--line)" href="'+cUrl('c=new')+'">New in</a>'+
  acc('Men',dept('men'))+acc('Women',dept('women'))+
  acc('Sneakers & boots',[["Men's sneakers",cUrl('c=sneakers&g=m')],["Women's sneakers",cUrl('c=sneakers&g=w')],['Boots',cUrl('c=boots')],['Sneaker care',cUrl('c=care')]])+
  acc('Accessories',[['Backpacks',cUrl('c=accessories&s=bags')],['Hats & beanies',cUrl('c=accessories&s=hats')],['Belts & gloves',cUrl('c=accessories&s=acc')]])+
  acc('Brands',brandsBy(function(){return true;}).map(function(b){return [b,cUrl('c=all&brand='+encodeURIComponent(b))];}))+
  '<div class="cart-perks" style="grid-template-columns:1fr;margin-top:10px"><div><svg class="i"><use href="#i-truck"/></svg>Free shipping over $50</div><div><svg class="i"><use href="#i-return"/></svg>Free 30-day returns</div><div><svg class="i"><use href="#i-pin"/></svg>1466 Rockaway Pkwy, Brooklyn · <a href="tel:+17182720196" style="text-decoration:underline">(718) 272-0196</a></div></div>';
  $('#burger').addEventListener('click',function(){open($('#menu'));});
})();

/* toast */
var toastT;
function toast(html,imgSrc,action){var t=$('#toast');t.innerHTML=(imgSrc?'<img src="'+imgSrc+'" alt="">':'')+'<span>'+html+'</span>'+(action?'<button>'+action[0]+'</button>':'');
  if(action)t.querySelector('button').onclick=function(){t.classList.remove('on');action[1]();};
  t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on');},3600);}

/* ---------- cart ---------- */
var cart=load(KEY.cart,[]).filter(function(l){return byV[l.v];});
function cartCount(){return cart.reduce(function(s,l){return s+l.q;},0);}
function cartTotal(){return cart.reduce(function(s,l){return s+byV[l.v].v[3]*l.q;},0);}
function addToCart(vid,q,opts){opts=opts||{};var x=byV[vid];if(!x)return;var l=cart.filter(function(l){return l.v===vid;})[0];if(l)l.q+=q||1;else cart.unshift({v:vid,q:q||1});save(KEY.cart,cart);renderCart();bumpCount();
  if(opts.silent)return;if(opts.toast){toast(opts.toast,img(x.p.imgs[x.v[6]]||x.p.imgs[0],120),['View bag',openCart]);return;}openCart();}
function bumpCount(){var c=$('#cart-count');c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump');}
function openCart(){renderCart();open($('#cart'));}
function setQty(vid,q){cart=cart.map(function(l){if(l.v===vid)l.q=q;return l;}).filter(function(l){return l.q>0;});save(KEY.cart,cart);renderCart();}
function swapVariant(oldV,newV){var o=cart.filter(function(l){return l.v===oldV;})[0];if(!o)return;var ex=cart.filter(function(l){return l.v===newV;})[0];if(ex){ex.q+=o.q;cart=cart.filter(function(l){return l!==o;});}else o.v=newV;save(KEY.cart,cart);renderCart();}
function checkoutUrl(lines){return STORE+'/cart/'+lines.map(function(l){return l.v+':'+l.q;}).join(',');}
function shipHtml(total){var left=FREE-total;var pct=Math.min(100,total/FREE*100);
  return '<p>'+(left>0?'<svg class="i" style="width:17px;height:17px"><use href="#i-truck"/></svg> You\'re <b>'+money(left)+'</b> away from <b>free shipping</b>':'<svg class="i" style="width:17px;height:17px;color:var(--ok)"><use href="#i-truck"/></svg> <b>Free shipping unlocked.</b> Nice.')+'</p><div class="ship__bar"><span style="width:'+pct+'%"></span></div>';}
function upsells(){
  var inCart={};cart.forEach(function(l){inCart[byV[l.v].p.h]=1;});
  var hasShoes=cart.some(function(l){var p=byV[l.v].p;return p.c==='sneakers'||p.c==='boots';});
  var pool=P.filter(function(p){return !inCart[p.h]&&avail(p);});
  var care=pool.filter(function(p){return p.c==='care';});
  var small=pool.filter(function(p){return (p.c==='hats'||sub(p)==='acc')&&minPrice(p)<=60;});
  var list=hasShoes?care.slice(0,3).concat(small.slice(0,2)):small.slice(0,3).concat(care.slice(0,2));
  var left=FREE-cartTotal();
  if(left>0){list.sort(function(a,b){return Math.abs(minPrice(a)-left)-Math.abs(minPrice(b)-left);});}
  return list.slice(0,5);
}
function renderCart(){
  var n=cartCount(),t=cartTotal();
  var cc=$('#cart-count');cc.textContent=n;cc.classList.toggle('on',n>0);
  $('#cart-n').textContent='('+n+')';
  var ship=$('#ship');ship.innerHTML=shipHtml(t);ship.classList.toggle('done',t>=FREE);ship.style.display=n?'':'none';
  var b=$('#cart-body'),f=$('#cart-foot');
  if(!n){
    b.innerHTML='<div class="cart-empty"><div class="cart-empty__ico"><svg class="i" style="width:30px;height:30px"><use href="#i-bag"/></svg></div><h3>Your bag is empty</h3><p class="muted">Let\'s fix that. Start with what\'s trending.</p><div class="chips"><a class="chip" href="'+cUrl('c=men')+'">Men</a><a class="chip" href="'+cUrl('c=women')+'">Women</a><a class="chip" href="'+cUrl('c=sneakers')+'">Sneakers</a><a class="chip" href="'+cUrl('c=new')+'">New in</a></div></div>'+
    '<div class="upsell"><div class="upsell__head"><h3>Trending now</h3></div><div class="upsell__row">'+P.filter(function(p){return p.new&&avail(p);}).slice(0,6).map(upHtml).join('')+'</div></div>';
    f.innerHTML='';f.style.display='none';return;}
  f.style.display='';
  b.innerHTML=cart.map(function(l){var x=byV[l.v],p=x.p,v=x.v;var sizes=sizesFor(p,v[1]);
    return '<div class="line" data-v="'+v[0]+'"><a class="line__img" href="'+pUrl(p)+'"><img src="'+img(p.imgs[v[6]]||p.imgs[0],240)+'" alt="'+esc(p.t)+'"></a><div>'+
    '<div class="line__top"><div><p class="line__brand">'+esc(p.b)+'</p><p class="line__title"><a href="'+pUrl(p)+'">'+esc(p.t)+'</a></p><p class="line__meta">'+[v[1],oneSize(p)?'':'Size '+sizeLabel(v[2])].filter(Boolean).map(esc).join(' · ')+'</p>'+
    (sizes.length>1?'<label class="line__size"><span class="sr">Change size</span><select data-swap="'+v[0]+'">'+sizes.map(function(s){return '<option value="'+s[0]+'"'+(s[0]===v[0]?' selected':'')+(s[5]?'':' disabled')+'>Size '+esc(sizeLabel(s[2]))+(s[5]?'':' (sold out)')+'</option>';}).join('')+'</select></label>':'')+
    '</div><div class="line__price">'+money(v[3]*l.q)+(v[4]>v[3]?'<s>'+money(v[4]*l.q)+'</s>':'')+'</div></div>'+
    '<div class="line__bottom"><div class="qty"><button data-dec="'+v[0]+'" aria-label="Decrease"><svg class="i"><use href="#i-minus"/></svg></button><span>'+l.q+'</span><button data-inc="'+v[0]+'" aria-label="Increase"><svg class="i"><use href="#i-plus"/></svg></button></div><button class="line__rm" data-rm="'+v[0]+'">Remove</button></div></div></div>';}).join('')+
    (function(){var u=upsells();if(!u.length)return '';var left=FREE-t;return '<div class="upsell"><div class="upsell__head"><h3>'+(left>0?'Add '+money(left)+' for free shipping':'Complete your order')+'</h3><span>'+(cart.some(function(l){var p=byV[l.v].p;return p.c==='sneakers'||p.c==='boots';})?'Protect your new pair':'Picked for you')+'</span></div><div class="upsell__row">'+u.map(upHtml).join('')+'</div></div>';})()+
    '<div class="cart-perks"><div><svg class="i"><use href="#i-return"/></svg>Free 30-day returns</div><div><svg class="i"><use href="#i-shield"/></svg>100% authentic</div><div><svg class="i"><use href="#i-store"/></svg>Free store pickup</div><div><svg class="i"><use href="#i-lock"/></svg>Secure checkout</div></div>';
  f.innerHTML='<div class="cart-foot__row"><span>Subtotal</span><b>'+money(t)+'</b></div><p class="small muted">Taxes calculated at checkout. Or 4 interest-free payments of '+money(t/4)+' with <span class="shoppay">shop</span></p>'+
    '<a class="btn btn--dark btn--block btn--lg" href="'+checkoutUrl(cart)+'"><svg class="i" style="width:17px;height:17px"><use href="#i-lock"/></svg> Checkout · '+money(t)+'</a>'+
    '<a class="btn btn--shop btn--block" href="'+checkoutUrl(cart)+'">Buy with <b style="font-style:italic">shop</b>Pay</a>'+
    '<div class="paylogos"><span>VISA</span><span>MC</span><span>AMEX</span><span>PAYPAL</span><span>APPLE PAY</span></div>';
}
function upHtml(p){var c=firstColor(p);return '<div class="up"><a class="up__img" href="'+pUrl(p)+'"><img src="'+img(colorImg(p,c),160)+'" alt="" loading="lazy"></a><p>'+(p.b==='Gold Standard'?'<span class="tag">Our sister brand</span>':'<span class="muted">'+esc(p.b)+'</span>')+'<b>'+esc(p.t)+'</b>'+money(minPrice(p))+'</p><button data-quick="'+p.h+'" aria-label="Add '+esc(p.t)+'"><svg class="i"><use href="#i-plus"/></svg></button></div>';}
$('#cart').addEventListener('click',function(e){var t;
  if((t=e.target.closest('[data-inc]'))){var id=+t.dataset.inc;var l=cart.filter(function(l){return l.v===id;})[0];setQty(id,l.q+1);}
  else if((t=e.target.closest('[data-dec]'))){var id2=+t.dataset.dec;var l2=cart.filter(function(l){return l.v===id2;})[0];setQty(id2,l2.q-1);}
  else if((t=e.target.closest('[data-rm]'))){var id3=+t.dataset.rm;var row=t.closest('.line');row.style.transition='opacity .25s,transform .3s';row.style.opacity=0;row.style.transform='translateX(20px)';setTimeout(function(){setQty(id3,0);},250);}
});
$('#cart').addEventListener('change',function(e){var s=e.target.closest('[data-swap]');if(s)swapVariant(+s.dataset.swap,+s.value);});
$('#open-cart').addEventListener('click',openCart);

/* ---------- wishlist ---------- */
var wish=load(KEY.wish,[]).filter(function(x){return byH[x];});
function renderWish(){var c=$('#wish-count');c.textContent=wish.length;c.classList.toggle('on',wish.length>0);$('#wish-n').textContent='('+wish.length+')';
  $('#wish-body').innerHTML=wish.length?'<div style="padding:18px 22px;display:grid;grid-template-columns:1fr 1fr;gap:16px">'+wish.map(function(x){return cardHtml(byH[x],{noQuick:true});}).join('')+'</div>':'<div class="cart-empty"><div class="cart-empty__ico"><svg class="i" style="width:30px;height:30px"><use href="#i-heart"/></svg></div><h3>Nothing saved yet</h3><p class="muted">Tap the heart on any product to keep it here.</p></div>';
  $$('[data-wish]').forEach(function(b){b.setAttribute('aria-pressed',wish.indexOf(b.dataset.wish)>-1?'true':'false');});}
function toggleWish(hd){var i=wish.indexOf(hd);if(i>-1)wish.splice(i,1);else{wish.unshift(hd);toast('Saved to your wishlist',img(byH[hd].imgs[0],120),['View',function(){open($('#wish'));}]);}save(KEY.wish,wish);renderWish();}
$('#open-wish').addEventListener('click',function(){open($('#wish'));});

/* ---------- product card ---------- */
function cardHtml(p,o){o=o||{};var c=firstColor(p),cs=colors(p).filter(Boolean);var i1=colorImg(p,c);var others=p.imgs.filter(function(x){return x!==i1;});var i2=others[0];
  var cmp=cmpPrice(p),pr=minPrice(p),low=lowStock(p,c);var sizes=sizesFor(p,c);
  var badges=[];if(cmp)badges.push('<span class="bdg bdg--sale">-'+Math.round((1-pr/cmp)*100)+'%</span>');else if(p.new)badges.push('<span class="bdg bdg--new">New</span>');if(p.b==='Gold Standard')badges.push('<span class="bdg bdg--care">Sister brand</span>');
  var quick='';if(!o.noQuick){quick=oneSize(p)?'<div class="qadd"><button class="btn btn--dark btn--sm" data-add="'+(sizes.filter(function(s){return s[5];})[0]||sizes[0])[0]+'">Add to bag · '+money(pr)+'</button></div>':
    '<div class="qadd"><p><span>Quick add</span><span>'+esc(c||'')+'</span></p><div class="qadd__sizes">'+sizes.map(function(s){return '<button data-add="'+s[0]+'"'+(s[5]?'':' disabled')+' aria-label="Add size '+esc(sizeLabel(s[2]))+'">'+esc(sizeLabel(s[2]))+'</button>';}).join('')+'</div></div>';
    quick+='<button class="qadd-m" data-quick="'+p.h+'" aria-label="Quick add '+esc(p.t)+'"><svg class="i"><use href="#i-plus"/></svg></button>';}
  return '<article class="card rv" data-h="'+p.h+'">'+
  '<div class="card__media"><div class="card__badges">'+badges.join('')+'</div>'+
  '<button class="wish" data-wish="'+p.h+'" aria-pressed="'+(wish.indexOf(p.h)>-1)+'" aria-label="Save '+esc(p.t)+'"><svg class="i"><use href="#i-heart"/></svg></button>'+
  '<img class="img1'+(i2?' has2':'')+'" src="'+img(i1,540)+'" srcset="'+srcset(i1)+'" sizes="(max-width:760px) 50vw, 25vw" alt="'+esc(p.b+' '+p.t)+'" loading="lazy">'+(i2?'<img class="img2" src="'+img(i2,540)+'" alt="" loading="lazy">':'')+quick+'</div>'+
  '<div class="card__body"><span class="card__brand">'+esc(p.b)+'</span><h3 class="card__title"><a href="'+pUrl(p)+'">'+esc(p.t)+'</a></h3>'+
  '<div class="card__row"><span class="price">'+money(pr)+(cmp?'<s>'+money(cmp)+'</s>':'')+'</span>'+(cs.length>1?'<span class="sw">'+cs.slice(0,4).map(function(x){return '<i style="background:'+swHex(x)+'" title="'+esc(x)+'"></i>';}).join('')+(cs.length>4?'<small>+'+(cs.length-4)+'</small>':'')+'</span>':'')+'</div>'+
  (low?'<span class="card__note">Only '+low+' size'+(low>1?'s':'')+' left</span>':'')+'</div></article>';}
document.addEventListener('click',function(e){var t;
  if((t=e.target.closest('[data-add]'))){e.preventDefault();var vid=+t.dataset.add;var x=byV[vid];var b=t;b.innerHTML='✓';setTimeout(function(){b.textContent=oneSize(x.p)?'Add to bag · '+money(x.v[3]):sizeLabel(x.v[2]);},1200);addToCart(vid,1);}
  else if((t=e.target.closest('[data-wish]'))){e.preventDefault();toggleWish(t.dataset.wish);}
  else if((t=e.target.closest('[data-quick]'))){e.preventDefault();quickAdd(byH[t.dataset.quick]);}
  else if((t=e.target.closest('[data-open-search]'))){openSearch();}
});

/* quick add modal */
function quickAdd(p){if(!p)return;var c=firstColor(p);var sel=null;
  if(oneSize(p)&&colors(p).length<2){var v=p.v.filter(function(v){return v[5];})[0];if(v){addToCart(v[0],1);}return;}
  function draw(){var sizes=sizesFor(p,c);var cs=colors(p);
    $('#modal-body').innerHTML='<div class="qa"><div class="qa__img"><img src="'+img(colorImg(p,c),720)+'" alt=""></div><div class="qa__info"><span class="card__brand">'+esc(p.b)+'</span><h3>'+esc(p.t)+'</h3><div class="pdp__price"><b>'+money(minPrice(p))+'</b></div>'+
    (cs.length>1?'<div class="opt"><div class="opt__head"><b>Colour</b><span>'+esc(c)+'</span></div><div class="colors">'+cs.map(function(x){return '<button class="colorbtn'+(p.v.some(function(v){return v[1]===x&&v[5];})?'':' so')+'" data-qc="'+esc(x)+'" aria-pressed="'+(x===c)+'" aria-label="'+esc(x)+'"><img src="'+img(colorImg(p,x),120)+'" alt=""></button>';}).join('')+'</div></div>':'')+
    (oneSize(p)?'':'<div class="opt"><div class="opt__head"><b>Size</b><span id="qa-sel">'+(sel?sizeLabel(byV[sel].v[2]):'Pick a size')+'</span></div><div class="sizes">'+sizes.map(function(s){return '<button class="sizebtn'+(s[5]?'':' so')+'" data-qs="'+s[0]+'" aria-pressed="'+(sel===s[0])+'"'+(s[5]?'':' disabled')+'>'+esc(sizeLabel(s[2]))+'</button>';}).join('')+'</div><p class="opt__msg" id="qa-msg"></p></div>')+
    '<div class="buy" style="grid-template-columns:1fr"><button class="btn btn--dark btn--lg" id="qa-add">Add to bag</button></div><p style="margin-top:14px"><a class="link-arrow" href="'+pUrl(p)+'">View full details <svg class="i"><use href="#i-arrow-r"/></svg></a></p></div></div>';}
  draw();open($('#modal'));
  $('#modal-body').onclick=function(e){var t;
    if((t=e.target.closest('[data-qc]'))){c=t.dataset.qc;sel=null;draw();}
    else if((t=e.target.closest('[data-qs]'))){sel=+t.dataset.qs;draw();}
    else if(e.target.closest('#qa-add')){if(oneSize(p)){var v=sizesFor(p,c).filter(function(v){return v[5];})[0];sel=v&&v[0];}
      if(!sel){var m=$('#qa-msg');m.textContent='Please pick a size first.';m.className='opt__msg err';return;}close(true);addToCart(sel,1);}
  };}

/* rails */
function railNav(rail,scope){var wrap=(scope||rail.closest('section'));if(!wrap)return;var prev=$('.rn-prev',wrap),next=$('.rn-next',wrap);if(!prev)return;
  function step(){return rail.clientWidth*.8;}
  prev.onclick=function(){rail.scrollBy({left:-step(),behavior:'smooth'});};next.onclick=function(){rail.scrollBy({left:step(),behavior:'smooth'});};
  function upd(){prev.disabled=rail.scrollLeft<8;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-8;}
  rail.addEventListener('scroll',upd,{passive:true});setTimeout(upd,100);}

/* ---------- search ---------- */
var TERMS=['Carhartt jacket','True Religion','Hunter boots','Merrell Moab','Levi\'s 501','Skechers slip-ins','Sprayground','The North Face','Gold Standard'];
function openSearch(){open($('#search'));renderSearch('');}
$('#open-search').addEventListener('click',openSearch);
function score(p,q){var hay=(p.b+' '+p.t+' '+p.type+' '+SUB[sub(p)]+' '+(p.g==='m'?'men mens':p.g==='w'?'women womens':'')).toLowerCase();var ws=q.toLowerCase().replace(/[’']/g,'').split(/\s+/).filter(Boolean);var s=0;
  for(var i=0;i<ws.length;i++){var w=ws[i];var hh=hay.replace(/[’']/g,'');if(hh.indexOf(w)<0)return 0;s+=(p.b.toLowerCase().indexOf(w)===0?3:1)+(p.t.toLowerCase().indexOf(w)>-1?2:0);}return s;}
function hl(s,q){if(!q)return esc(s);var out=esc(s);q.split(/\s+/).filter(function(w){return w.length>1;}).forEach(function(w){out=out.replace(new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'),'<mark>$1</mark>');});return out;}
function renderSearch(q){q=q.trim();var res;
  if(!q){res=P.filter(function(p){return p.new;}).slice(0,8);$('#search-h').textContent='Trending right now';}
  else{res=P.map(function(p){return [p,score(p,q)];}).filter(function(x){return x[1]>0;}).sort(function(a,b){return b[1]-a[1];}).map(function(x){return x[0];});$('#search-h').innerHTML=res.length?res.length+' result'+(res.length>1?'s':'')+' for “'+esc(q)+'” · <a href="'+cUrl('c=all&q='+encodeURIComponent(q))+'" style="text-decoration:underline;color:var(--ink)">See all</a>':'';res=res.slice(0,8);}
  var brands=q?uniq(P.filter(function(p){return p.b.toLowerCase().indexOf(q.toLowerCase())>-1;}).map(function(p){return p.b;})).slice(0,4):[];
  $('#search-terms').innerHTML=brands.map(function(b){return '<a href="'+cUrl('c=all&brand='+encodeURIComponent(b))+'"><svg class="i"><use href="#i-arrow-r"/></svg>Shop '+hl(b,q)+'</a>';}).join('')+TERMS.filter(function(t){return !q||t.toLowerCase().indexOf(q.toLowerCase())>-1;}).slice(0,brands.length?4:9).map(function(t){return '<a href="'+cUrl('c=all&q='+encodeURIComponent(t))+'"><svg class="i"><use href="#i-search"/></svg>'+hl(t,q)+'</a>';}).join('');
  $('#search-results').innerHTML=res.length?res.map(function(p){var c=firstColor(p);return '<a class="sres" href="'+pUrl(p)+'"><div class="sres__img"><img src="'+img(colorImg(p,c),360)+'" alt="" loading="lazy"></div><p><span class="muted">'+hl(p.b,q)+'</span><b>'+hl(p.t,q)+'</b>'+money(minPrice(p))+'</p></a>';}).join(''):'<p class="search__empty">No matches for “'+esc(q)+'”. Try a brand like <a href="#" data-term="Carhartt" style="text-decoration:underline">Carhartt</a> or <a href="#" data-term="boots" style="text-decoration:underline">boots</a>.</p>';}
var sIn=$('#search-input');var sT;sIn.addEventListener('input',function(){clearTimeout(sT);sT=setTimeout(function(){renderSearch(sIn.value);},90);});
sIn.addEventListener('keydown',function(e){if(e.key==='Enter'&&sIn.value.trim())location.href=cUrl('c=all&q='+encodeURIComponent(sIn.value.trim()));});
$('#search').addEventListener('click',function(e){var t=e.target.closest('[data-term]');if(t){e.preventDefault();sIn.value=t.dataset.term;renderSearch(sIn.value);}});

/* zoom */
function openZoom(src){var z=$('#zoom');$('img',z).src=src;z.classList.add('open');lock(true);}
function closeZoom(){var z=$('#zoom');if(!z.classList.contains('open'))return;z.classList.remove('open');if(!openEl)lock(false);}
$('#zoom').addEventListener('click',closeZoom);

/* recently viewed */
function pushRecent(hd){var r=load(KEY.recent,[]).filter(function(x){return x!==hd;});r.unshift(hd);save(KEY.recent,r.slice(0,12));}
function renderRecent(exclude){var el=$('#rail-recent');if(!el)return;var r=load(KEY.recent,[]).filter(function(x){return byH[x]&&x!==exclude;});
  if(r.length<2){r=r.concat(P.filter(function(p){return p.new&&r.indexOf(p.h)<0&&p.h!==exclude;}).slice(0,8-r.length).map(function(p){return p.h;}));var hd=el.closest('section').querySelector('.h2');if(hd&&load(KEY.recent,[]).length<2)hd.innerHTML='Just <em class="serif">landed</em>';}
  el.innerHTML=r.slice(0,8).map(function(x){return cardHtml(byH[x]);}).join('');}

/* ---------- HOME ---------- */
function initHome(){
  var UN=function(id,w){return 'https://images.unsplash.com/photo-'+id+'?w='+(w||900)+'&q=75&auto=format&fit=crop';};

  // ---- campaign slider (Kith-style, progress bars) ----
  (function(){var hx=$('#hero');if(!hx)return;var slides=$$('.hx__slide',hx),bars=$$('.hx__bars button',hx),cur=0,T,DUR=7000,busy=false;
    hx.style.setProperty('--dur',DUR+'ms');
    function go(n){if(busy||n===cur)return;busy=true;n=(n+slides.length)%slides.length;var a=slides[cur],b=slides[n];
      b.classList.add('is-on');a.classList.add('is-leaving');a.classList.remove('is-on');
      bars.forEach(function(x,i){x.setAttribute('aria-selected',i===n?'true':'false');var bb=x.querySelector('b');bb.style.animation='none';void bb.offsetWidth;bb.style.animation='';});
      setTimeout(function(){a.classList.remove('is-leaving');busy=false;},1100);cur=n;arm();}
    function arm(){clearTimeout(T);if(!reduce)T=setTimeout(function(){go(cur+1);},DUR);}
    bars.forEach(function(x){x.addEventListener('click',function(){go(+x.dataset.go);});});
    $$('[data-step]',hx).forEach(function(x){x.addEventListener('click',function(){go(cur+(+x.dataset.step));});});
    hx.addEventListener('mouseenter',function(){hx.classList.add('paused');clearTimeout(T);});
    hx.addEventListener('mouseleave',function(){hx.classList.remove('paused');arm();});
    var sx=0;hx.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
    hx.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)go(cur+(dx<0?1:-1));},{passive:true});
    document.addEventListener('visibilitychange',function(){document.hidden?clearTimeout(T):arm();});
    arm();})();

  // ---- categories with lifestyle photos ----
  var CATS={m:[['Outerwear','1548126032-079a0fb0099d','c=men&s=outerwear',function(p){return p.g==='m'&&sub(p)==='outerwear';}],['Denim','1516257984-b1b4d707412e','c=men&s=denim',function(p){return p.g==='m'&&sub(p)==='denim';}],['Sneakers','1556906781-9a412961c28c','c=sneakers&g=m',function(p){return p.c==='sneakers'&&p.g==='m';}],['Hoodies','1556821840-3a63f95609a7','c=men&s=sweats',function(p){return p.g==='m'&&sub(p)==='sweats';}]],
            w:[['Outerwear','1544022613-e87ca75a784a','c=women&s=outerwear',function(p){return p.g==='w'&&sub(p)==='outerwear';}],['Denim','1517841905240-472988babdf9','c=women&s=denim',function(p){return p.g==='w'&&sub(p)==='denim';}],['Boots','1485968579580-b6d095142e6e','c=boots',function(p){return p.c==='boots';}],['Sets & sweats','1515886657613-9f3515b0c78f','c=women&s=sweats',function(p){return p.g==='w'&&(sub(p)==='sweats'||sub(p)==='tops');}]]};
  function drawCats(g){$('#cats').innerHTML=CATS[g].map(function(c){var n=count(c[3]);return '<a class="catx__tile cursor-view" data-cursor="Shop" href="'+cUrl(c[2])+'"><img src="'+UN(c[1],900)+'" alt="'+c[0]+'" loading="lazy"><div><b>'+c[0]+'</b><span>'+n+' styles →</span></div></a>';}).join('');anim.tiles($('#cats'));}
  drawCats('m');segs('cats',drawCats);

  // ---- new arrivals rail ----
  function trendList(v){if(v==='sneakers')return P.filter(function(p){return p.c==='sneakers';}).slice(0,12);return P.filter(function(p){return p.g===v&&p.c!=='sneakers';}).sort(function(a,b){return b.new-a.new;}).slice(0,12);}
  function drawTrend(v){var r=$('#rail-trend');r.innerHTML=trendList(v).map(function(p){return cardHtml(p);}).join('');r.scrollLeft=0;$('#trend-all').setAttribute('href',v==='sneakers'?cUrl('c=sneakers'):cUrl('c='+(v==='m'?'men':'women')+'&sort=new'));anim.reveal(r);r.dispatchEvent(new Event('scroll'));}
  drawTrend('m');segs('trend',drawTrend);railNav($('#rail-trend'));

  // ---- shop the look (pins only where the item is visible in the photo) ----
  var LOOK=[['carhartt-mens-montana-loose-fit-insulated-jacket-107082',30,55,'Black'],['true-religion-mens-buddha-logo-zip-hoodie',50,36,null],['levis-mens-501-original-fit-jeans-lookin-good-medium-wash',44,90,null],['reebok-unisex-adult-club-c-grounds-sneakers-collegiate-green-black-gum',null,null,null]];
  var media=$('#look-media'),list=$('#look-list'),total=0;
  LOOK.forEach(function(L,i){var p=byH[L[0]];if(!p)return;var c=L[3]&&colors(p).indexOf(L[3])>-1?L[3]:firstColor(p);L.c=c;total+=minPrice(p);
    if(L[1]!=null)media.insertAdjacentHTML('beforeend','<button class="pin" style="left:'+L[1]+'%;top:'+L[2]+'%" data-pin="'+i+'" aria-label="'+esc(p.t)+'">'+(i+1)+'</button>');
    list.insertAdjacentHTML('beforeend','<li class="look__item" data-li="'+i+'"><span class="n">'+(i+1)+'</span><a class="im" href="'+pUrl(p)+'"><img src="'+img(colorImg(p,c),160)+'" alt="" loading="lazy"></a><p><span class="muted">'+esc(p.b)+'</span><b><a href="'+pUrl(p)+'">'+esc(p.t)+'</a></b></p><span class="price">'+money(minPrice(p))+'</span></li>');});
  $('#look-total').textContent=money(total);
  function focusPin(i){$$('.pin',media).forEach(function(b){b.classList.toggle('on',+b.dataset.pin===i);});$$('.look__item',list).forEach(function(li){li.classList.toggle('on',+li.dataset.li===i);});}
  media.addEventListener('click',function(e){var b=e.target.closest('[data-pin]');if(b){focusPin(+b.dataset.pin);var li=$('[data-li="'+b.dataset.pin+'"]',list);if(li&&innerWidth<1025)li.scrollIntoView({behavior:'smooth',block:'center'});}});
  $$('.pin',media).forEach(function(b){b.addEventListener('mouseenter',function(){focusPin(+b.dataset.pin);});});
  $$('.look__item',list).forEach(function(li){li.addEventListener('mouseenter',function(){focusPin(+li.dataset.li);});});
  $('#look-add').addEventListener('click',function(){var n=0;LOOK.forEach(function(L){var p=byH[L[0]];if(!p)return;var s=sizesFor(p,L.c).filter(function(v){return v[5];});var pref=s.filter(function(v){return /^(M|Medium|32|32x32|32 x 32|10)$/i.test(v[2]);})[0]||s[Math.floor(s.length/2)];if(pref){addToCart(pref[0],1,{silent:true});n++;}});
    toast(n+' pieces added. Check your sizes in the bag.',null,['View bag',openCart]);setTimeout(openCart,500);});

  // ---- worn in brooklyn (on-model, shoppable) ----
  var WORN=['carhartt-mens-montana-loose-fit-insulated-jacket-107082','levis-womens-classic-bootcut-jeans-awe-dark-wash','the-north-face-mens-evolution-half-dome-hoodie','the-north-face-womens-arctic-bomber-jacket'];
  $('#worn').innerHTML=WORN.map(function(hd){var p=byH[hd];if(!p)return '';return '<div class="wn rv"><div class="wn__media"><a class="wn__img cursor-view" data-cursor="View" href="'+pUrl(p)+'"><img src="'+img(p.imgs[0],800)+'" alt="'+esc(p.b+' '+p.t)+' on model" loading="lazy"></a><button class="wn__bag" data-quick="'+p.h+'" aria-label="Quick add '+esc(p.t)+'"><svg class="i"><use href="#i-bag"/></svg></button></div><p><a href="'+pUrl(p)+'"><span>'+esc(p.b)+'</span><br>'+esc(p.t)+'</a><b>'+money(minPrice(p))+'</b></p></div>';}).join('');

  // ---- brand gallery ----
  var BL=[['Carhartt','carhartt-mens-washed-duck-bartlett-active-jacket'],['True Religion','true-religion-mens-buddha-logo-zip-hoodie'],['The North Face','the-north-face-womens-arctic-bomber-jacket'],['Levi’s','levis-mens-501-original-fit-jeans-lookin-good-medium-wash'],['Merrell','merrell-mens-moab-3-mid-waterproof-hiking-boots-leather-trekking-shoes'],['Hunter','hunter-womens-original-tall-gloss-rain-boots-w-t1000rgl'],['Sprayground','sprayground-sharkreations-2-backpack-b8699'],['Skechers','skechers-mens-arch-fit-glide-step-pro-hands-free-slip-in'],['Lacoste','lacoste-mens-l-12-12-classic-fit-short-sleeve-pique-polo-shirt'],['Steve Madden','steve-madden-womens-rocky-knee-high-boot']];
  $('#brand-track').innerHTML=BL.map(function(b,i){var p=byH[b[1]];var n=count(function(x){return x.b===b[0];});return '<a class="bcard" href="'+cUrl('c=all&brand='+encodeURIComponent(b[0]))+'"><div class="bcard__img"><span class="bcard__n">'+String(i+1).padStart(2,'0')+'</span>'+(p?'<img src="'+img(colorImg(p,firstColor(p)),600)+'" alt="" loading="lazy">':'')+'</div><b>'+esc(b[0])+'</b><span>'+n+' styles <svg class="i"><use href="#i-arrow-r"/></svg></span></a>';}).join('')+'<a class="bcard--all" href="'+cUrl('c=all')+'">All 30+<br><em>brands</em> →</a>';

  // ---- footwear rail ----
  var kicks=P.filter(function(p){return p.c==='sneakers'||p.c==='boots';});kicks=kicks.filter(function(p,i){return i%2===0;}).concat(kicks.filter(function(p,i){return i%2===1;})).slice(0,12);
  $('#rail-kicks').innerHTML=kicks.map(function(p){return cardHtml(p);}).join('');

  // ---- Gold Standard ----
  var gsp=byH['gold-standard-premium-sneaker-protector-spray'];if(gsp)$('#gs-hero').src=img(gsp.imgs[0],1000);
  $('#care-cards').innerHTML=['gold-standard-premium-vault-sneaker-cleaner-kit','gold-standard-premium-shoe-cleaning-wipes-30-pack','gold-standard-natural-shoe-deodorizer-spray-6-oz-fresh-peppermint'].map(function(x){return byH[x]?cardHtml(byH[x]):'';}).join('');

  // ---- prices ----
  var PR=[[50,'Under','Tees, hats, belts & more'],[100,'Under','Hoodies, jeans & sneakers'],[150,'Under','Jackets & boots'],[0,'Gifts','Sneaker care sets']];
  $('#prices').innerHTML=PR.map(function(x){var list=x[0]?P.filter(function(p){return minPrice(p)<x[0]&&minPrice(p)>=x[0]-60&&p.c!=='care';}):P.filter(function(p){return p.c==='care';});var pics=list.filter(function(p,i){return i%3===0;}).slice(0,3);
    return '<a class="pcard rv'+(x[0]?'':' pcard--gs')+'" href="'+(x[0]?cUrl('c=all&max='+x[0]):cUrl('c=care'))+'"><div><small>'+x[1]+'</small><b>'+(x[0]?'<sup>$</sup>'+x[0]:'<em>$25</em>')+'</b></div><div class="stack">'+pics.map(function(p){return '<img src="'+img(p.imgs[0],300)+'" alt="" loading="lazy">';}).join('')+'</div><span>'+x[2]+' <svg class="i" style="width:18px;height:18px"><use href="#i-arrow-r"/></svg></span></a>';}).join('');

  // ---- ugc (placeholder photos) ----
  var U=['1517841905240-472988babdf9','1552374196-1ab2a1c593e8','1516257984-b1b4d707412e','1515886657613-9f3515b0c78f','1622519407650-3df9883f76a5','1529139574466-a303027c1d8b','1485968579580-b6d095142e6e','1523398002811-999ca8dec234','1520975954732-35dd22299614','1506634572416-48cdfe530110'];
  var tag=['@kay.bk','@marcusfits','@dre.nyc','@its.jaz','@tonyonfulton','@bklyn.bella','@cityflo','@kicks.on.rockaway','@l.mitchell','@joe.wears'];
  var ug=U.map(function(u,i){return '<a href="https://www.instagram.com/imaxfashions/" target="_blank" rel="noopener"><img src="'+UN(u,560)+'" alt="Customer photo" loading="lazy"><span>'+tag[i]+'</span></a>';}).join('');
  $('#ugc').innerHTML=ug+ug;

  // ---- newsletter ----
  $('#news-form').addEventListener('submit',function(e){e.preventDefault();var v=$('#news-email').value.trim();var m=$('#news-msg');if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){m.textContent='Please enter a valid email address.';m.classList.add('err');return;}m.classList.remove('err');m.textContent='You\'re in. Your 10% code is on its way to '+v+'.';$('#news-email').value='';});
}
function segs(name,fn,rail){var wrap=$('[data-seg="'+name+'"],[data-tabs="'+name+'"]');if(!wrap)return;wrap.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;$$('button',wrap).forEach(function(x){x.setAttribute('aria-selected',x===b?'true':'false');});fn(b.dataset.val);});}

/* ---------- COLLECTION ---------- */
function initCollection(){
  var q=qs();var c=q.c||'all';var g=q.g||'';
  var base=P.filter(function(p){
    if(c==='men'&&!(p.g==='m'))return false;
    if(c==='women'&&!(p.g==='w'))return false;
    if(c==='sneakers'&&p.c!=='sneakers')return false;
    if(c==='boots'&&p.c!=='boots')return false;
    if(c==='accessories'&&['bags','hats','acc'].indexOf(sub(p))<0)return false;
    if(c==='care'&&p.c!=='care')return false;
    if(c==='new'&&!p.new)return false;
    if(g&&p.g!==g)return false;
    if(q.q&&!score(p,q.q))return false;
    return true;});
  var META={all:['Shop all','Every style we carry, from workwear to sneakers.'],men:['Men','Jackets, hoodies, denim and sneakers from Carhartt, True Religion, Levi\'s and more.'],women:['Women','Denim, jackets, sneakers and boots from True Religion, The North Face, Levi\'s and more.'],sneakers:['Sneakers','Merrell, Skechers, Reebok, K-Swiss, Steve Madden and more, in real sizes.'],boots:['Boots','Hunter rain boots, Steve Madden knee-highs, Merrell hikers and everyday Chelsea boots.'],accessories:['Accessories','Sprayground backpacks, Carhartt beanies, Paper Planes hats and more.'],care:['Sneaker care','Gold Standard and Jason Markk: clean, protect and deodorize every pair.'],new:['New in','Just landed in store and online. Grab your size before it goes.']};
  var meta=META[c]||META.all;var title=meta[0];
  if(g&&c==='sneakers')title=(g==='m'?'Men\'s':'Women\'s')+' sneakers';
  if(q.brand){title=q.brand;meta=[q.brand,'Authentic '+q.brand+', shipped from our Brooklyn store.'];}
  if(q.q)title='“'+q.q+'”';
  document.title='V4 · '+(q.q?'Search: '+q.q:title)+' | I-Max Fashions Brooklyn';
  $('#crumb-cur').textContent=title.replace(/[“”]/g,'');
  $('#coll-intro').textContent=q.q?'Search results across all departments.':meta[1];
  $('#seo-h').innerHTML='Shop '+esc(title.replace(/[“”]/g,''))+' <em class="serif">at I-Max</em>';
  $('#seo-p').textContent='I-Max Fashions is a family-run store on Rockaway Parkway in Brooklyn carrying authentic '+uniq(base.map(function(p){return p.b;})).slice(0,6).join(', ')+' and more. Every order ships in 1–2 business days, with free U.S. shipping over $50 and free 30-day returns.';

  var st={sub:q.s?[q.s]:[],brand:q.brand?[q.brand]:[],size:[],color:[],price:q.max?['u'+q.max]:[],sort:q.sort||'feat',shown:12,cols:3};
  var PRICES=[['u50','Under $50',0,50],['u100','$50 – $100',50,100],['u150','$100 – $150',100,150],['o150','$150+',150,1e9]];
  if(q.max){var mx=+q.max;st.price=PRICES.filter(function(r){return r[3]<=mx;}).map(function(r){return r[0];});}
  function sizeNorm(s){return sizeLabel(s);}
  function match(p,skip){
    if(skip!=='sub'&&st.sub.length&&st.sub.indexOf(sub(p))<0)return false;
    if(skip!=='brand'&&st.brand.length&&st.brand.indexOf(p.b)<0)return false;
    if(skip!=='price'&&st.price.length){var pr=minPrice(p);if(!PRICES.some(function(r){return st.price.indexOf(r[0])>-1&&pr>=r[2]&&pr<r[3];}))return false;}
    if(skip!=='color'&&st.color.length&&!p.v.some(function(v){return v[5]&&st.color.indexOf(fam(v[1]))>-1;}))return false;
    if(skip!=='size'&&st.size.length&&!p.v.some(function(v){return v[5]&&st.size.indexOf(sizeNorm(v[2]))>-1;}))return false;
    return true;}
  function results(){var r=base.filter(function(p){return match(p);});
    if(st.sort==='low')r.sort(function(a,b){return minPrice(a)-minPrice(b);});else if(st.sort==='high')r.sort(function(a,b){return minPrice(b)-minPrice(a);});else if(st.sort==='new')r.sort(function(a,b){return b.new-a.new;});
    return r;}
  function counts(key,fn){var m={};base.filter(function(p){return match(p,key);}).forEach(function(p){fn(p).forEach(function(k){m[k]=(m[k]||0)+1;});});return m;}

  function drawChips(){var m=counts('sub',function(p){return [sub(p)];});var keys=Object.keys(SUB).filter(function(k){return m[k];});
    $('#coll-chips').innerHTML='<button class="chip" data-chip="" aria-pressed="'+(!st.sub.length)+'">All <small>'+base.filter(function(p){return match(p,'sub');}).length+'</small></button>'+keys.map(function(k){return '<button class="chip" data-chip="'+k+'" aria-pressed="'+(st.sub.indexOf(k)>-1)+'">'+SUB[k]+' <small>'+m[k]+'</small></button>';}).join('');}
  function drawFilters(){
    var subs=counts('sub',function(p){return [sub(p)];}),brs=counts('brand',function(p){return [p.b];}),cls=counts('color',function(p){return uniq(p.v.filter(function(v){return v[5];}).map(function(v){return fam(v[1]);}));}),szs=counts('size',function(p){return uniq(p.v.filter(function(v){return v[5];}).map(function(v){return sizeNorm(v[2]);}));}),prs=counts('price',function(p){var pr=minPrice(p);return PRICES.filter(function(r){return pr>=r[2]&&pr<r[3];}).map(function(r){return r[0];});});
    var allSizes=uniq(base.reduce(function(a,p){return a.concat(p.v.map(function(v){return sizeNorm(v[2]);}));},[])).filter(function(s){return s!=='One size';}).sort(function(a,b){return sizeKey(a)-sizeKey(b);});
    var allBrands=uniq(base.map(function(p){return p.b;})).sort();
    var allColors=FAM.map(function(f){return f[0];}).concat(['Multi']).filter(function(f){return base.some(function(p){return p.v.some(function(v){return fam(v[1])===f;});});});
    function opt(group,val,label,n){var on=st[group].indexOf(val)>-1;return '<label class="fopt'+(!n&&!on?' dis':'')+'"><input type="checkbox" data-f="'+group+'" value="'+esc(val)+'"'+(on?' checked':'')+'>'+esc(label)+'<small>'+(n||0)+'</small></label>';}
    var html='';
    if(allSizes.length)var clip=allSizes.length>20&&!st.allSizes;html+='<details class="fgroup" open><summary>Size</summary><div class="fgroup__in"><div class="fsizes'+(clip?' clip':'')+'">'+allSizes.map(function(s){return '<button class="fsize" data-fs="'+esc(s)+'" aria-pressed="'+(st.size.indexOf(s)>-1)+'"'+(szs[s]||st.size.indexOf(s)>-1?'':' disabled')+'>'+esc(s)+'</button>';}).join('')+'</div>'+(allSizes.length>20?'<button class="fmore" type="button" data-allsizes>'+(clip?'Show all '+allSizes.length+' sizes':'Show fewer sizes')+'</button>':'')+'</div></details>';
    var subKeys=Object.keys(SUB).filter(function(k){return base.some(function(p){return sub(p)===k;});});
    if(subKeys.length>1)html+='<details class="fgroup" open><summary>Category</summary><div class="fgroup__in">'+subKeys.map(function(k){return opt('sub',k,SUB[k],subs[k]);}).join('')+'</div></details>';
    if(allBrands.length>1)html+='<details class="fgroup" open><summary>Brand</summary><div class="fgroup__in">'+allBrands.map(function(b){return opt('brand',b,b,brs[b]);}).join('')+'</div></details>';
    html+='<details class="fgroup" open><summary>Colour</summary><div class="fgroup__in"><div class="fcolors">'+allColors.map(function(f){return '<button class="fcolor" data-fc="'+f+'" aria-pressed="'+(st.color.indexOf(f)>-1)+'"'+(cls[f]||st.color.indexOf(f)>-1?'':' disabled style="opacity:.35"')+'><i style="background:'+famHex(f)+'"></i>'+f+'</button>';}).join('')+'</div></div></details>';
    html+='<details class="fgroup" open><summary>Price</summary><div class="fgroup__in">'+PRICES.map(function(r){return opt('price',r[0],r[1],prs[r[0]]);}).join('')+'</div></details>';
    $('#filters-body').innerHTML=html;}
  function drawApplied(){var a=[];['sub','brand','size','color','price'].forEach(function(k){st[k].forEach(function(v){var lab=k==='sub'?SUB[v]:k==='price'?PRICES.filter(function(r){return r[0]===v;})[0][1]:k==='size'?'Size '+v:v;a.push('<button data-rmf="'+k+'|'+esc(v)+'">'+esc(lab)+' <svg class="i" style="width:14px;height:14px"><use href="#i-x"/></svg></button>');});});
    $('#applied').innerHTML=a.length?a.join('')+'<button class="clear" data-clear>Clear all</button>':'';
    var n=a.length;var fc=$('#f-count');fc.hidden=!n;fc.textContent=n;}
  function drawGrid(animate){var r=results();var grid=$('#grid');var show=r.slice(0,(r.length>=6&&!q.q&&r.length>st.shown)?st.shown-1:st.shown);
    $('#res-count').innerHTML='<b>'+r.length+'</b> item'+(r.length===1?'':'s');
    $('#f-apply').textContent='Show '+r.length+' item'+(r.length===1?'':'s');
    var title=$('#coll-title');title.innerHTML=esc(title.dataset.t||title.textContent)+'<sup>'+r.length+'</sup>';
    if(!r.length){grid.innerHTML='<div class="empty"><h3>No exact matches</h3><p class="muted">Try removing a filter. Your size might be in another colour.</p><button class="btn btn--dark" data-clear style="margin-top:12px">Clear filters</button></div>';$('#more').style.display='none';return;}
    var html=show.map(function(p){return cardHtml(p);});
    if(show.length>=6&&!q.q){html.splice(5,0,'<a class="card card--promo" href="'+url('index.html')+'#store-info"><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700&q=65&auto=format&fit=crop" alt=""><div><p class="eyebrow eyebrow--light">Not sure on size?</p><h3>Free exchanges. Free returns.</h3></div><div><p class="muted-light small" style="margin:0 0 14px">30 days, label included. Or try it on in our Brooklyn store.</p><span class="btn btn--light btn--sm">How it works</span></div></a>');}
    grid.innerHTML=html.join('');
    $$('.card',grid).forEach(function(cd,i){cd.style.animationDelay=(animate?Math.min(i,12)*35:0)+'ms';cd.classList.remove('rv');});
    var more=$('#more');more.style.display='';more.classList.toggle('done',show.length>=r.length);
    $('#more-text').textContent='Showing '+show.length+' of '+r.length;$('#more-bar').style.width=(show.length/r.length*100)+'%';}
  function all(animate){drawChips();drawFilters();drawApplied();drawGrid(animate);}
  $('#coll-title').dataset.t=title;$('#coll-title').textContent=title;
  $('#sort').value=st.sort;
  all(true);

  document.addEventListener('change',function(e){var t=e.target;if(t.matches('[data-f]')){var k=t.dataset.f;var i=st[k].indexOf(t.value);if(t.checked&&i<0)st[k].push(t.value);if(!t.checked&&i>-1)st[k].splice(i,1);st.shown=12;all(true);}
    if(t.id==='sort'){st.sort=t.value;drawGrid(true);}});
  document.addEventListener('click',function(e){var t;
    if((t=e.target.closest('[data-chip]'))){st.sub=t.dataset.chip?[t.dataset.chip]:[];st.shown=12;all(true);}
    else if((t=e.target.closest('[data-fs]'))){toggle('size',t.dataset.fs);}
    else if((t=e.target.closest('[data-fc]'))){toggle('color',t.dataset.fc);}
    else if((t=e.target.closest('[data-rmf]'))){var a=t.dataset.rmf.split('|');st[a[0]]=st[a[0]].filter(function(v){return v!==a[1];});st.shown=12;all(true);}
    else if(e.target.closest('[data-clear]')||e.target.closest('#f-clear')){st.sub=[];st.brand=q.brand&&!e.target.closest('#f-clear')&&false?[q.brand]:[];st.size=[];st.color=[];st.price=[];st.shown=12;all(true);}
    else if(e.target.closest('[data-allsizes]')){st.allSizes=!st.allSizes;drawFilters();}
    else if(e.target.closest('#more-btn')){st.shown+=12;drawGrid(false);}
    else if(e.target.closest('#open-filters')){$('#filters').classList.add('open');scrim.classList.add('on');lock(true);}
    else if(e.target.closest('[data-close-filters]')||(e.target===scrim&&$('#filters').classList.contains('open'))){$('#filters').classList.remove('open');if(!openEl){scrim.classList.remove('on');lock(false);}}
    else if((t=e.target.closest('.density button'))){$$('.density button').forEach(function(b){b.setAttribute('aria-pressed',b===t?'true':'false');});$('#grid').dataset.cols=t.dataset.cols;}
  });
  function toggle(k,v){var i=st[k].indexOf(v);if(i>-1)st[k].splice(i,1);else st[k].push(v);st.shown=12;all(true);}
  if(window.innerWidth<=760){$('#grid').dataset.cols='2';$$('.density button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.cols==='2'?'true':'false');});$('.density button[data-cols="2"]').dataset.cols='2';$('.density button[data-cols="3"]').textContent='▮';$('.density button[data-cols="3"]').dataset.cols='1';$('.density button[data-cols="1"]').setAttribute('aria-label','1 per row');}
  renderRecent();railNav($('#rail-recent'));
}

/* ---------- PRODUCT ---------- */
function initProduct(){
  var q=qs();var p=byH[q.p]||byH['carhartt-mens-montana-loose-fit-insulated-jacket-107082']||P[0];
  pushRecent(p.h);
  var c=firstColor(p);if(q.color&&colors(p).indexOf(q.color)>-1)c=q.color;
  var sel=null,addon=false;var isShoe=p.c==='sneakers'||p.c==='boots';
  var protector=byH['gold-standard-premium-sneaker-protector-spray'];
  var deptName=p.g==='m'?'Men':p.g==='w'?'Women':'Accessories';var deptC=p.g==='m'?'men':p.g==='w'?'women':'accessories';
  document.title='V4 · '+p.b+' '+p.t+' | I-Max Fashions Brooklyn';
  $('#pdp-crumbs').innerHTML='<a href="'+url('index.html')+'">Home</a><span>/</span><a href="'+cUrl('c='+(p.c==='sneakers'?'sneakers':p.c==='boots'?'boots':p.c==='care'?'care':deptC))+'">'+(p.c==='sneakers'?'Sneakers':p.c==='boots'?'Boots':p.c==='care'?'Sneaker care':deptName)+'</a><span>/</span><a href="'+cUrl('c=all&brand='+encodeURIComponent(p.b))+'">'+esc(p.b)+'</a><span>/</span><span>'+esc(p.t)+'</span>';

  function imgsFor(){var first=colorImg(p,c);var rest=p.imgs.filter(function(x){return x!==first;});
    // keep images belonging to the chosen colour first
    var mine=p.v.filter(function(v){return v[1]===c;}).map(function(v){return p.imgs[v[6]];});
    rest.sort(function(a,b){return (mine.indexOf(b)>-1)-(mine.indexOf(a)>-1);});
    var out=[first].concat(rest).slice(0,6);if(out.length>2&&out.length%2===0)out.pop();return out;}
  function drawGallery(){var ims=imgsFor();var cmp=cmpPrice(p);
    $('#gallery').innerHTML='<div class="gallery-wrap"><div class="gallery" id="gal">'+ims.map(function(x,i){return '<div class="gallery__item" data-zoom="'+img(x,1600)+'">'+(i===0?'<div class="card__badges">'+(cmp?'<span class="bdg bdg--sale">Sale</span>':p.new?'<span class="bdg bdg--new">New</span>':'')+'<span class="bdg">100% authentic</span></div>':'')+'<img src="'+img(x,i===0?1100:760)+'" srcset="'+[540,760,1100,1400].map(function(w){return img(x,w)+' '+w+'w';}).join(', ')+'" sizes="(max-width:760px) 100vw, 40vw" alt="'+esc(p.b+' '+p.t+(c?' in '+c:''))+'"'+(i>1?' loading="lazy"':'')+'></div>';}).join('')+'</div><span class="gallery__count" id="gal-count">1 / '+ims.length+'</span></div>';
    var gal=$('#gal');gal.addEventListener('scroll',function(){var i=Math.round(gal.scrollLeft/gal.clientWidth);$('#gal-count').textContent=(i+1)+' / '+ims.length;},{passive:true});}
  function stockMsg(){var s=sizesFor(p,c);var a=s.filter(function(v){return v[5];}).length;if(!a)return ['err','Sold out in this colour. Try another colour above.'];if(s.length>2&&a<=2)return ['warn','Only '+a+' size'+(a>1?'s':'')+' left in '+c+'.'];return ['','<span style="color:var(--ok)">●</span> In stock. Ships from Brooklyn in 1–2 business days.'];}
  function priceNow(){return sel?byV[sel].v[3]:minPrice(p);}
  function drawInfo(){var cs=colors(p).filter(Boolean);var sizes=sizesFor(p,c);var cmp=cmpPrice(p);var pr=priceNow();var sm=stockMsg();
    if(oneSize(p)){var only=sizes.filter(function(v){return v[5];})[0];sel=only?only[0]:null;}
    var html='<a class="pdp__brand" href="'+cUrl('c=all&brand='+encodeURIComponent(p.b))+'">'+esc(p.b)+' <svg class="i" style="width:14px;height:14px"><use href="#i-arrow-r"/></svg></a>'+
    '<h1 class="pdp__title">'+esc(p.t)+'</h1>'+
    '<div class="pdp__price"><b id="pdp-price">'+money(pr)+'</b>'+(cmp?'<s>'+money(cmp)+'</s><span class="off">Save '+Math.round((1-pr/cmp)*100)+'%</span>':'')+'</div>'+
    '<p class="pdp__bnpl">or 4 interest-free payments of <b>'+money(pr/4)+'</b> with <span class="shoppay">shop</span></p>';
    if(cs.length>1)html+='<div class="opt"><div class="opt__head"><span><b>Colour:</b> <span>'+esc(c)+'</span></span><span>'+cs.length+' colours</span></div><div class="colors">'+cs.map(function(x){return '<button class="colorbtn'+(p.v.some(function(v){return v[1]===x&&v[5];})?'':' so')+'" data-pc="'+esc(x)+'" aria-pressed="'+(x===c)+'" aria-label="'+esc(x)+'" title="'+esc(x)+'"><img src="'+img(colorImg(p,x),140)+'" alt=""></button>';}).join('')+'</div></div>';
    else if(c)html+='<div class="opt"><div class="opt__head"><span><b>Colour:</b> <span>'+esc(c)+'</span></span></div></div>';
    if(!oneSize(p))html+='<div class="opt"><div class="opt__head"><span><b>Size:</b> <span id="sel-size">'+(sel?esc(sizeLabel(byV[sel].v[2])):'Select a size')+'</span></span><button type="button" id="open-guide"><svg class="i"><use href="#i-ruler"/></svg>Size guide</button></div><div class="sizes" id="sizes">'+sizes.map(function(s){var lo=s[5]&&sizes.filter(function(x){return x[5];}).length<=2&&sizes.length>2;return '<button class="sizebtn'+(s[5]?'':' so')+'" data-ps="'+s[0]+'" aria-pressed="'+(sel===s[0])+'" aria-label="Size '+esc(sizeLabel(s[2]))+(s[5]?'':', sold out')+'">'+esc(sizeLabel(s[2]))+(lo?'<span class="lo">Last</span>':'')+'</button>';}).join('')+'</div><p class="opt__msg '+sm[0]+'" id="opt-msg">'+sm[1]+'</p></div>';
    else html+='<p class="opt__msg '+sm[0]+'" id="opt-msg" style="margin-top:18px">'+sm[1]+'</p>';
    html+='<div class="buy"><button class="btn btn--dark btn--lg" id="atc">'+(sel||oneSize(p)?'Add to bag · '+money(pr):'Select a size')+'</button><button class="wishbig" data-wish="'+p.h+'" aria-pressed="'+(wish.indexOf(p.h)>-1)+'" aria-label="Save to wishlist"><svg class="i"><use href="#i-heart"/></svg></button>'+
      '<a class="btn btn--shop" id="buynow" href="#">Buy with <b style="font-style:italic;margin-left:4px">shop</b>Pay</a></div>';
    if(isShoe&&protector&&p.b!=='Gold Standard'){var pv=protector.v.filter(function(v){return v[5];})[0];if(pv)html+='<label class="addon"><input type="checkbox" id="addon"'+(addon?' checked':'')+'><img src="'+img(protector.imgs[0],140)+'" alt=""><p><b>Add Gold Standard Protector Spray</b>Keeps water and stains off your new pair.</p><strong>+'+money(pv[3])+'</strong></label>';}
    var t=cartTotal();
    html+='<div class="promise"><div><svg class="i"><use href="#i-truck"/></svg><div><b>'+(t+pr>=FREE?'This order ships free':'Free shipping over $50')+'</b><span>'+(t>=FREE?'Your bag already qualifies.':t+pr>=FREE?'Adding this unlocks free U.S. shipping.':'Add '+money(FREE-t-pr)+' more after this for free shipping.')+'</span><div class="ship" style="padding-bottom:0"><div class="ship__bar"><span style="width:'+Math.min(100,(t+pr)/FREE*100)+'%"></span></div></div></div></div>'+
      '<div><svg class="i"><use href="#i-return"/></svg><div><b>Free 30-day returns &amp; exchanges</b><span>Wrong size? We email you a free label.</span></div></div>'+
      '<div><svg class="i"><use href="#i-store"/></svg><div><b>Pick up today in Brooklyn</b><span>1466 Rockaway Pkwy · usually ready in 2 hours</span></div></div>'+
      '<div><svg class="i"><use href="#i-shield"/></svg><div><b>100% authentic '+esc(p.b)+'</b><span>Sourced from the brand or its authorized distributors.</span></div></div></div>';
    var d=p.d||'';var bullets=d.split(/(?<=[.!])\s+(?=[A-Z])/).filter(function(s){return s.length>12&&/[.!?)]$/.test(s.trim());}).slice(0,5);
    html+='<div class="acc"><details open><summary>Details</summary><div class="acc__in">'+(bullets.length>1?'<ul>'+bullets.map(function(b){return '<li>'+esc(b)+'</li>';}).join('')+'</ul>':'<p style="margin:0">'+esc(d?(/[.!?)]$/.test(d.trim())?d:d.trim()+'…'):'Authentic '+p.b+' '+p.t+'.')+'</p>')+'</div></details>'+
      '<details><summary>Shipping &amp; returns</summary><div class="acc__in">Free standard U.S. shipping on orders over $50, shipped in 1–2 business days with tracking. Returns and exchanges are free within 30 days of delivery. Items must be unworn with tags.</div></details>'+
      '<details><summary>Authenticity guarantee</summary><div class="acc__in">I-Max Fashions has sold '+esc(p.b)+' from our Brooklyn store for years. Every item is sourced directly from the brand or its authorized distributors. If anything isn\'t right, we\'ll make it right.</div></details>'+
      (isShoe?'<details><summary>Care</summary><div class="acc__in">Treat new pairs with <a href="'+(protector?pUrl(protector):'#')+'" style="text-decoration:underline">Gold Standard Protector Spray</a> before first wear, and clean with a soft brush and Gold Standard cleaner.</div></details>':'')+'</div>';
    $('#pdp-info').innerHTML=html;
    var atc=$('#atc');atc.onclick=function(){if(!sel){var m=$('#opt-msg');m.textContent='Please choose your size.';m.className='opt__msg err';var sz=$('#sizes');if(sz){sz.animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:300});}return;}
      atc.innerHTML='<span class="spin"></span>';setTimeout(function(){addToCart(sel,1,{silent:true});if(addon&&protector){var pv=protector.v.filter(function(v){return v[5];})[0];if(pv)addToCart(pv[0],1,{silent:true});}atc.innerHTML='✓ Added';openCart();setTimeout(drawInfo,900);drawSticky();},380);};
    $('#buynow').onclick=function(e){if(!sel){e.preventDefault();atc.click();return;}var lines=[{v:sel,q:1}];if(addon&&protector){var pv=protector.v.filter(function(v){return v[5];})[0];if(pv)lines.push({v:pv[0],q:1});}this.href=checkoutUrl(lines);};
    var ad=$('#addon');if(ad)ad.onchange=function(){addon=ad.checked;};
    var g=$('#open-guide');if(g)g.onclick=sizeGuide;
  }
  $('#pdp-info').addEventListener('click',function(e){var t;
    if((t=e.target.closest('[data-pc]'))){c=t.dataset.pc;var keep=sel&&byV[sel].v[2];sel=null;if(keep){var m=sizesFor(p,c).filter(function(v){return v[2]===keep&&v[5];})[0];if(m)sel=m[0];}drawGallery();drawInfo();drawSticky();anim.gallery();}
    else if((t=e.target.closest('[data-ps]'))){var vid=+t.dataset.ps;var v=byV[vid].v;if(!v[5]){var m2=$('#opt-msg');m2.className='opt__msg';m2.innerHTML='Size '+esc(sizeLabel(v[2]))+' is sold out. <a href="#" id="notify" style="text-decoration:underline;font-weight:600">Email me when it\'s back</a>';$('#notify').onclick=function(ev){ev.preventDefault();m2.innerHTML='<span style="display:flex;gap:6px"><input type="email" placeholder="Your email" style="flex:1;height:40px;border:1px solid var(--line);border-radius:999px;padding:0 14px"><button class="btn btn--dark btn--sm" type="button" onclick="this.parentNode.innerHTML=\'✓ We\\\'ll email you the moment it\\\'s back.\'">Notify me</button></span>';};return;}
      sel=vid;drawInfo();drawSticky();}
  });
  $('#gallery').addEventListener('click',function(e){var t=e.target.closest('[data-zoom]');if(t)openZoom(t.dataset.zoom);});
  drawGallery();drawInfo();

  // sticky ATC
  var sticky=$('#sticky-atc');
  function drawSticky(){var sizes=sizesFor(p,c);sticky.innerHTML='<div class="wrap sticky-atc__in"><div class="sticky-atc__img"><img src="'+img(colorImg(p,c),120)+'" alt=""></div><div class="sticky-atc__t"><b>'+esc(p.b+' '+p.t)+'</b><span>'+money(priceNow())+(c?' · '+esc(c):'')+'</span></div><div class="sticky-atc__r">'+(oneSize(p)?'':'<label><span class="sr">Size</span><select id="s-size"><option value="">Size</option>'+sizes.map(function(s){return '<option value="'+s[0]+'"'+(s[5]?'':' disabled')+(sel===s[0]?' selected':'')+'>'+esc(sizeLabel(s[2]))+(s[5]?'':' – sold out')+'</option>';}).join('')+'</select></label>')+'<button class="btn btn--dark" id="s-add">Add to bag · '+money(priceNow())+'</button></div></div>';
    var ss=$('#s-size');if(ss)ss.onchange=function(){sel=+ss.value||null;drawInfo();drawSticky();};
    $('#s-add').onclick=function(){if(!sel){if(ss){ss.focus();ss.animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:300});}return;}addToCart(sel,1);};
    if(body.classList.contains('notes-on'))notes.attach(sticky);}
  drawSticky();
  var io=new IntersectionObserver(function(es){es.forEach(function(en){var on=!en.isIntersecting&&en.boundingClientRect.top<0;sticky.classList.toggle('on',on);sticky.setAttribute('aria-hidden',on?'false':'true');});});
  setTimeout(function(){var a=$('#atc');if(a)io.observe(a.closest('.buy'));},50);
  new MutationObserver(function(){var a=$('#atc');if(a){io.disconnect();io.observe(a.closest('.buy'));}}).observe($('#pdp-info'),{childList:true});

  // FBT
  function related(){var pool=P.filter(function(x){return x.h!==p.h&&avail(x);});var out=[];
    function add(f,n){pool.filter(f).filter(function(x){return out.indexOf(x)<0;}).slice(0,n).forEach(function(x){out.push(x);});}
    if(isShoe){add(function(x){return x.b==='Gold Standard';},2);add(function(x){return x.c==='hats';},1);add(function(x){return (x.g===p.g)&&['outerwear','sweats'].indexOf(sub(x))>-1;},1);}
    else if(p.c==='care'){add(function(x){return x.c==='care';},2);add(function(x){return x.c==='sneakers';},1);}
    else{var s=sub(p);var want={outerwear:['sweats','denim','hats'],sweats:['denim','outerwear','sneakers'],tops:['denim','sneakers','hats'],denim:['tops','sweats','sneakers'],bags:['hats','sneakers','care'],hats:['outerwear','sweats','bags'],acc:['denim','tops','sneakers']}[s]||['tops','denim','sneakers'];
      want.forEach(function(w){add(function(x){return sub(x)===w&&(x.g===p.g||x.g==='u'||p.g==='u');},1);});}
    add(function(x){return x.b===p.b;},4-out.length);return out.slice(0,3);}
  var rel=related();var items=[p].concat(rel);var on=items.map(function(){return true;});
  function vFor(x){var cc=x===p?c:firstColor(x);if(x===p&&sel)return sel;var s=sizesFor(x,cc).filter(function(v){return v[5];});var pref=s.filter(function(v){return /^(M|Medium|32|10|One Size)$/i.test(v[2]);})[0]||s[Math.floor(s.length/2)];return pref?pref[0]:null;}
  function drawFbt(){var tot=0,cnt=0;items.forEach(function(x,i){if(on[i]){tot+=minPrice(x);cnt++;}});
    $('#fbt').innerHTML=items.map(function(x,i){return '<div class="fbt__item'+(on[i]?'':' off')+'"><label aria-label="Include '+esc(x.t)+'"><input type="checkbox" data-fbt="'+i+'"'+(on[i]?' checked':'')+'></label>'+cardHtml(x,{noQuick:true}).replace(' rv','')+'</div>';}).join('')+
    '<div class="fbt__sum"><span class="eyebrow" style="margin:0">'+cnt+' item'+(cnt===1?'':'s')+' selected</span><b>'+money(tot)+'</b><p class="small muted" style="margin:0">'+(tot>=FREE?'Ships free.':'Add '+money(FREE-tot)+' more for free shipping.')+' Sizes can be changed in your bag.</p><button class="btn btn--dark btn--lg" id="fbt-add"'+(cnt?'':' disabled')+'>Add selected to bag</button></div>';}
  drawFbt();
  $('#fbt').addEventListener('change',function(e){var t=e.target.closest('[data-fbt]');if(t){on[+t.dataset.fbt]=t.checked;drawFbt();}});
  $('#fbt').addEventListener('click',function(e){if(e.target.closest('#fbt-add')){if(on[0]&&!sel&&!oneSize(p)){$('#atc').scrollIntoView({behavior:'smooth',block:'center'});var m=$('#opt-msg');m.textContent='Pick your size first, then add the set.';m.className='opt__msg err';return;}
    var n=0;items.forEach(function(x,i){if(!on[i])return;var v=vFor(x);if(v){addToCart(v,1,{silent:true});n++;}});toast(n+' items added to your bag',null,['View bag',openCart]);setTimeout(openCart,400);}});

  // similar
  var sim=P.filter(function(x){return x.h!==p.h&&(sub(x)===sub(p)||x.b===p.b)&&(x.g===p.g||p.g==='u'||x.g==='u');});
  $('#rail-similar').innerHTML=sim.slice(0,10).map(function(x){return cardHtml(x);}).join('');railNav($('#rail-similar'));
  renderRecent(p.h);

  // Product schema
  var ld={'@context':'https://schema.org','@type':'Product',name:p.b+' '+p.t,brand:{'@type':'Brand',name:p.b},image:p.imgs.slice(0,3).map(function(x){return img(x,1200);}),description:p.d,sku:String(p.v[0][0]),offers:{'@type':'AggregateOffer',priceCurrency:'USD',lowPrice:minPrice(p),highPrice:Math.max.apply(null,p.v.map(function(v){return v[3];})),availability:avail(p)?'https://schema.org/InStock':'https://schema.org/OutOfStock',url:STORE+'/products/'+p.h}};
  var s=document.createElement('script');s.type='application/ld+json';s.textContent=JSON.stringify(ld);document.head.appendChild(s);
}
function sizeGuide(){$('#modal-body').innerHTML='<div class="sizeguide"><p class="eyebrow">Fit help</p><h3>Size guide</h3><p class="muted">Between sizes? Size up for a relaxed fit. Exchanges are free.</p>'+
  '<table><thead><tr><th>Size</th><th>Chest (in)</th><th>Waist (in)</th><th>US shoe (M / W)</th></tr></thead><tbody><tr><td>S</td><td>34–36</td><td>28–30</td><td>7–8 / 8.5–9.5</td></tr><tr><td>M</td><td>38–40</td><td>31–33</td><td>8.5–9.5 / 10–11</td></tr><tr><td>L</td><td>42–44</td><td>34–36</td><td>10–11 / 11.5–12</td></tr><tr><td>XL</td><td>46–48</td><td>38–40</td><td>11.5–12 / —</td></tr><tr><td>XXL</td><td>50–52</td><td>42–44</td><td>13 / —</td></tr></tbody></table>'+
  '<p class="small muted" style="margin-top:16px">Need help? Call or text the store at <a href="tel:+17182720196" style="text-decoration:underline">(718) 272-0196</a>.</p></div>';open($('#modal'));}

/* ---------- design notes (pitch mode) ---------- */
var notes={
  attach:function(scope){$$('[data-note]',scope&&scope.matches&&scope.matches('[data-note]')?scope.parentNode:scope||document).forEach(function(el){if(el.querySelector(':scope > .note-pin'))return;
    var pin=h('<div class="note-pin"><button class="note-pin__btn"><i>'+el.dataset.note+'</i>'+esc(el.dataset.noteTitle)+'</button><div class="note-pin__card"><b>Why it\'s here</b>'+esc(el.dataset.noteText)+'</div></div>');
    pin.firstChild.addEventListener('click',function(e){e.stopPropagation();pin.classList.toggle('open');});el.insertBefore(pin,el.firstChild);});},
  set:function(on){body.classList.toggle('notes-on',on);var b=$('#notes-toggle');b.setAttribute('aria-pressed',on);b.innerHTML=on?'<i>✓</i> Hide notes':'<i>?</i> Why this layout?';if(on){notes.attach();$$('.note-pin').forEach(function(n,i){if(i===0)n.classList.add('open');});}save(KEY.notes,on);}
};
$('#notes-toggle').addEventListener('click',function(){notes.set(!body.classList.contains('notes-on'));});

/* ---------- animation layer (GSAP + Lenis, optional) ---------- */
function initCursor(){var c=$('#cursor');if(!c||isTouch)return;var x=0,y=0,tx=0,ty=0,raf=0;
  function loop(){x+=(tx-x)*.2;y+=(ty-y)*.2;c.style.transform='translate('+x+'px,'+y+'px)';raf=Math.abs(tx-x)+Math.abs(ty-y)>.3?requestAnimationFrame(loop):0;}
  document.addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;var t=e.target.closest('.cursor-view');var on=!!t&&!e.target.closest('button,.pin,.wn__bag');if(on){c.firstChild.textContent=t.dataset.cursor||'View';}if(on!==c.classList.contains('on')){c.classList.toggle('on',on);}if(!raf)raf=requestAnimationFrame(loop);},{passive:true});
  document.addEventListener('mouseleave',function(){c.classList.remove('on');if(!raf)raf=requestAnimationFrame(loop);});}
function initCount(){var els=$$('[data-count]');if(!els.length||!('IntersectionObserver' in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;io.unobserve(en.target);var el=en.target,to=+el.dataset.count,t0=performance.now(),d=1600;
  (function step(t){var k=Math.min(1,(t-t0)/d);k=1-Math.pow(1-k,4);el.textContent=Math.round(to*k).toLocaleString('en-US');if(k<1)requestAnimationFrame(step);})(t0);});},{threshold:.4});els.forEach(function(e){if(!reduce)io.observe(e);});}
function initAnim(){
  initCursor();initCount();
  var G=window.gsap,ST=window.ScrollTrigger;
  if(!G||!ST||reduce){document.documentElement.classList.remove('js-anim');return;}
  G.registerPlugin(ST);
  if(window.Lenis&&!isTouch){lenis=new window.Lenis({lerp:.1,wheelMultiplier:1});lenis.on('scroll',ST.update);G.ticker.add(function(t){lenis.raf(t*1000);});G.ticker.lagSmoothing(0);
    document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href').length>1){var t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();lenis.scrollTo(t,{offset:-80});}}});}
  document.documentElement.classList.add('js-anim');
  function reveal(scope){var els=$$('.rv',scope).filter(function(el){return !el.dataset.rv;});els.forEach(function(el){el.dataset.rv=1;});
    ST.batch(els,{start:'top 94%',once:true,onEnter:function(b){G.to(b,{opacity:1,y:0,duration:1,ease:'expo.out',stagger:.07,overwrite:true});}});
    els.forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)G.to(el,{opacity:1,y:0,duration:.9,ease:'expo.out',delay:.05});});}
  anim.reveal=reveal;
  // image tiles: clip-path wipe up + inner zoom-out
  anim.tiles=function(scope){var t=$$('.catx__tile',scope);if(!t.length)return;G.fromTo(t,{clipPath:'inset(18% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.3,ease:'expo.out',stagger:.08,scrollTrigger:{trigger:scope,start:'top 85%',once:true}});
    G.fromTo($$('img',scope),{scale:1.25},{scale:1,duration:1.6,ease:'expo.out',stagger:.08,scrollTrigger:{trigger:scope,start:'top 85%',once:true},clearProps:'transform'});};
  anim.tiles($('#cats')||document.createElement('div'));
  $$('.sec-head, .look__panel > *, .gs__copy > *, .storex__card > *, .stats li, .faq-grid > div > *, .faq details, .news__inner > *, .brandx__intro > *, .coll-hero .wrap > *, .trust__list li').forEach(function(el){el.classList.add('rv');});
  reveal(document);
  // split serif headlines into lines-ish reveal
  $$('.h2').forEach(function(h){if(h.closest('.hx')||h.classList.contains('rv'))return;G.from(h,{yPercent:30,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 92%',once:true}});});
  // hero parallax
  if($('.hx')){G.to('.hx__slides',{yPercent:14,ease:'none',scrollTrigger:{trigger:'.hx',start:'top top',end:'bottom top',scrub:true}});
    G.to('.hx__cap',{yPercent:-30,opacity:0,ease:'none',scrollTrigger:{trigger:'.hx',start:'30% top',end:'bottom top',scrub:true}});}
  // clip reveals on big campaign images
  $$('.look__media, .kx__hero, .storex__media, .news__media, .gs__visual').forEach(function(m){G.fromTo(m,{clipPath:'inset(8% 6% 8% 6%)'},{clipPath:'inset(0% 0% 0% 0%)',ease:'none',scrollTrigger:{trigger:m,start:'top 95%',end:'top 35%',scrub:true}});});
  // parallax media
  $$('.look__media > img, .kx__hero > img, .storex__media img, .news__media img').forEach(function(im){G.fromTo(im,{yPercent:-7},{yPercent:7,ease:'none',scrollTrigger:{trigger:im.parentNode,start:'top bottom',end:'bottom top',scrub:true}});});
  // worn grid: staggered vertical offsets
  if($('#worn')&&innerWidth>760)$$('#worn .wn').forEach(function(w,i){G.fromTo(w,{y:i%2?90:20},{y:i%2?-30:-10,ease:'none',scrollTrigger:{trigger:'#worn',start:'top bottom',end:'bottom top',scrub:true}});});
  // brand gallery: horizontal scroll pinned (desktop)
  var bt=$('#brand-track');if(bt&&innerWidth>760){var dist=function(){return Math.max(0,bt.scrollWidth-innerWidth);};
    G.to(bt,{x:function(){return -dist();},ease:'none',scrollTrigger:{trigger:'.brandx',start:'top top',end:function(){return '+='+dist();},scrub:.6,pin:true,invalidateOnRefresh:true,anticipatePin:1}});}
  // gold standard badge rotates with scroll
  var gb=$('.gs__badge');if(gb)G.to(gb,{rotate:220,ease:'none',scrollTrigger:{trigger:'.gs',start:'top bottom',end:'bottom top',scrub:true}});
  // big footer word
  var fb=$('.foot__big');if(fb)G.from(fb,{yPercent:50,opacity:0,duration:1.6,ease:'expo.out',scrollTrigger:{trigger:fb,start:'top 98%'}});
  // pdp
  anim.gallery=function(){G.from('#gal .gallery__item img',{opacity:0,scale:.96,duration:.8,stagger:.05,ease:'expo.out'});};
  if($('#gal')){anim.gallery();G.from('#pdp-info > *',{y:18,opacity:0,duration:.9,stagger:.04,ease:'expo.out',delay:.1});}
  window.addEventListener('load',function(){ST.refresh();});
}

/* ---------- boot ---------- */
renderCart();renderWish();
if(PAGE==='home')initHome();
if(PAGE==='collection')initCollection();
if(PAGE==='product')initProduct();
initAnim();
$$('.rail').forEach(function(r){if(!r.closest('#fbt-sec'))railNav(r);});
if(load(KEY.notes,false)||qs().notes==='1')notes.set(true);
onScroll();
})();
