(function(){
  'use strict';
  var $ = function(s, c){ return (c || document).querySelector(s); };
  var $$ = function(s, c){ return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var money = function(n){ return '$' + n.toFixed(0); };

  /* ---------- Header ---------- */
  var header = $('#header');
  var onScroll = function(){ header.classList.toggle('is-solid', window.scrollY > 60); };
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  var menuBtn = $('#menuBtn'), mnav = $('#mobileNav');
  menuBtn.addEventListener('click', function(){
    var open = menuBtn.getAttribute('aria-expanded') !== 'true';
    menuBtn.setAttribute('aria-expanded', open);
    mnav.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
  });
  $$('a', mnav).forEach(function(a){ a.addEventListener('click', function(){ menuBtn.click(); }); });

  /* ---------- Product gallery ---------- */
  var mainImg = $('#mainImg');
  $$('.thumb').forEach(function(t){
    t.addEventListener('click', function(){
      $$('.thumb').forEach(function(x){ x.classList.remove('is-active'); x.setAttribute('aria-selected','false'); });
      t.classList.add('is-active'); t.setAttribute('aria-selected','true');
      mainImg.style.opacity = 0;
      setTimeout(function(){ mainImg.src = t.dataset.src; mainImg.alt = t.dataset.alt; mainImg.onload = function(){ mainImg.style.opacity = 1; }; }, 250);
    });
  });

  /* ---------- Size / qty ---------- */
  var qtyInput = $('#qty'), priceLabel = $('#priceLabel');
  var currentSize = function(){ return $('input[name="size"]:checked'); };
  var updatePrice = function(){ priceLabel.textContent = money(+currentSize().dataset.price * +qtyInput.value); };
  $$('input[name="size"]').forEach(function(r){ r.addEventListener('change', updatePrice); });
  $$('[data-qty]').forEach(function(b){
    b.addEventListener('click', function(){
      qtyInput.value = Math.min(10, Math.max(1, +qtyInput.value + +b.dataset.qty)); updatePrice();
    });
  });

  /* ---------- Anatomy hotspots ---------- */
  var setFeat = function(i){
    $$('.feat').forEach(function(f){ f.classList.toggle('is-active', +f.dataset.i === i); });
    $$('.hotspot').forEach(function(h){ h.classList.toggle('is-active', +h.dataset.i === i); });
  };
  $$('.hotspot').forEach(function(h){ h.addEventListener('click', function(){ setFeat(+h.dataset.i); }); });
  $$('.feat button').forEach(function(b){ b.addEventListener('click', function(){ setFeat(+b.parentNode.dataset.i); }); });

  /* ---------- Testimonials ---------- */
  var quotes = $$('.quote'), dotsWrap = $('#qDots'), qi = 0, qTimer;
  quotes.forEach(function(_, i){
    var d = document.createElement('button');
    d.setAttribute('role','tab'); d.setAttribute('aria-label','Review ' + (i+1));
    d.addEventListener('click', function(){ goQuote(i); });
    dotsWrap.appendChild(d);
  });
  var dots = $$('button', dotsWrap);
  function goQuote(i){
    qi = (i + quotes.length) % quotes.length;
    quotes.forEach(function(q, k){ q.classList.toggle('is-active', k === qi); });
    dots.forEach(function(d, k){ d.classList.remove('is-active'); void d.offsetWidth; d.classList.toggle('is-active', k === qi); d.setAttribute('aria-selected', k === qi); });
    clearInterval(qTimer); if(!reduce) qTimer = setInterval(function(){ goQuote(qi + 1); }, 6000);
  }
  $('#qPrev').addEventListener('click', function(){ goQuote(qi - 1); });
  $('#qNext').addEventListener('click', function(){ goQuote(qi + 1); });
  goQuote(0);

  /* ---------- Cart ---------- */
  var IMG = 'https://images.unsplash.com/photo-';
  var CATALOG = {
    'no1-100': {name:'No. 1 Eau de Parfum', variant:'100 ml', price:145, bottle:true},
    'no1-50':  {name:'No. 1 Eau de Parfum', variant:'50 ml', price:95, bottle:true},
    'travel':  {name:'Travel Atomiser', variant:'10 ml · refillable', price:35, img:IMG+'1622618991746-fe6004db3a47?w=200&h=200&q=70&auto=format&fit=crop'},
    'case':    {name:'Leather Travel Case', variant:'Fits the 10 ml atomiser', price:45, img:IMG+'1479064555552-3ef4979f8908?w=200&h=200&q=70&auto=format&fit=crop'},
    'discovery':{name:'Sample Vial Set', variant:'3 × 2 ml, to share', price:25, img:IMG+'1588405748880-12d1d2a59f75?w=200&h=200&q=70&auto=format&fit=crop'}
  };
  var UPSELLS = ['travel','case','discovery'];
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem('vestrand-cart')) || []; } catch(e){ cart = []; }

  var cartEl = $('#cart'), overlay = $('#overlay'), itemsEl = $('#cartItems'), emptyEl = $('#cartEmpty');
  var bottleSvg = '<svg class="bottle" aria-hidden="true"><use href="#bottle"/></svg>';
  var lastFocus = null;

  function save(){ try { localStorage.setItem('vestrand-cart', JSON.stringify(cart)); } catch(e){} }
  function add(id, qty){
    var line = cart.find(function(l){ return l.id === id; });
    if(line) line.qty += qty; else cart.push({id:id, qty:qty});
    save(); render(true);
  }
  function render(bump){
    var count = 0, sub = 0;
    itemsEl.innerHTML = '';
    cart.forEach(function(l){
      var p = CATALOG[l.id]; if(!p) return;
      count += l.qty; sub += p.price * l.qty;
      var li = document.createElement('li'); li.className = 'ci';
      li.innerHTML = '<div class="ci__img">' + (p.bottle ? bottleSvg : '<img src="'+p.img+'" alt="">') + '</div>' +
        '<div><h4>' + p.name + '</h4><small>' + p.variant + '</small>' +
        '<div class="qty"><button type="button" data-d="-1" aria-label="Decrease">−</button><span>' + l.qty + '</span><button type="button" data-d="1" aria-label="Increase">+</button></div></div>' +
        '<div class="ci__right"><b>' + money(p.price * l.qty) + '</b><button type="button" class="ci__rm">Remove</button></div>';
      $$('[data-d]', li).forEach(function(b){
        b.addEventListener('click', function(){ l.qty += +b.dataset.d; if(l.qty < 1) cart.splice(cart.indexOf(l),1); save(); render(); });
      });
      $('.ci__rm', li).addEventListener('click', function(){ cart.splice(cart.indexOf(l),1); save(); render(); });
      itemsEl.appendChild(li);
    });
    emptyEl.style.display = cart.length ? 'none' : '';
    $('#subtotal').textContent = money(sub);
    $('#cartHeadCount').textContent = '(' + count + ')';
    ['#cartCount','#cartCountMobile'].forEach(function(s){
      var el = $(s); el.textContent = count;
      if(bump){ el.classList.add('bump'); setTimeout(function(){ el.classList.remove('bump'); }, 400); }
    });
    // Gift-ready progress: a little nudge towards a complete set
    var target = 180, pct = Math.min(100, sub / target * 100);
    $('#shipFill').style.width = (sub ? pct : 0) + '%';
    $('#shipMsg').textContent = !sub ? 'Complimentary shipping on every order'
      : sub >= target ? 'Your order ships with a complimentary sample vial.'
      : 'Add ' + money(target - sub) + ' more to receive a complimentary sample vial.';
    renderUpsells();
  }
  function renderUpsells(){
    var wrap = $('#upsells'); wrap.innerHTML = '';
    UPSELLS.forEach(function(id){
      var p = CATALOG[id], inCart = cart.some(function(l){ return l.id === id; });
      var d = document.createElement('div'); d.className = 'up';
      d.innerHTML = '<div class="up__img"><img src="'+p.img+'" alt="" loading="lazy"></div><div><h5>'+p.name+'</h5><p>'+p.variant+' · '+money(p.price)+'</p></div>' +
        '<button type="button"' + (inCart ? ' disabled' : '') + '>' + (inCart ? 'Added' : 'Add') + '</button>';
      $('button', d).addEventListener('click', function(){ add(id, 1); toast(p.name + ' added'); });
      wrap.appendChild(d);
    });
  }
  function openCart(){
    lastFocus = document.activeElement;
    overlay.hidden = false; requestAnimationFrame(function(){ overlay.classList.add('is-on'); });
    cartEl.classList.add('is-open'); cartEl.setAttribute('aria-hidden','false');
    document.documentElement.style.overflow = 'hidden'; if(window.__lenis) window.__lenis.stop();
    setTimeout(function(){ $('#cartClose').focus(); }, 300);
  }
  function closeCart(){
    overlay.classList.remove('is-on'); setTimeout(function(){ overlay.hidden = true; }, 500);
    cartEl.classList.remove('is-open'); cartEl.setAttribute('aria-hidden','true');
    document.documentElement.style.overflow = ''; if(window.__lenis) window.__lenis.start();
    if(lastFocus) lastFocus.focus();
  }
  var toastEl = $('#toast'), tT;
  function toast(msg){ toastEl.textContent = msg; toastEl.classList.add('is-on'); clearTimeout(tT); tT = setTimeout(function(){ toastEl.classList.remove('is-on'); }, 2200); }

  $('#cartBtn').addEventListener('click', openCart);
  $('#cartBtnMobile').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  $$('[data-close]', cartEl).forEach(function(a){ a.addEventListener('click', closeCart); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && cartEl.classList.contains('is-open')) closeCart(); });

  var giftChk = $('#cartGift'), giftNote = $('#giftNote'), pageGift = $('#giftwrapToggle');
  var syncGift = function(on){ giftChk.checked = on; pageGift.checked = on; giftNote.hidden = !on; };
  giftChk.addEventListener('change', function(){ syncGift(giftChk.checked); });
  pageGift.addEventListener('change', function(){ syncGift(pageGift.checked); });

  $('#addToCart').addEventListener('click', function(){
    add('no1-' + currentSize().value, +qtyInput.value); openCart();
  });
  $('#finalAdd').addEventListener('click', function(){ add('no1-100', 1); openCart(); });
  $('#giftBtn').addEventListener('click', function(){
    if(!cart.some(function(l){ return l.id.indexOf('no1') === 0; })) add('no1-100', 1);
    syncGift(true); openCart();
  });
  $('#checkout').addEventListener('click', function(){ toast(cart.length ? 'This is a design preview. Checkout connects in Shopify.' : 'Your bag is empty'); });
  render(false);

  /* ---------- Motion (GSAP + Lenis) ---------- */
  window.addEventListener('load', function(){
    if(reduce || !window.gsap || !window.ScrollTrigger) return;
    document.documentElement.classList.add('js');
    gsap.registerPlugin(ScrollTrigger);

    if(window.Lenis){
      var lenis = new Lenis({duration:1.15, smoothWheel:true});
      window.__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function(t){ lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach(function(a){
        a.addEventListener('click', function(e){
          var id = a.getAttribute('href'); if(id.length < 2) return;
          var t = $(id); if(!t) return; e.preventDefault(); lenis.scrollTo(t, {offset:-70});
        });
      });
    }

    // Hero intro
    var tl = gsap.timeline({defaults:{ease:'expo.out'}});
    tl.from('.hero__title .line > span', {yPercent:110, duration:1.5, stagger:.12})
      .from('.hero__eyebrow, .hero__sub, .hero__ctas', {y:24, opacity:0, duration:1.2, stagger:.1}, '-=1.1')
      .from('.hero__bottle', {y:80, opacity:0, scale:.94, duration:1.8}, 0.1)
      .from('.hero__halo', {scale:.7, opacity:0, duration:2}, 0.2)
      .from('.hero__tag', {opacity:0, y:10, duration:1}, '-=1.2')
      .from('.hero__word', {opacity:0, y:60, duration:2.2}, 0);

    // Hero parallax
    gsap.to('.hero__bottle', {yPercent:-14, rotate:-3, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
    gsap.to('.hero__bg', {yPercent:18, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
    gsap.to('.hero__word', {xPercent:-8, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
    gsap.to('.hero__copy', {y:-60, opacity:.2, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});

    // Image curtain reveals
    $$('.reveal-img').forEach(function(el){
      gsap.to(el, {clipPath:'inset(0 0 0% 0)', duration:1.6, ease:'expo.inOut', scrollTrigger:{trigger:el, start:'top 85%'}});
      var img = $('img', el);
      if(img) gsap.from(img, {scale:1.25, duration:2, ease:'expo.out', scrollTrigger:{trigger:el, start:'top 85%'}});
    });

    // Parallax images
    $$('[data-speed]').forEach(function(el){
      if(el.closest('.hero')) return;
      var s = parseFloat(el.dataset.speed);
      gsap.fromTo(el, {yPercent:-s*100}, {yPercent:s*100, ease:'none', scrollTrigger:{trigger:el.parentNode, start:'top bottom', end:'bottom top', scrub:true}});
    });

    // Fade-ups for copy
    var fades = '.sec-head, .product__info > *, .anatomy__list .feat, .philosophy__copy > *, .lifestyle__head > *, .gifting__copy > *, .final__copy > *, .footer__grid > *';
    $$(fades).forEach(function(el){
      el.classList.add('fade-up');
      gsap.to(el, {opacity:1, y:0, duration:1.2, ease:'expo.out', scrollTrigger:{trigger:el, start:'top 90%'}});
    });

    // Anatomy bottle float in
    gsap.from('.anatomy__bottle', {y:60, opacity:0, duration:1.6, ease:'expo.out', scrollTrigger:{trigger:'.anatomy__stage', start:'top 80%'}});

    // Final bottle
    gsap.from('.final__bottle', {y:100, rotate:6, opacity:0, duration:1.8, ease:'expo.out', scrollTrigger:{trigger:'.final', start:'top 70%'}});

    // Lifestyle horizontal pin (desktop only)
    var mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', function(){
      var rail = $('#rail');
      var dist = function(){ return Math.max(0, rail.scrollWidth - window.innerWidth); };
      gsap.to(rail, {x:function(){ return -dist(); }, ease:'none', scrollTrigger:{trigger:'.lifestyle', start:'top top', end:function(){ return '+=' + dist(); }, pin:true, scrub:1, invalidateOnRefresh:true}});
    });

    ScrollTrigger.refresh();
  });
})();
