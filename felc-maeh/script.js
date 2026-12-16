(function(){
  // ---- Data (edit prices here) ----
  var PLATFORMS = [
    {id:'wp',  name:'WordPress + bbPress',      short:'WordPress',  running:150,  range:'$90–200'},
    {id:'xf',  name:'XenForo',                  short:'XenForo',    running:390,  range:'$330–450'},
    {id:'dsh', name:'Discourse (self-hosted)',  short:'Discourse',  running:230,  range:'$160–300'},
    {id:'dhp', name:'Discourse (hosted Pro)',   short:'Discourse Pro', running:1215, range:'$1,200+'},
    {id:'fl',  name:'Flarum',                   short:'Flarum',     running:130,  range:'$90–160'}
  ];

  var PACKAGES = [
    {id:'essential', name:'Essential', monthly:79,
     forText:'Keep it running safely while you grow it yourself.',
     items:[['Hosting set up and managed in your name',1],['Updates, daily backups, security',1],['Spam protection and uptime alerts',1],['Fixes up to 4 hours a month',1],['Monthly health report',1],['SEO and Google growth',0],['Monetization setup',0]]},
    {id:'growth', name:'Growth', monthly:149, tag:'Recommended',
     forText:'Everything you asked for: hosting, upkeep, SEO and monetization.',
     items:[['Everything in Essential',1],['Keyword and question research',1],['Thread SEO, structure and internal links',1],['Search Console, sitemap and indexing',1],['Founding member engagement support',1],['Monetization plan and setup (from month 7)',1],['Monthly growth report and call',1]]},
    {id:'plus', name:'Growth Plus', monthly:229,
     forText:'For faster growth, with hands-on content and community help.',
     items:[['Everything in Growth',1],['4 SEO "answer pages" written every month',1],['2 hours a week of community moderation',1],['Weekly digest written and sent for you',1],['Reddit and community outreach plan',1],['Priority support, same-day fixes',1],['Quarterly strategy review',1]]}
  ];

  var ADDONS = [
    {id:'launch', name:'Founding launch setup', price:90, essential:true,
     desc:'Categories, welcome flow, founding badges and all 12 starter threads posted before members arrive.'},
    {id:'seo', name:'Top 50 questions report', price:120, essential:true,
     desc:'The questions people in your niche search for most, ranked by demand and difficulty. Kept private.'},
    {id:'digest', name:'Weekly digest email setup', price:60, essential:true,
     desc:'Automatic weekly email with top threads, so members come back without being reminded.'},
    {id:'brand', name:'Simple logo and forum style', price:75,
     desc:'A clean logo, colours and favicon so the forum looks trustworthy from day one.'},
    {id:'spam', name:'Signup and spam shield', price:40,
     desc:'Signup questions, spam filters and moderation rules so bots never reach your members.'},
    {id:'monetize', name:'Early monetization setup', price:120,
     desc:'Affiliate links, sponsor spot and supporter membership ready when the numbers are there.'}
  ];

  var state = {platform:'wp', pkg:'growth', yearly:false, addons:{}};

  // ---- Helpers ----
  function $(s,r){return (r||document).querySelector(s)}
  function $all(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
  function money(n){return '$'+Math.round(n).toLocaleString('en-US')}
  function find(list,id){for(var i=0;i<list.length;i++){if(list[i].id===id)return list[i]}}
  function toast(msg){var t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast._t);toast._t=setTimeout(function(){t.classList.remove('show')},1800)}

  function supportYear(p){return state.yearly ? p.monthly*12*0.9 : p.monthly*12}
  function addonsTotal(){var s=0;ADDONS.forEach(function(a){if(state.addons[a.id])s+=a.price});return s}
  function totals(){
    var p=find(PACKAGES,state.pkg), pl=find(PLATFORMS,state.platform);
    var sup=supportYear(p), run=pl.running, add=addonsTotal();
    return {p:p,pl:pl,sup:sup,run:run,add:add,total:sup+run+add};
  }

  // ---- Render: platform segment ----
  var seg=$('#platformSeg');
  PLATFORMS.forEach(function(pl){
    var b=document.createElement('button');
    b.type='button';b.textContent=pl.name;b.dataset.id=pl.id;b.setAttribute('role','radio');
    b.addEventListener('click',function(){state.platform=pl.id;update()});
    seg.appendChild(b);
  });

  // ---- Render: packages ----
  var grid=$('#pkgGrid');
  PACKAGES.forEach(function(p){
    var el=document.createElement('article');
    el.className='pkg reveal';el.dataset.id=p.id;
    var lis=p.items.map(function(it){return '<li'+(it[1]?'':' class="off"')+'>'+it[0]+'</li>'}).join('');
    el.innerHTML=(p.tag?'<span class="tag">'+p.tag+'</span>':'')+
      '<h3>'+p.name+'</h3><p class="pkg-for">'+p.forText+'</p>'+
      '<div class="pkg-price"><span class="pp"></span><small> / month</small></div>'+
      '<p class="pkg-year"></p><ul>'+lis+'</ul>'+
      '<button class="pick-btn" type="button">Choose '+p.name+'</button>';
    el.addEventListener('click',function(){state.pkg=p.id;update()});
    grid.appendChild(el);
  });

  // ---- Render: add-ons ----
  var ag=$('#addonGrid');
  ADDONS.forEach(function(a){
    var el=document.createElement('div');
    el.className='addon';el.dataset.id=a.id;
    el.innerHTML='<b>'+a.name+'</b><p>'+a.desc+'</p><div class="addon-foot"><strong>'+money(a.price)+'</strong><button class="add-btn" type="button">Add</button></div>';
    $('.add-btn',el).addEventListener('click',function(){toggleAddon(a.id)});
    ag.appendChild(el);
  });

  function toggleAddon(id){
    state.addons[id]=!state.addons[id];
    var a=find(ADDONS,id);
    toast(state.addons[id] ? a.name+' added' : a.name+' removed');
    update();
  }

  // ---- Billing switch ----
  var sw=$('#billSwitch');
  sw.addEventListener('click',function(){state.yearly=!state.yearly;update()});

  // ---- Update all ----
  var lastTotal=null;
  function update(){
    var t=totals();
    $all('button',seg).forEach(function(b){var on=b.dataset.id===state.platform;b.classList.toggle('is-active',on);b.setAttribute('aria-checked',on)});
    sw.classList.toggle('on',state.yearly);sw.setAttribute('aria-pressed',state.yearly);

    $all('.pkg',grid).forEach(function(el){
      var p=find(PACKAGES,el.dataset.id);
      el.classList.toggle('is-active',p.id===state.pkg);
      var m=state.yearly ? p.monthly*0.9 : p.monthly;
      $('.pp',el).textContent=money(m);
      $('.pkg-year',el).textContent=money(supportYear(p))+' for 12 months'+(state.yearly?' · billed yearly':'');
    });

    $all('.addon',ag).forEach(function(el){
      var on=!!state.addons[el.dataset.id];
      el.classList.toggle('is-on',on);
      $('.add-btn',el).textContent=on?'Added ✓':'Add';
    });

    $('#tPlatform').textContent=t.pl.short;
    $('#tPkg').textContent=t.p.name;
    $('#tSupport').textContent=money(t.sup);
    $('#tRunning').textContent=money(t.run)+' ('+t.pl.range+')';
    $('#tAddons').textContent=money(t.add);
    $('#tTotal').textContent=money(t.total);
    $('#tPerMonth').textContent='about '+money(t.total/12)+' a month';

    var pc=$('#planCount');pc.textContent=money(t.total);
    if(lastTotal!==null && lastTotal!==t.total){pc.classList.remove('bump');void pc.offsetWidth;pc.classList.add('bump')}
    lastTotal=t.total;

    renderDrawer(t);
  }

  // ---- Drawer ----
  var drawer=$('#drawer'), overlay=$('#overlay');
  function openDrawer(){drawer.classList.add('is-open');overlay.classList.add('is-open');drawer.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
  function closeDrawer(){drawer.classList.remove('is-open');overlay.classList.remove('is-open');drawer.setAttribute('aria-hidden','true');document.body.style.overflow=''}
  $all('[data-open-drawer]').forEach(function(b){b.addEventListener('click',openDrawer)});
  $('#drClose').addEventListener('click',closeDrawer);
  overlay.addEventListener('click',closeDrawer);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeDrawer()});

  function renderDrawer(t){
    $('#drTitle').textContent=t.p.name+' on '+t.pl.short;
    $('#drPkgName').textContent=t.p.name+' care';
    $('#drPkgMeta').textContent='12 months · '+(state.yearly?'billed yearly (10% off)':'billed monthly at '+money(t.p.monthly));
    $('#drPkgPrice').textContent=money(t.sup);
    $('#drPlatName').textContent=t.pl.name;
    $('#drPlatPrice').textContent=money(t.run);

    var box=$('#drAddons');box.innerHTML='';
    ADDONS.forEach(function(a){
      if(!state.addons[a.id])return;
      var row=document.createElement('div');row.className='dr-item';
      row.innerHTML='<div class="dr-ico add">+</div><div class="dr-info"><b>'+a.name+'</b><button class="dr-rm" type="button">Remove</button></div><b>'+money(a.price)+'</b>';
      $('.dr-rm',row).addEventListener('click',function(){toggleAddon(a.id)});
      box.appendChild(row);
    });

    // upsells: essentials first, then others not yet added
    var list=$('#drUpsellList');list.innerHTML='';
    var open=ADDONS.filter(function(a){return !state.addons[a.id]});
    open.sort(function(a,b){return (b.essential?1:0)-(a.essential?1:0)});
    open.slice(0,3).forEach(function(a){
      var r=document.createElement('div');r.className='up-item';
      r.innerHTML='<div><b>'+a.name+'</b><small>'+a.desc.split('.')[0]+'.</small></div><button class="up-add" type="button">+ '+money(a.price)+'</button>';
      $('.up-add',r).addEventListener('click',function(){toggleAddon(a.id)});
      list.appendChild(r);
    });
    $('#drUpsell').style.display=open.length?'':'none';

    // progress: founding launch essentials
    var ess=ADDONS.filter(function(a){return a.essential});
    var done=ess.filter(function(a){return state.addons[a.id]}).length;
    var pct=Math.round(done/ess.length*100);
    $('#drProgFill').style.width=pct+'%';
    $('#drProgPct').textContent=pct+'%';
    $('#drProgText').textContent= pct===100 ? 'Founding launch: all set 🎉' : 'Founding launch ready';

    $('#drTotal').textContent=money(t.total);
    $('#drPerMonth').textContent='about '+money(t.total/12)+' a month, including platform and hosting';
  }

  function summary(){
    var t=totals();
    var lines=['Hi Liza, here is the year one plan I picked:','',
      'Package: '+t.p.name+' ('+(state.yearly?'billed yearly':'billed monthly')+') = '+money(t.sup)+' for 12 months',
      'Platform: '+t.pl.name+' (running costs approx. '+money(t.run)+', paid by me)'];
    var adds=ADDONS.filter(function(a){return state.addons[a.id]});
    if(adds.length){lines.push('Add-ons: '+adds.map(function(a){return a.name+' ('+money(a.price)+')'}).join(', '))}
    lines.push('','Year one total: '+money(t.total));
    return lines.join('\n');
  }

  function copyText(txt,msg){
    function done(){toast(msg||'Copied')}
    if(navigator.clipboard && window.isSecureContext){navigator.clipboard.writeText(txt).then(done,fallback)}else{fallback()}
    function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}document.body.removeChild(ta);done()}
  }
  $('#copySummary').addEventListener('click',function(){copyText(summary(),'Summary copied. Paste it on Upwork')});

  $all('.copy-btn').forEach(function(b){
    b.addEventListener('click',function(){
      var k=b.dataset.copy, txt;
      if(k==='threads'){
        txt=$all('.tcard p').map(function(p,i){return (i+1)+'. '+p.textContent.trim()}).join('\n');
      }else{
        txt=$('#'+k).textContent;
      }
      copyText(txt,'Copied');
    });
  });

  // ---- Quarter tabs ----
  var qTabs=$all('.q-tab'), qPanels=$all('.q-panel'), fill=$('#tlFill');
  qTabs.forEach(function(tab){
    tab.addEventListener('click',function(){
      var i=+tab.dataset.q;
      qTabs.forEach(function(t){t.classList.toggle('is-active',t===tab);t.setAttribute('aria-selected',t===tab)});
      qPanels.forEach(function(p){p.classList.toggle('is-active',+p.dataset.panel===i)});
      fill.style.width=((i+1)*25)+'%';
    });
  });

  // ---- Kit tabs ----
  var kTabs=$all('.kit-tab'), kPanels=$all('.kit-panel');
  kTabs.forEach(function(tab){
    tab.addEventListener('click',function(){
      kTabs.forEach(function(t){t.classList.toggle('is-active',t===tab)});
      kPanels.forEach(function(p){p.classList.toggle('is-active',p.dataset.kpanel===tab.dataset.kit)});
    });
  });

  // ---- Reveal on scroll ----
  var els=$all('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}});
    },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){io.observe(el)});
  }else{els.forEach(function(el){el.classList.add('is-in')})}

  update();
})();
