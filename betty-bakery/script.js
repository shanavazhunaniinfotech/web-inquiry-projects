/* Betty Bakery · Christmas Wonderland */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const money = n => '$' + n.toFixed(2);

  /* ---------- Products: real Betty Bakery items, photos & prices ---------- */
  const P = {
    buche:{name:'Traditional Buche de Noel',img:'buche-de-noel.jpg',cat:'cakes',tag:'Christmas classic',desc:'Chocolate genoise, hazelnut buttercream, raspberry preserves and dark chocolate ganache.',v:[['Small · Without Rum',180],['Small · With Rum',190],['Medium · Without Rum',225],['Medium · With Rum',240],['Large · Without Rum',330],['Large · With Rum',350]]},
    ginger:{name:'Large Gingerbread Men',img:'large-gingerbread-men.jpg',cat:'cookies',tag:"Santa's pick",tagC:'green',desc:'9 inches tall, hand-decorated, and can be personalized on request.',v:[['Each',15]]},
    tin:{name:'Holiday Cookie Tin',img:'holiday-cookie-tin.png',contain:true,cat:'cookies',tag:'Famous',tagC:'gold',desc:'Chocolate almond leaves, lemon shortbread maple leaves, sugar stars, chocolate trees and more.',v:[['Tin',60]]},
    smallcookies:{name:'Holiday Small Cookies',img:'holiday-small-cookies-per-lb.jpg',cat:'cookies',desc:'Chocolate trees, sugar snowflakes, Russian tea cookies and more, sold by the pound.',unit:'/lb',v:[['Mix',40],['Chocolate Trees',40],['Chocolate Almond Leaves',40],['Gingerbread Men',40],['Lemon Shortbread Maple Leaves',40],['Russian Tea Cookies',40],['Sugar Snowflakes',40]]},
    snowman:{name:'Snowman Cake',img:'snowman-cake.png',contain:true,cat:'cakes',tag:'Kids love it',tagC:'green',desc:'A carrot-nosed, blue-hatted cake that steals every holiday table.',v:[['6"',75],['8"',85]]},
    rugelach:{name:'Rugelach',img:'small-cookies-rugelach.jpg',cat:'cookies',desc:'Apricot or chocolate, 12–14 flaky pieces per pound.',unit:'/lb',v:[['Apricot',38],['Chocolate',38]]},
    pumpkin:{name:'Brown Butter Pumpkin Pie',img:'10-pumpkin-pie.jpg',cat:'pies',tag:'Award winner',tagC:'gold',desc:"Winner of 2018's best-of pumpkin pie contest. 10\" family size.",v:[['10" Family',50]]},
    pecan:{name:'Pecan Pie',img:'10-pecan-pie.jpg',cat:'pies',desc:'Toasted, buttery pecans and a deep custard, made without corn syrup.',v:[['10" Family',55]]},
    apple:{name:'Hudson Valley Dutch Apple Pie',img:'dutch-apple-pie.jpg',cat:'pies',desc:'Locally grown apples with vanilla, brown butter and spice.',v:[['10" Family',50]]},
    cherry:{name:'NY Sour Cherry Pie',img:'10-cherry-pie.jpg',cat:'pies',desc:'Lightly spiced sour cherries in an all-butter double crust.',v:[['10" Family',55]]},
    violet:{name:'Violet Sweet Potato Pie',img:'10-violet-sweet-potato-pie.jpg',cat:'pies',tag:'New',desc:'Made with Japanese purple sweet potatoes. If you love pumpkin, try this.',v:[['10" Family',65]]},
    chocpecan:{name:'Chocolate Chunk Pecan Pie',img:'chocolate-pecan-pie.jpg',cat:'pies',desc:'Our pecan pie with a heaping serving of bittersweet chocolate.',v:[['10" Family',60]]},
    bundt:{name:'Chocolate Orange Bundt Cake',img:'chocolate-orange-bundt-cake.jpg',cat:'cakes',tag:'As seen in NYT',desc:'Featured in The New York Times. Rich, moist and orange-kissed.',v:[['Whole',55]]},
    teabread:{name:'Cranberry Walnut Teabread',img:'cranberry-teabread.jpg',cat:'gifts',desc:'A generous loaf chock full of cranberries and walnuts.',v:[['Loaf',25]]},
    redvelvet:{name:'Red Velvet Cake',img:'red-velvet-cake.jpg',cat:'cakes',desc:'Our famous three-layer red velvet. Festive red, naturally.',v:[['6"',70],['8"',90],['10"',135]]},
    gold:{name:'Gold Cake',img:'gold-cake.jpg',cat:'cakes',desc:'Gold-painted vanilla Swiss meringue buttercream over your choice of cake.',v:[['6 inch',170],['8 inch',205]]},
    valrhona:{name:'Valrhona Chocolate Cake',img:'valrhona-chocolate-cake.jpg',cat:'cakes',desc:'Three velvety layers of Valrhona chocolate.',v:[['6"',70],['8"',90],['10"',135]]},
    coconut:{name:'Coconut Cake',img:'10-coconut-cake.jpg',cat:'cakes',desc:'Vanilla bean buttercream and large, snowy coconut flakes.',v:[['6"',75],['8"',90]]},
    plum:{name:'Old Fashioned Plum Cake',img:'old-fashioned-plum-cake.jpg',cat:'cakes',desc:'Creamy, filled with black plums. A sleeper hit.',v:[['Whole',75]]},
    paint:{name:'Paint-Your-Own Cookies',img:'paint-your-own-cookie-cookies.jpg',cat:'gifts',desc:'Vanilla butter cookies with stencils, food-color paint and a brush.',v:[['Dinosaur',6.95],['Puppy',6.95],['Unicorn',6.95]]},
    ringdings:{name:'Ring Dings',img:'ring-a-dings.jpg',cat:'gifts',desc:'Our take on the retro snack cake.',v:[['Classic',7],['Nutella',7.25]]},
    tart:{name:'Chocolate Caramel Tart',img:'4-chocolate-caramel-tarts.jpg',cat:'gifts',desc:'Dark & milk ganache, caramel and flaky sea salt.',v:[['4" Tart',6.45]]},
    cupcake:{name:'Red Velvet Cupcake',img:'red-velvet-cupcake-1.jpg',cat:'gifts',desc:'Cream cheese frosting and red velvet crumbs.',v:[['Each',4.5]]},
    brownie:{name:'Walnut Brownies',img:'walnut-brownies.jpg',cat:'gifts',desc:'Rich and fudgy with large walnuts.',v:[['Each',3.75]]},
    lemonbar:{name:'Lemon Coconut Bars',img:'lemon-coconut-bars.jpg',cat:'gifts',desc:'Baked lemon curd and coconut on shortbread.',v:[['Each',3.95]]},
    giftcard:{name:'Betty Bakery Gift Card',img:'logo.png',contain:true,cat:'gifts',desc:'Let them choose their own treats.',v:[['$25',25],['$10',10],['$50',50],['$100',100]]}
  };
  const minPrice = id => Math.min(...P[id].v.map(v => v[1]));
  const priceLabel = id => (P[id].v.length > 1 && new Set(P[id].v.map(v=>v[1])).size > 1 ? 'from ' : '') + '$' + (minPrice(id) % 1 ? minPrice(id).toFixed(2) : minPrice(id)) + (P[id].unit || '');

  /* ---------- Bestseller grid ---------- */
  const BEST = ['buche','tin','ginger','snowman','pumpkin','smallcookies','bundt','pecan','rugelach','redvelvet','apple','chocpecan','violet','cherry','coconut','valrhona'];
  const grid = $('#productGrid');
  grid.innerHTML = BEST.map(id => {
    const p = P[id];
    const sel = p.v.length > 1 ? `<select class="select" data-var="${id}" aria-label="Choose option for ${p.name}">${p.v.map((v,i)=>`<option value="${i}">${v[0]} · $${v[1]}</option>`).join('')}</select>` : '';
    return `<article class="card" data-cat="${p.cat}">
      ${p.tag ? `<div class="card__tag ${p.tagC ? 'card__tag--'+p.tagC : ''}"><span>${p.tag}</span></div>` : ''}
      <div class="card__media"><img src="img/${p.img}" alt="${p.name}" loading="lazy" class="${p.contain?'contain':''}">
        <div class="card__quick"><button class="add" data-add="${id}">Add to cart +</button></div></div>
      <div class="card__body"><h3>${p.name}</h3><p>${p.desc}</p>
        <div class="card__foot"><span class="price">${priceLabel(id)}</span>${sel}</div></div>
    </article>`;
  }).join('');

  // filter tabs w/ sliding pill
  const tabs = $$('.tab'), pill = $('.tabs__pill');
  const movePill = t => { pill.style.width = t.offsetWidth + 'px'; pill.style.left = t.offsetLeft + 'px'; };
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.remove('is-active')); t.classList.add('is-active'); movePill(t);
    const f = t.dataset.filter;
    const cards = $$('.card', grid);
    cards.forEach(c => c.classList.toggle('is-hidden', f !== 'all' && c.dataset.cat !== f));
    if (window.gsap && !reduce) gsap.fromTo(cards.filter(c => !c.classList.contains('is-hidden')), {y:30,opacity:0}, {y:0,opacity:1,duration:.6,stagger:.05,ease:'power3.out'});
  }));
  addEventListener('load', () => movePill($('.tab.is-active')));
  addEventListener('resize', () => movePill($('.tab.is-active')));

  /* ---------- Santa's favourites ---------- */
  const CAST = {
    santa:{say:'“Ho ho ho! These go next to the milk, and Mrs. Claus says the cookie tin is non-negotiable.”',picks:['tin','buche','pecan'],tail:'17%'},
    snowman:{say:'“Anything cold, white and fluffy is family. The Snowman Cake is basically my cousin.”',picks:['snowman','coconut','lemonbar'],tail:'50%'},
    ginger:{say:'“Run, run, as fast as you can… to the cookie counter! I won’t tell you which ones are my relatives.”',picks:['smallcookies','rugelach','paint'],tail:'83%'}
  };
  const picksGrid = $('#picksGrid'), bubble = $('#picksBubble');
  const renderPicks = key => {
    const c = CAST[key];
    bubble.textContent = c.say; bubble.style.setProperty('--tail', innerWidth < 640 ? '50%' : c.tail);
    picksGrid.innerHTML = c.picks.map(id => { const p = P[id]; return `<article class="pick">
      <div class="pick__media"><img src="img/${p.img}" alt="${p.name}" loading="lazy" class="${p.contain?'contain':''}"></div>
      <div class="pick__body"><h3>${p.name}</h3><p>${p.desc}</p>
      <div class="pick__foot"><span class="price">${priceLabel(id)}</span><button class="add" data-add="${id}">Add +</button></div></div></article>`; }).join('');
    if (window.gsap && !reduce) { gsap.fromTo('.pick', {y:40,opacity:0,rotate:2}, {y:0,opacity:1,rotate:0,duration:.7,stagger:.08,ease:'back.out(1.4)'}); gsap.fromTo(bubble,{scale:.9,opacity:0},{scale:1,opacity:1,duration:.5,ease:'back.out(2)'}); }
  };
  $$('.char').forEach(ch => ch.addEventListener('click', () => {
    $$('.char').forEach(x => x.classList.remove('is-active')); ch.classList.add('is-active'); renderPicks(ch.dataset.char);
  }));
  renderPicks('santa');

  /* ---------- Stocking stuffers ---------- */
  const STOCK = ['ginger','paint','ringdings','tart','cupcake','brownie','lemonbar','giftcard'];
  $('#stockingRail').innerHTML = STOCK.map(id => { const p = P[id]; return `<div class="mini"><img src="img/${p.img}" alt="${p.name}" loading="lazy"><div><h4>${p.name}</h4><span class="price">${priceLabel(id)}</span></div><button class="mini__add" data-add="${id}" aria-label="Add ${p.name}">+</button></div>`; }).join('');
  $$('.stocking__nav button').forEach(b => b.addEventListener('click', () => $('#stockingRail').scrollBy({left: 270 * +b.dataset.dir, behavior:'smooth'})));

  /* ---------- Snow (canvas, lightweight, pauses off-screen) ---------- */
  function Snow(canvas, opts = {}) {
    const ctx = canvas.getContext('2d'); let w, h, flakes = [], running = false, raf;
    const density = opts.density || 0.00012; const dpr = Math.min(devicePixelRatio || 1, 2);
    const size = () => { w = canvas.offsetWidth; h = canvas.offsetHeight; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
      const n = Math.min(220, Math.round(w * h * density)); flakes = Array.from({length:n}, () => mk(true)); };
    const mk = init => ({x:Math.random()*w, y:init?Math.random()*h:-10, r:Math.random()*2.6+.6, s:Math.random()*.7+.3, d:Math.random()*Math.PI*2, o:Math.random()*.6+.35});
    let wind = 0, mouseX = .5;
    const tick = () => { ctx.clearRect(0,0,w,h); wind += ((mouseX - .5) * 1.2 - wind) * .02;
      for (const f of flakes) { f.d += .01; f.y += f.s * (1 + f.r * .25); f.x += Math.sin(f.d) * .4 + wind * f.r * .3;
        if (f.y > h + 5) Object.assign(f, mk(false)); if (f.x > w + 5) f.x = -5; if (f.x < -5) f.x = w + 5;
        ctx.globalAlpha = f.o; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); }
      raf = requestAnimationFrame(tick); };
    size(); addEventListener('resize', size);
    canvas.parentElement.addEventListener('mousemove', e => { mouseX = e.clientX / innerWidth; });
    if (reduce) { tick(); cancelAnimationFrame(raf); return; }
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !running) { running = true; tick(); } else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); } }).observe(canvas);
  }
  Snow($('#heroSnow'), {density:.00016}); Snow($('#favSnow'), {density:.00008}); Snow($('#ctaSnow'), {density:.0001});

  /* ---------- Stars, string lights ---------- */
  const stars = $('#stars');
  for (let i = 0; i < 70; i++) { const s = document.createElement('i'); s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*55}%;--t:${2+Math.random()*3}s;--d:${Math.random()*3}s;transform:scale(${Math.random()*1.4+.5})`; stars.appendChild(s); }
  const wire = $('.scenery__trees path[stroke="#3a2a20"]'), bulbs = $('.scenery__trees .bulbs');
  if (wire) { const L = wire.getTotalLength(), cols = ['#FF4D5E','#FFD25A','#7BE495','#6EC6FF','#FFFFFF'];
    for (let i = 0; i <= 30; i++) { const pt = wire.getPointAtLength(L * i / 30); const c = document.createElementNS('http://www.w3.org/2000/svg','circle');
      c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y + 4); c.setAttribute('r', 3.2); c.setAttribute('fill', cols[i % 5]); c.style.animationDelay = (i % 3) * .5 + 's'; c.style.filter = `drop-shadow(0 0 4px ${cols[i%5]})`; bulbs.appendChild(c); } }
  $$('.lights').forEach(el => { const cols = ['#FF4D5E','#FFD25A','#7BE495','#6EC6FF'];
    const n = Math.ceil(innerWidth * 1.2 / 40); let html = '';
    for (let k = 0; k < n; k++) { const x = k * 40 + 20, t = ((x % 120) / 120), y = 6 + 2 * t * (1 - t) * 28; const c = cols[k % 4];
      html += `<i style="left:${x-5}px;top:${y+3}px;background:${c};box-shadow:0 0 12px 2px ${c};animation-delay:${(k%3)*.6}s"></i>`; }
    el.innerHTML = html; });

  /* ---------- Header ---------- */
  const header = $('#header');
  const onScroll = () => header.classList.toggle('is-solid', scrollY > 40);
  addEventListener('scroll', onScroll, {passive:true}); onScroll();
  const burger = $('#burger'), mnav = $('#mobileNav');
  burger.addEventListener('click', () => { burger.classList.toggle('is-open'); mnav.classList.toggle('is-open'); header.classList.add('is-solid'); });
  $$('#mobileNav a').forEach(a => a.addEventListener('click', () => { burger.classList.remove('is-open'); mnav.classList.remove('is-open'); }));

  /* ---------- Countdown to Christmas ---------- */
  const cd = { d:$('[data-cd="d"]'), h:$('[data-cd="h"]'), m:$('[data-cd="m"]'), s:$('[data-cd="s"]') };
  const tickCd = () => { const now = new Date(); let x = new Date(now.getFullYear(), 11, 25);
    if (now > new Date(now.getFullYear(), 11, 26)) x = new Date(now.getFullYear() + 1, 11, 25);
    let ms = Math.max(0, x - now); const d = Math.floor(ms / 864e5); ms -= d * 864e5; const h = Math.floor(ms / 36e5); ms -= h * 36e5; const m = Math.floor(ms / 6e4); const s = Math.floor((ms - m * 6e4) / 1e3);
    const p = n => String(n).padStart(2,'0'); cd.d.textContent = p(d); cd.h.textContent = p(h); cd.m.textContent = p(m); cd.s.textContent = p(s); };
  tickCd(); setInterval(tickCd, 1000);

  /* ---------- Snow globe ---------- */
  const GLOBE = ['snowman','tin','buche','ginger','gold','smallcookies','teabread','paint','redvelvet'];
  let gi = 0;
  const gCanvas = $('#globeSnow'), gctx = gCanvas.getContext('2d'), G = 360;
  let gFlakes = Array.from({length:140}, () => ({x:Math.random()*G, y:G*.55+Math.random()*G*.4, vx:0, vy:0, r:Math.random()*2.4+.8}));
  let settling = true, gRaf;
  const globeTick = () => { gctx.clearRect(0,0,G,G); let moving = 0;
    for (const f of gFlakes) { f.vy += .02; f.vx *= .985; f.vy *= .985; f.x += f.vx; f.y += f.vy + Math.sin((f.x + f.y) * .05) * .1;
      const dx = f.x - G/2, dy = f.y - G/2, dist = Math.hypot(dx, dy), max = G/2 - 8;
      if (dist > max) { f.x = G/2 + dx / dist * max; f.y = G/2 + dy / dist * max; f.vx *= -.3; f.vy *= -.3; }
      if (f.y > G * .86) { f.y = G * .86; f.vy = 0; f.vx *= .8; }
      if (Math.abs(f.vx) + Math.abs(f.vy) > .05) moving++;
      gctx.globalAlpha = .9; gctx.beginPath(); gctx.arc(f.x, f.y, f.r, 0, 7); gctx.fillStyle = '#fff'; gctx.fill(); }
    gRaf = moving > 2 ? requestAnimationFrame(globeTick) : (settling = false, null); };
  const showGift = id => { const p = P[id]; const img = $('#globeImg');
    img.src = 'img/' + p.img; img.alt = p.name; img.classList.toggle('png', !!p.contain);
    $('#globeName').textContent = p.name; $('#globeDesc').textContent = p.desc; $('#globePrice').textContent = priceLabel(id);
    $('#globeAdd').dataset.add = id; };
  const shake = (power = 1) => { const g = $('#globe'); g.classList.remove('is-shaking'); void g.offsetWidth; g.classList.add('is-shaking');
    gFlakes.forEach(f => { f.vx = (Math.random() - .5) * 9 * power; f.vy = -Math.random() * 8 * power; });
    cancelAnimationFrame(gRaf); globeTick();
    if (window.gsap) gsap.to('#globeImg', {scale:.6, opacity:0, duration:.35, onComplete:() => { gi = (gi + 1 + Math.floor(Math.random() * (GLOBE.length - 2))) % GLOBE.length; showGift(GLOBE[gi]); gsap.to('#globeImg',{scale:1,opacity:1,duration:.6,delay:.3,ease:'back.out(1.8)'}); }});
    else { gi = (gi + 1) % GLOBE.length; showGift(GLOBE[gi]); } };
  showGift('snowman'); $('#globeAdd').dataset.add = 'snowman'; globeTick();
  $('#globe').addEventListener('click', () => shake());
  $('#globe').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); shake(); } });
  $('#globeShake').addEventListener('click', () => shake());
  // drag-to-shake
  let drag = null;
  $('#globe').addEventListener('pointerdown', e => { drag = {x:e.clientX, y:e.clientY, t:0}; });
  addEventListener('pointermove', e => { if (!drag) return; const d = Math.hypot(e.clientX - drag.x, e.clientY - drag.y); drag.t += d; drag.x = e.clientX; drag.y = e.clientY;
    if (d > 6) { gFlakes.forEach(f => { f.vx += (Math.random() - .5) * d * .15; f.vy -= Math.random() * d * .1; }); if (!gRaf) globeTick(); } });
  addEventListener('pointerup', () => { if (drag && drag.t > 200) shake(.4); drag = null; });
  // auto-shake once when visible
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { setTimeout(() => shake(), 600); o.disconnect(); } }, {threshold:.6}).observe($('#globe'));

  /* ---------- CART ---------- */
  const FREE_AT = 100; const UPSELL = ['ginger','rugelach','smallcookies','teabread','paint','ringdings','tart','cupcake'];
  let cart = []; try { cart = JSON.parse(localStorage.getItem('betty-xmas-cart') || '[]'); } catch {}
  let mode = 'pickup';
  const save = () => localStorage.setItem('betty-xmas-cart', JSON.stringify(cart));
  const subtotal = () => cart.reduce((s, i) => s + P[i.id].v[i.v][1] * i.q, 0);
  const count = () => cart.reduce((s, i) => s + i.q, 0);

  function add(id, vi = 0, from) {
    const ex = cart.find(i => i.id === id && i.v === vi);
    ex ? ex.q++ : cart.push({id, v:vi, q:1});
    save(); render(); flyTo(from, id);
    const cb = $('#cartOpen'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
    toast(`${P[id].name} added to your Christmas box`);
  }
  function render() {
    const c = count(), st = subtotal();
    $('#cartCount').textContent = c; $('#cartSub').textContent = c + (c === 1 ? ' item' : ' items');
    $('#cart').classList.toggle('is-empty', !c);
    const free = st >= FREE_AT;
    $('#cartItems').innerHTML = cart.map((i, k) => { const p = P[i.id], v = p.v[i.v]; return `<li class="ci">
      <img src="img/${p.img}" alt="">
      <div><h4>${p.name}</h4>${p.v.length > 1 ? `<small>${v[0]}</small>` : ''}<small>${money(v[1])}${p.unit||''}</small>
        <div class="qty"><button data-q="${k}" data-d="-1" aria-label="Decrease">−</button><span>${i.q}</span><button data-q="${k}" data-d="1" aria-label="Increase">+</button></div></div>
      <div class="ci__right"><strong>${money(v[1] * i.q)}</strong><button class="ci__rm" data-rm="${k}">Remove</button></div></li>`; }).join('')
      + (free ? `<li class="ci"><img src="img/large-gingerbread-men.jpg" alt=""><div><h4>Gingerbread Man</h4><small class="ci__free">Holiday gift, on us 🎁</small></div><div class="ci__right"><strong>FREE</strong></div></li>` : '');
    $('#cartTotal').textContent = money(st);
    $('#progressBar').style.width = Math.min(100, st / FREE_AT * 100) + '%';
    $('#progressText').innerHTML = free ? '🎉 <strong>Yay!</strong> A free Gingerbread Man is in your box.' : `Add <strong>${money(FREE_AT - st)}</strong> for a free Gingerbread Man 🎁`;
    const inCart = new Set(cart.map(i => i.id));
    const ups = UPSELL.filter(id => !inCart.has(id)).slice(0, 6);
    $('#upsell').style.display = ups.length ? '' : 'none';
    $('#upsellRail').innerHTML = ups.map(id => { const p = P[id]; return `<div class="up"><img src="img/${p.img}" alt="${p.name}" loading="lazy"><h5>${p.name}</h5><div class="up__foot"><strong>${priceLabel(id).replace('from ','')}</strong><button data-add="${id}" aria-label="Add ${p.name}">+</button></div></div>`; }).join('');
  }
  $('#cartItems').addEventListener('click', e => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
    if (q) { const it = cart[+q.dataset.q]; it.q += +q.dataset.d; if (it.q < 1) cart.splice(+q.dataset.q, 1); }
    if (rm) cart.splice(+rm.dataset.rm, 1);
    if (q || rm) { save(); render(); }
  });
  // global add handler
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const id = b.dataset.add; const sel = $(`select[data-var="${id}"]`, b.closest('.card') || document.createElement('div'));
    add(id, sel ? +sel.value : 0, b);
    if (b.classList.contains('add')) { const t = b.innerHTML; b.classList.add('is-added'); b.innerHTML = 'Added ✓'; setTimeout(() => { b.classList.remove('is-added'); b.innerHTML = t; }, 1400); }
    if (!b.closest('.cart')) setTimeout(openCart, 650);
  });
  const openCart = () => { document.body.classList.add('cart-open'); $('#cart').setAttribute('aria-hidden','false'); };
  const closeCart = () => { document.body.classList.remove('cart-open'); $('#cart').setAttribute('aria-hidden','true'); };
  $('#cartOpen').addEventListener('click', openCart); $('#cartClose').addEventListener('click', closeCart); $('#cartOverlay').addEventListener('click', closeCart);
  addEventListener('keydown', e => e.key === 'Escape' && closeCart());
  $$('[data-close]').forEach(a => a.addEventListener('click', closeCart));
  $('#giftToggle').addEventListener('change', e => { $('#giftNote').hidden = !e.target.checked; });
  // 48h lead time on date picker
  const minDate = new Date(Date.now() + 2 * 864e5); const iso = minDate.toISOString().slice(0,10);
  $('#pickupDate').min = iso; $('#pickupDate').value = iso;
  $$('#seg button').forEach(b => b.addEventListener('click', () => { $$('#seg button').forEach(x => x.classList.remove('is-on')); b.classList.add('is-on'); mode = b.dataset.v;
    $('#whenNote').textContent = mode === 'pickup' ? 'Ready 48 hours after ordering · 448 Atlantic Ave' : 'We’ll arrange delivery. Whole cakes are pickup only.'; }));
  $('#checkout').addEventListener('click', () => toast(count() ? 'Demo checkout: this would open Betty Bakery’s Shopify checkout' : 'Your box is empty, add a treat first!'));
  render();

  function flyTo(from, id) {
    if (!from || reduce || !window.gsap) return;
    const r = from.getBoundingClientRect(), t = $('#cartOpen').getBoundingClientRect();
    const img = document.createElement('img'); img.src = 'img/' + P[id].img; img.className = 'fly';
    img.style.left = r.left + r.width / 2 - 30 + 'px'; img.style.top = r.top + r.height / 2 - 30 + 'px'; document.body.appendChild(img);
    gsap.to(img, {duration:.7, ease:'power2.in', x:(t.left + t.width/2) - (r.left + r.width/2), y:(t.top + t.height/2) - (r.top + r.height/2), scale:.3, rotate:360, onComplete:() => img.remove()});
  }
  let tt; function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 2400); }

  /* ---------- Newsletter ---------- */
  $('#newsForm').addEventListener('submit', e => { e.preventDefault(); e.target.hidden = true; $('#newsOk').hidden = false; });

  /* ---------- GSAP motion ---------- */
  if (!window.gsap || reduce) return;
  gsap.registerPlugin(ScrollTrigger);

  // Santa's sleigh flight loop across the sky
  const sleigh = $('.sleigh-wrap');
  const fly = () => { const W = innerWidth, sw = sleigh.offsetWidth;
    gsap.timeline({onComplete:() => gsap.delayedCall(4, fly)})
      .set(sleigh, {x:-sw - 40, y:40, rotate:-4})
      .to(sleigh, {x:W + 40, duration:W < 700 ? 9 : 14, ease:'none'})
      .to(sleigh, {keyframes:{y:[40,0,60,10,50], rotate:[-4,-8,4,-6,2]}, duration:W < 700 ? 9 : 14, ease:'sine.inOut'}, 0); };
  fly();

  // hero intro
  gsap.from('.hero__title .line', {yPercent:100, opacity:0, duration:1.2, stagger:.12, ease:'expo.out', delay:.1});
  gsap.from(['.hero .eyebrow','.hero__lead','.hero__ctas','.hero__facts'], {y:30, opacity:0, duration:1, stagger:.1, delay:.5, ease:'power3.out'});
  gsap.from('.hero__plate', {scale:.6, opacity:0, rotate:-20, duration:1.4, ease:'expo.out', delay:.3});
  gsap.from('.float-card', {scale:0, opacity:0, duration:1, stagger:.15, delay:.9, ease:'back.out(1.8)'});
  gsap.from('.ornament', {y:-200, duration:1.4, stagger:.1, delay:.6, ease:'bounce.out'});

  // mouse parallax in hero
  const stage = $('.hero__stage');
  $('.hero').addEventListener('mousemove', e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    $$('[data-depth]', stage).forEach(el => gsap.to(el, {x:x * 40 * el.dataset.depth, y:y * 40 * el.dataset.depth, duration:1, ease:'power3.out'}));
    gsap.to('.hero__plate', {rotateY:x * 10, rotateX:-y * 10, duration:1, transformPerspective:900}); });
  gsap.to('.hero__inner', {yPercent:18, opacity:.3, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
  gsap.to('.moon', {y:120, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});

  // split + reveal headings
  $$('.reveal-words').forEach(h => {
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) { const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => { if (!part) return; if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          const w = document.createElement('span'); w.className = 'w'; w.innerHTML = `<span>${part}</span>`; frag.appendChild(w); }); n.replaceWith(frag); }
      else if (n.nodeType === 1) walk(n); });
    walk(h);
    gsap.from($$('.w>span', h), {yPercent:110, duration:1, stagger:.06, ease:'expo.out', scrollTrigger:{trigger:h, start:'top 85%'}});
  });

  ScrollTrigger.batch('.card', {start:'top 90%', once:true, onEnter:b => gsap.from(b, {y:60, opacity:0, rotate:1.5, duration:.9, stagger:.08, ease:'power3.out'})});
  gsap.from('.char', {y:80, opacity:0, duration:1, stagger:.15, ease:'back.out(1.6)', scrollTrigger:{trigger:'.cast', start:'top 85%'}});
  gsap.from('.globe-card', {x:-60, opacity:0, duration:1.1, ease:'power3.out', scrollTrigger:{trigger:'.gifts__layout', start:'top 80%'}});
  gsap.from('.bento__item', {y:50, opacity:0, duration:.9, stagger:.1, ease:'power3.out', scrollTrigger:{trigger:'.bento', start:'top 80%'}});
  gsap.from('.mini', {x:60, opacity:0, duration:.8, stagger:.06, ease:'power3.out', scrollTrigger:{trigger:'.stocking', start:'top 90%'}});
  gsap.from('.about__frame--main', {clipPath:'inset(100% 0 0 0)', duration:1.4, ease:'expo.inOut', scrollTrigger:{trigger:'.about', start:'top 75%'}});
  gsap.from('.about__frame--small', {clipPath:'inset(0 0 0 100%)', duration:1.4, delay:.2, ease:'expo.inOut', scrollTrigger:{trigger:'.about', start:'top 75%'}});
  gsap.from('.about__stamp', {scale:0, rotate:-180, duration:1.2, delay:.5, ease:'back.out(1.6)', scrollTrigger:{trigger:'.about', start:'top 75%'}});
  gsap.from('.pillars li', {y:30, opacity:0, duration:.8, stagger:.08, ease:'power3.out', scrollTrigger:{trigger:'.pillars', start:'top 88%'}});
  $$('.parallax').forEach(el => gsap.to(el, {yPercent:el.dataset.speed * 100, ease:'none', scrollTrigger:{trigger:'.about', start:'top bottom', end:'bottom top', scrub:true}}));
  gsap.from('.countdown div', {y:40, opacity:0, rotateX:-90, duration:.9, stagger:.1, ease:'back.out(1.6)', scrollTrigger:{trigger:'.countdown', start:'top 88%'}});
  gsap.from('.step', {x:60, opacity:0, duration:.9, stagger:.12, ease:'power3.out', scrollTrigger:{trigger:'.order__steps', start:'top 85%'}});
  gsap.from('.tree', {y:120, opacity:0, duration:1.2, ease:'back.out(1.4)', scrollTrigger:{trigger:'.order__steps', start:'top 80%'}});
  gsap.from('.footer__word', {yPercent:40, opacity:0, duration:1.4, ease:'expo.out', scrollTrigger:{trigger:'.footer__word', start:'top 95%'}});

  // 3D tilt on gift bento
  $$('.tilt').forEach(el => { el.addEventListener('mousemove', e => { const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      gsap.to(el, {rotateY:x * 8, rotateX:-y * 8, transformPerspective:800, duration:.5}); });
    el.addEventListener('mouseleave', () => gsap.to(el, {rotateX:0, rotateY:0, duration:.7, ease:'elastic.out(1,.5)'})); });
  // magnetic buttons
  $$('.magnetic').forEach(b => { b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, {x:(e.clientX - r.left - r.width/2) * .25, y:(e.clientY - r.top - r.height/2) * .35, duration:.4}); });
    b.addEventListener('mouseleave', () => gsap.to(b, {x:0, y:0, duration:.7, ease:'elastic.out(1,.4)'})); });
})();
