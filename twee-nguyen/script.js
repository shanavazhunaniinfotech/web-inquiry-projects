/* Twee Nguyen Coffee — one cup, filling as you scroll */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';
  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  const money = n => '$' + n.toFixed(2);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const IMG = 'assets/img/';

  /* ================= ROAST ENGINE ================= */
  const PALETTES = [
    { bg:'#FCF4E6', bg2:'#F5E3C6', body:'#9A5E36', body2:'#7A4628', bottom:'#4C2B19', grounds:'#24150D', accent:'#D2703F', crema:'#E6BC7A', liquid:'#B07A48', liquid2:'#6E4426', glow:[255,214,140,.48] },
    { bg:'#FBF0DF', bg2:'#F1DCBC', body:'#85502F', body2:'#683B22', bottom:'#422616', grounds:'#20130B', accent:'#C4643A', crema:'#DDAE6C', liquid:'#8E5A34', liquid2:'#4E2D18', glow:[255,196,120,.4] },
    { bg:'#F7EAD6', bg2:'#EBD3B0', body:'#6E4127', body2:'#55311C', bottom:'#382013', grounds:'#1C110A', accent:'#B65634', crema:'#D39E5E', liquid:'#6E4126', liquid2:'#3A2012', glow:[240,170,100,.34] },
    { bg:'#F1E2CC', bg2:'#E3C8A3', body:'#4F2E1C', body2:'#3C2215', bottom:'#2B190F', grounds:'#170D07', accent:'#A64A2C', crema:'#C98F52', liquid:'#4A2A18', liquid2:'#24130A', glow:[220,140,80,.3] },
    { bg:'#EADAC2', bg2:'#DABD95', body:'#2F1C12', body2:'#24150D', bottom:'#1C110A', grounds:'#100905', accent:'#9A4026', crema:'#BD8447', liquid:'#2A170D', liquid2:'#120A05', glow:[200,110,60,.26] },
  ];
  const ROASTS = [
    { name:'Light', desc:'Tea-like and bright. The farm speaks loudest — florals and stone fruit.', temp:'198°C', brew:'Pour-over', m:[92,60,30,10] },
    { name:'Medium-light', desc:'Sweet, balanced, still lively. Our house default for filter.', temp:'205°C', brew:'Pour-over or AeroPress', m:[72,78,48,22] },
    { name:'Medium', desc:'Round and caramel-sweet. Fruit softens into brown sugar and nuts.', temp:'212°C', brew:'Batch brew or moka pot', m:[52,88,64,38] },
    { name:'Medium-dark', desc:'Cocoa-forward with a syrupy body. Made for the phin and milk.', temp:'220°C', brew:'Phin, with condensed milk', m:[30,70,84,60] },
    { name:'Espresso', desc:'Dense, bittersweet, smoky edges. Pulls a thick crema.', temp:'228°C', brew:'Espresso or cà phê sữa đá', m:[14,50,96,82] },
  ];
  const KEYS = { bg:'--bg', bg2:'--bg-2', body:'--body', body2:'--body-2', bottom:'--bottom', grounds:'--grounds', accent:'--accent', crema:'--crema', liquid:'--liquid', liquid2:'--liquid-2' };
  const hex = h => [1,3,5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const rgb = c => `rgb(${c.map(Math.round).join(',')})`;
  const roastImgs = $$('#roastPhotos img');
  let roast = 25;

  function applyRoast(v) {
    roast = v;
    const pos = v / 25, i = Math.min(3, Math.floor(pos)), t = pos - i;
    const A = PALETTES[i], B = PALETTES[i + 1];
    for (const k in KEYS) root.style.setProperty(KEYS[k], rgb(mix(hex(A[k]), hex(B[k]), t)));
    const g = mix(A.glow, B.glow, t);
    root.style.setProperty('--glow', `rgba(${g.slice(0,3).map(Math.round).join(',')},${g[3].toFixed(2)})`);
    // real bean photos cross-dissolve with the slider
    roastImgs.forEach((img, j) => { img.style.opacity = clamp(1 - Math.abs(pos - j)); if (Math.abs(pos - j) < 1.2) img.loading = 'eager'; });
    const idx = Math.round(pos), R = ROASTS[idx];
    $('#roastNum').textContent = String(idx + 1).padStart(2, '0');
    $('#roastName').textContent = R.name; $('#roastCap').textContent = R.name;
    $('#roastDesc').textContent = R.desc; $('#roastTemp').textContent = R.temp; $('#roastBrew').textContent = R.brew;
    $('#miniRoast').textContent = R.name;
    ['mAcid','mSweet','mBody','mBitter'].forEach((id, j) => $('#' + id).style.width = R.m[j] + '%');
    $$('.roast-scale button').forEach(b => b.classList.toggle('is-on', +b.dataset.stop === idx * 25));
    const sl = $('#roastSlider'); sl.value = v; sl.setAttribute('aria-valuetext', R.name);
    updateWheelHeat();
  }
  const slider = $('#roastSlider');
  slider.addEventListener('input', e => applyRoast(+e.target.value));
  slider.addEventListener('change', e => tweenRoast(Math.round(+e.target.value / 25) * 25));
  function tweenRoast(to) {
    if (!hasGsap || reduce) return applyRoast(to);
    const o = { v: roast };
    gsap.to(o, { v: to, duration: .9, ease: 'power3.out', onUpdate: () => applyRoast(o.v) });
  }
  $$('.roast-scale button').forEach(b => b.addEventListener('click', () => tweenRoast(+b.dataset.stop)));

  /* ================= PRODUCTS ================= */
  const PRODUCTS = {
    dalat:   { name:'Đà Lạt Highland', grower:'the K’Ho family of Cầu Đất', region:'Cầu Đất, Lâm Đồng', roast:1, price:22, notes:'Jasmine · white peach · cane sugar', process:'Washed', alt:'1,500 m', stamp:'Farmer’s pick' },
    sonla:   { name:'Sơn La Mountain', grower:'the Thái co-op of Chiềng Ban', region:'Chiềng Ban, Sơn La', roast:3, price:21, notes:'Plum · brown sugar · cacao nib', process:'Natural', alt:'1,200 m' },
    khesanh: { name:'Khe Sanh Heritage', grower:'the Vân Kiều hill farmers', region:'Khe Sanh, Quảng Trị', roast:2, price:20, notes:'Caramel · red apple · almond', process:'Washed', alt:'600 m' },
    bmt:     { name:'Fine Robusta', grower:'H’Linh Niê & family', region:'Buôn Ma Thuột, Đắk Lắk', roast:4, price:19, notes:'Dark chocolate · tamarind · toasted rice', process:'Honey', alt:'550 m', stamp:'Phin favourite' },
  };
  Object.keys(PRODUCTS).forEach(k => PRODUCTS[k].img = `${IMG}bag-${k}.webp`);
  const EXTRAS = {
    phin:   { name:'Stainless phin filter', price:14, img:`${IMG}poster-phin.jpg`, sub:'Brew gear' },
    flight: { name:'Tasting flight · 4×50 g', price:24, img:`${IMG}roast-3.webp`, sub:'All four lots' },
    cup:    { name:'“Crema” ceramic cup', price:28, img:`${IMG}pour-full.jpg`, sub:'Hand-thrown, 180 ml' },
  };

  $('#bags').innerHTML = ['dalat','sonla','khesanh','bmt'].map(k => {
    const p = PRODUCTS[k];
    return `<article class="bag-card tilt" data-key="${k}">
      <div class="bag-shot">${p.stamp ? `<span class="bag-stamp">${p.stamp}</span>` : ''}<img src="${p.img}" alt="Kraft bag of ${p.name}, label naming ${p.grower} as growers" loading="lazy"><span class="glare"></span></div>
      <div class="bag-info">
        <h4>${p.name}</h4><span class="grower">Grown by ${p.grower}</span>
        <p>${p.notes} · ${p.process} · ${p.alt}</p>
        <div class="bag-buy"><div><b>$${p.price}</b><small>or $${(p.price * .85).toFixed(2)} on Refill</small></div><button class="btn btn-small" data-add="${k}">Add to cup</button></div>
      </div>
    </article>`;
  }).join('');

  function bindTilt(el, max = 10) {
    if (reduce || matchMedia('(hover: none)').matches) return;
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.transition = 'transform .12s linear, box-shadow .4s';
      el.style.transform = `rotateY(${(x - .5) * max * 2}deg) rotateX(${(.5 - y) * max * 2}deg)`;
      el.style.setProperty('--gx', x * 100 + '%'); el.style.setProperty('--gy', y * 100 + '%');
    });
    el.addEventListener('pointerleave', () => { el.style.transition = ''; el.style.transform = ''; });
  }
  $$('.bag-card').forEach(c => bindTilt(c, 9));
  bindTilt($('.flagship-img'), 6);

  /* ================= ORIGIN ================= */
  const FARMS = [
    { name:'Sơn La', grower:'Grown by the Thái co-op of Chiềng Ban', story:'Limestone ridges in the far north-west, where Catimor replaced opium poppies in the 1990s. Long sun-drying on raised beds gives a jammy plum sweetness.', alt:'1,200 m', variety:'Catimor', proc:'Natural', harv:'Oct – Jan', notes:['Plum','Brown sugar','Cacao nib'], coords:'21.33° N · 103.90° E', key:'sonla', img:'cherries-branch.webp' },
    { name:'Khe Sanh', grower:'Grown by the Vân Kiều hill farmers', story:'Old French-era arabica on red basalt near the Lao border. A small, stubborn crop with an orchard-fruit lift and a soft caramel finish.', alt:'600 m', variety:'Arabica, Catuai', proc:'Washed', harv:'Oct – Dec', notes:['Caramel','Red apple','Almond'], coords:'16.63° N · 106.73° E', key:'khesanh', img:'ridges-forest.webp' },
    { name:'Buôn Ma Thuột', grower:'Grown by H’Linh Niê & family', story:'The coffee capital of Vietnam. We buy only hand-picked, honey-processed fine robusta — chocolate-dense, low in harshness, made for the phin.', alt:'550 m', variety:'Fine Robusta', proc:'Honey', harv:'Nov – Jan', notes:['Dark chocolate','Tamarind','Toasted rice'], coords:'12.67° N · 108.05° E', key:'bmt', img:'sorting.webp' },
    { name:'Đà Lạt · Cầu Đất', grower:'Grown by the K’Ho family of Cầu Đất', story:'Cool, misty ridges above the old French tea estates. Bourbon and Typica under pine shade ripen slowly — which is where the jasmine comes from.', alt:'1,500 m', variety:'Bourbon, Typica', proc:'Washed', harv:'Nov – Feb', notes:['Jasmine','White peach','Cane sugar'], coords:'11.85° N · 108.55° E', key:'dalat', img:'cherries.webp' },
  ];
  let farmIdx = 3;
  function showFarm(i) {
    if (i === farmIdx) return;
    farmIdx = i; const f = FARMS[i];
    $('#farmIndex').textContent = `0${i + 1} / 04`; $('#farmCoords').textContent = f.coords;
    $('#farmName').textContent = f.name; $('#farmGrower').textContent = f.grower; $('#farmStory').textContent = f.story;
    $('#farmAlt').textContent = f.alt; $('#farmVar').textContent = f.variety; $('#farmProc').textContent = f.proc; $('#farmHarv').textContent = f.harv;
    $('#farmNotes').innerHTML = f.notes.map(n => `<span>${n}</span>`).join('');
    $('#farmImg').src = IMG + f.img;
    $$('.pin').forEach(p => p.classList.toggle('is-active', +p.dataset.farm === i));
    $$('.farm-tabs button').forEach(b => b.classList.toggle('is-active', +b.dataset.farm === i));
    const body = $('.farm-body'); body.classList.remove('swap'); void body.offsetWidth; body.classList.add('swap');
  }
  $$('.pin, .farm-tabs button').forEach(el => el.addEventListener('click', () => showFarm(+el.dataset.farm)));
  $$('.pin').forEach(el => el.addEventListener('mouseenter', () => showFarm(+el.dataset.farm)));
  $('#farmBuy').addEventListener('click', () => addToCart(FARMS[farmIdx].key));

  /* ================= FLAVOUR WHEEL ================= */
  const WHEEL = [
    { cat:'Floral', color:'#E7B9A4', dark:true, aff:0, notes:[['Jasmine','Perfumed, tea-like lift on the nose.',['dalat']],['Orange blossom','Sweet citrus flower, very delicate.',['dalat','khesanh']],['Black tea','Clean, gently tannic finish.',['dalat']]] },
    { cat:'Fruity', color:'#D9825B', dark:false, aff:.15, notes:[['White peach','Juicy stone fruit, soft acidity.',['dalat']],['Plum','Dark, jammy — from natural drying.',['sonla']],['Red apple','Crisp orchard sweetness.',['khesanh']]] },
    { cat:'Sweet', color:'#E3B46C', dark:true, aff:.42, notes:[['Cane sugar','Light, clean sweetness.',['dalat']],['Caramel','Cooked sugar, round and buttery.',['khesanh','sonla']],['Brown sugar','Molasses-tinged warmth.',['sonla']]] },
    { cat:'Nutty', color:'#C29468', dark:true, aff:.58, notes:[['Almond','Marzipan-soft, gentle.',['khesanh']],['Toasted rice','Gạo rang — a classic Vietnamese note.',['bmt']],['Hazelnut','Praline-like, lingering.',['sonla','khesanh']]] },
    { cat:'Cocoa', color:'#8C5A3C', dark:false, aff:.8, notes:[['Milk chocolate','Smooth, creamy, easy.',['khesanh']],['Cacao nib','Dry, crunchy, faintly bitter.',['sonla']],['Dark chocolate','Dense 70% bar, long finish.',['bmt']]] },
    { cat:'Roasty', color:'#5A3624', dark:false, aff:1, notes:[['Tamarind','Tangy-sweet, dark fruit edge.',['bmt']],['Molasses','Thick, bittersweet syrup.',['bmt']],['Cedar','Woody, smoky aromatics.',['bmt']]] },
  ];
  const svgNS = 'http://www.w3.org/2000/svg', wheel = $('#wheel');
  const polar = (r, a) => [r * Math.sin(a * Math.PI / 180), -r * Math.cos(a * Math.PI / 180)];
  function arc(r0, r1, a0, a1) {
    const [x0, y0] = polar(r1, a0), [x1, y1] = polar(r1, a1), [x2, y2] = polar(r0, a1), [x3, y3] = polar(r0, a0);
    return `M${x0} ${y0} A${r1} ${r1} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${r0} ${r0} 0 0 0 ${x3} ${y3}Z`;
  }
  const lighten = (h, t) => rgb(mix(hex(h), [255, 246, 234], t));
  const el = (tag, attrs, parent) => { const n = document.createElementNS(svgNS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); parent && parent.appendChild(n); return n; };
  const segs = [];
  WHEEL.forEach((c, ci) => {
    const a0 = ci * 60, g = el('g', { class: 'wcat' }, wheel);
    const cs = el('path', { d: arc(74, 128, a0 + .6, a0 + 59.4), fill: c.color, class: 'seg' }, g); segs.push({ node: cs, ci });
    const mid = a0 + 30, [cx, cy] = polar(101, mid), crot = (mid > 90 && mid < 270) ? mid + 180 : mid;
    const ct = el('text', { x: cx, y: cy, class: 'wlabel cat', 'text-anchor': 'middle', 'dominant-baseline': 'middle', transform: `rotate(${crot} ${cx} ${cy})`, style: `fill:${c.dark ? '#2A180F' : '#FFF6EA'}` }, g); ct.textContent = c.cat;
    c.notes.forEach((n, ni) => {
      const b0 = a0 + ni * 20;
      const s = el('path', { d: arc(131, 204, b0 + .5, b0 + 19.5), fill: lighten(c.color, .25 + ni * .12), class: 'seg' }, g); segs.push({ node: s, ci, ni });
      const m = b0 + 10, [x, y] = polar(167, m), rot = m > 180 ? m + 90 : m - 90;
      const t = el('text', { x, y, class: 'wlabel', 'text-anchor': 'middle', 'dominant-baseline': 'middle', transform: `rotate(${rot} ${x} ${y})` }, g); t.textContent = n[0];
    });
  });
  function showNote(ci, ni) {
    const c = WHEEL[ci];
    segs.forEach(s => s.node.classList.toggle('is-hover', s.ci === ci && s.ni === ni));
    let matches;
    if (ni === undefined) { $('#wcCat').textContent = 'Family'; $('#wcNote').textContent = c.cat; $('#wcDesc').textContent = c.notes.map(n => n[0]).join(' · '); matches = [...new Set(c.notes.flatMap(n => n[2]))]; }
    else { const n = c.notes[ni]; $('#wcCat').textContent = c.cat; $('#wcNote').textContent = n[0]; $('#wcDesc').textContent = n[1]; matches = n[2]; }
    $('#tasteList').innerHTML = matches.map(k => { const p = PRODUCTS[k];
      return `<div class="taste-item"><img src="${p.img}" alt=""><div><b>${p.name}</b><small>${p.notes}</small></div><button data-add="${k}">Add · $${p.price}</button></div>`; }).join('');
  }
  segs.forEach(s => { s.node.addEventListener('mouseenter', () => showNote(s.ci, s.ni)); s.node.addEventListener('click', () => showNote(s.ci, s.ni)); });
  function updateWheelHeat() {
    const r = roast / 100;
    segs.forEach(s => { const d = Math.abs(WHEEL[s.ci].aff - r); s.node.classList.toggle('hot', d < .22); s.node.classList.toggle('dim', d > .45); });
  }

  /* ================= VIDEO: lazy load + scroll scrub ================= */
  const mobile = matchMedia('(max-width: 700px)').matches;
  function loadVideo(v) {
    if (v.dataset.loaded) return; v.dataset.loaded = 1;
    v.src = (mobile && v.dataset.srcMobile) || v.dataset.src; v.load();
  }
  const sectionProgress = sec => { const r = sec.getBoundingClientRect(), total = r.height - innerHeight; return total > 0 ? clamp(-r.top / total) : clamp((innerHeight - r.top) / (innerHeight + r.height)); };
  function scrub(video, section, onP) {
    let active = false, cur = 0, raf = 0;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { loadVideo(video); active = true; if (!raf) raf = requestAnimationFrame(tick); } else active = false;
    }), { rootMargin: '600px 0px' });
    io.observe(section);
    // iOS needs a play/pause before seeking renders frames
    video.addEventListener('loadeddata', () => { const p = video.play(); if (p) p.then(() => video.pause()).catch(() => {}); }, { once: true });
    function tick() {
      raf = 0; if (!active) return;
      const p = sectionProgress(section); onP && onP(p);
      if (video.readyState >= 1 && video.duration) {
        const target = p * (video.duration - .06);
        cur += (target - cur) * (reduce ? 1 : .16);
        if (Math.abs(video.currentTime - cur) > .015 && !video.seeking) video.currentTime = cur;
      }
      raf = requestAnimationFrame(tick);
    }
  }
  // hero pour
  const pourStages = $$('.pm-stages li'), pourLabels = ['The first drop', 'Crema forms', 'Body builds', 'A full cup'];
  let lastStage = -1;
  scrub($('#pourVideo'), $('#pour'), p => {
    $('#pourPct').textContent = Math.round(p * 100);
    $('#pourBar').style.width = p * 100 + '%';
    const st = Math.min(3, Math.floor(p * 4));
    if (st !== lastStage) { lastStage = st; pourStages.forEach((li, i) => li.classList.toggle('is-on', i <= st)); $('#pourLabel').textContent = pourLabels[st]; }
    $('.scroll-cue').style.opacity = p > .04 ? 0 : 1;
  });
  loadVideo($('#pourVideo'));
  // brew phin
  const steps = $$('#brewSteps li');
  if (!matchMedia('(max-width: 900px)').matches) {
    scrub($('#phinVideo'), $('#brew'), p => {
      const st = Math.min(3, Math.floor(p * 4.2));
      steps.forEach((li, i) => { li.classList.toggle('is-on', i === st); li.classList.toggle('is-done', i < st); });
      const secs = Math.round(p * 270); $('#phinTime').textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
      $('#phinBar').style.width = p * 100 + '%';
    });
  } else {
    // on phones the phin plays as a loop; no pinned scrub
    const v = $('#phinVideo'); v.loop = true;
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { loadVideo(v); v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '200px 0px' }).observe(v);
    $('#phinTime').textContent = '4:00';
    $('#phinBar').style.width = '100%';
  }
  // crema band: ambient loop while visible
  const cv = $('#cremaVideo');
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { loadVideo(cv); if (!reduce) cv.play().catch(() => {}); } else cv.pause(); }), { rootMargin: '200px 0px' }).observe(cv);

  /* ================= PAGE CUP + NAV ================= */
  const railLiquid = $('#railLiquid'), railPct = $('#railPct'), railLayer = $('#railLayer'), nav = $('#nav');
  const layers = $$('[data-layer]');
  let lastY = 0, ticking = false;
  function onScroll() {
    const y = scrollY, max = root.scrollHeight - innerHeight, p = clamp(y / max);
    railLiquid.style.height = (p * 100).toFixed(1) + '%';
    railPct.textContent = Math.round(p * 100) + '%';
    const mid = innerHeight * .5;
    let cur = layers[0], navSec = null;
    for (const l of layers) {
      const r = l.getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) cur = l;
      if (r.top <= 40 && r.bottom > 40) navSec = l;
    }
    railLayer.textContent = cur.dataset.layer;
    document.body.classList.toggle('on-light', !cur.hasAttribute('data-dark') && !(cur.classList.contains('origin') && $('.ridges').getBoundingClientRect().bottom > mid));
    nav.classList.toggle('is-dark', !navSec || navSec.hasAttribute('data-dark') || $('.ridges').getBoundingClientRect().bottom > 60 && $('.ridges').getBoundingClientRect().top < 60);
    nav.classList.toggle('is-hidden', y > lastY + 2 && y > 600 && !document.body.classList.contains('cart-open'));
    if (y < lastY - 2) nav.classList.remove('is-hidden');
    lastY = y; ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  addEventListener('resize', onScroll);

  /* ================= GSAP MOTION ================= */
  if (hasGsap && !reduce) {
    gsap.from('.hero-title .line > span', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: .12, delay: .15 });
    gsap.from('.pour .eyebrow, .pour .lead, .hero-ctas, .pour-meter', { y: 24, opacity: 0, duration: .9, stagger: .08, delay: .5, ease: 'power3.out' });
    gsap.to('.pour-copy', { opacity: 0, y: -40, ease: 'none', scrollTrigger: { trigger: '#pour', start: '62% top', end: '92% top', scrub: true } });
    gsap.fromTo('.ridges-img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.ridges', start: 'top bottom', end: 'bottom top', scrub: true } });
    const reveal = sel => $$(sel).forEach(n => gsap.from(n, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 88%' } }));
    reveal('.ridges-copy > *'); reveal('.section-head'); reveal('.roast-console'); reveal('.refill'); reveal('.flagship-copy'); reveal('.crema-copy');
    gsap.from('.map-card', { x: -50, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.origin-grid', start: 'top 82%' } });
    gsap.from('.farm-card', { x: 50, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.origin-grid', start: 'top 82%' } });
    gsap.from('.pin', { scale: 0, duration: .6, ease: 'back.out(2)', stagger: .15, scrollTrigger: { trigger: '.map-card', start: 'top 70%' } });
    $$('.ps').forEach((f, i) => gsap.from(f, { y: 70, opacity: 0, duration: 1.1, ease: 'power3.out', delay: (i % 2) * .1, scrollTrigger: { trigger: f, start: 'top 90%' } }));
    gsap.from('.flagship-img', { y: 60, opacity: 0, rotate: -3, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.flagship', start: 'top 80%' } });
    gsap.from('.bag-card', { y: 80, opacity: 0, rotateX: -14, stagger: .1, duration: 1.1, ease: 'power3.out', clearProps: 'transform', scrollTrigger: { trigger: '.bags', start: 'top 85%' } });
    gsap.from('.pack', { y: 40, opacity: 0, stagger: .1, duration: .9, scrollTrigger: { trigger: '.pack-strip', start: 'top 90%' } });
    gsap.from('.wheel .wcat', { scale: .6, opacity: 0, rotate: -40, svgOrigin: '0 0', stagger: .08, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.wheel-wrap', start: 'top 80%' } });
    gsap.from('.reviews figure', { y: 30, opacity: 0, stagger: .12, duration: .8, scrollTrigger: { trigger: '.reviews', start: 'top 90%' } });
  }

  /* ================= REFILL ================= */
  let weeks = 3, bags = 1;
  const refillPrice = () => ({ was: 22 * bags, now: 22 * bags * .85 });
  function renderRefill() { const r = refillPrice(); $('#refillWas').textContent = money(r.was); $('#refillNow').textContent = money(r.now); }
  $$('.seg').forEach(seg => seg.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', seg).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
    if (b.dataset.weeks) weeks = +b.dataset.weeks; if (b.dataset.bags) bags = +b.dataset.bags;
    renderRefill();
  }));
  renderRefill();
  $('#refillAdd').addEventListener('click', () => {
    cart = cart.filter(i => i.key !== 'refill');
    cart.push({ key: 'refill', qty: 1, custom: { name: `Refill · every ${weeks} wks`, sub: `${bags} bag${bags > 1 ? 's' : ''} · 15% off · free shipping`, price: refillPrice().now, img: `${IMG}bag-hand.webp` } });
    renderCart(); openCart(); toast('Refill added — fresh roast every ' + weeks + ' weeks');
  });

  /* ================= CART ================= */
  let cart = [];
  const FREE_SHIP = 50, FREE_PHIN = 75;
  const info = key => PRODUCTS[key]
    ? { name: PRODUCTS[key].name, sub: `${PRODUCTS[key].region} · 250 g`, price: PRODUCTS[key].price, img: PRODUCTS[key].img }
    : { name: EXTRAS[key].name, sub: EXTRAS[key].sub, price: EXTRAS[key].price, img: EXTRAS[key].img };
  const lineInfo = i => i.custom || info(i.key);
  const subtotal = () => cart.reduce((s, i) => s + lineInfo(i).price * i.qty, 0);
  function addToCart(key, silent) {
    const it = cart.find(i => i.key === key); it ? it.qty++ : cart.push({ key, qty: 1 });
    renderCart();
    const c = $('#cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    if (!silent) openCart();
  }
  function renderCart() {
    const body = $('#cartBody'), count = cart.reduce((s, i) => s + i.qty, 0);
    $('#cartCount').textContent = count;
    body.innerHTML = !cart.length
      ? `<div class="cart-empty"><img src="${IMG}poster-pour.jpg" alt=""><p>Your cup is empty — let’s fill it.</p><a href="#shop" class="btn btn-small btn-primary" data-close>Shop the lots</a></div>`
      : cart.map((i, idx) => { const f = lineInfo(i);
          return `<div class="citem"><img class="cthumb" src="${f.img}" alt="">
            <div><h5>${f.name}</h5><small>${f.sub}</small>${i.key === 'refill' ? '' : `<div class="qty"><button data-dec="${idx}" aria-label="Decrease">−</button><span>${i.qty}</span><button data-inc="${idx}" aria-label="Increase">+</button></div>`}</div>
            <div class="citem-r"><b>${money(f.price * i.qty)}</b><button data-rm="${idx}">Remove</button></div></div>`; }).join('');
    const sub = subtotal() + ($('#giftWrap').checked && cart.length ? 4 : 0);
    $('#cartTotal').textContent = money(sub);
    $('#shipFill').style.width = Math.min(100, sub / FREE_PHIN * 100) + '%';
    const hasRefill = cart.some(i => i.key === 'refill');
    $('#shipMsg').innerHTML =
      hasRefill && sub < FREE_SHIP ? `Refill unlocks <b>free shipping</b> · <b>${money(FREE_PHIN - sub)}</b> to a free phin`
      : sub < FREE_SHIP ? `You’re <b>${money(FREE_SHIP - sub)}</b> from free shipping`
      : sub < FREE_PHIN ? `Free shipping unlocked ✓ · <b>${money(FREE_PHIN - sub)}</b> to a free phin filter`
      : `<b>Free shipping + a free phin filter</b> are in your cup ✓`;
    $('#cartSub').textContent = count ? `${count} item${count > 1 ? 's' : ''} · roasted to order this week` : 'Roasted to order this week';
    const ups = Object.keys(EXTRAS).filter(k => !cart.some(i => i.key === k));
    const lot = ['dalat','bmt','sonla','khesanh'].find(k => !cart.some(i => i.key === k));
    if (lot) ups.splice(1, 0, lot);
    $('#upRail').innerHTML = ups.slice(0, 4).map(k => { const f = info(k);
      return `<div class="up"><img src="${f.img}" alt=""><div><b>${f.name}</b><small>${PRODUCTS[k] ? f.sub.split(',')[0] : f.sub} · ${money(f.price)}</small></div><button data-up="${k}">+ Add to cup</button></div>`; }).join('');
    $('.cart-upsell').style.display = ups.length ? '' : 'none';
  }
  $('#cart').addEventListener('click', e => {
    const t = e.target;
    if (t.dataset.inc) { cart[+t.dataset.inc].qty++; renderCart(); }
    else if (t.dataset.dec) { const it = cart[+t.dataset.dec]; if (!--it.qty) cart.splice(+t.dataset.dec, 1); renderCart(); }
    else if (t.dataset.rm) { cart.splice(+t.dataset.rm, 1); renderCart(); }
    else if (t.dataset.up) { addToCart(t.dataset.up, true); toast(info(t.dataset.up).name + ' added'); }
    else if (t.closest('[data-close]')) closeCart();
  });
  $('#giftWrap').addEventListener('change', renderCart);
  document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b && !b.closest('#cart')) addToCart(b.dataset.add); });
  function openCart() { document.body.classList.add('cart-open'); $('#cart').setAttribute('aria-hidden', 'false'); $('#cartClose').focus({ preventScroll: true }); }
  function closeCart() { document.body.classList.remove('cart-open'); $('#cart').setAttribute('aria-hidden', 'true'); }
  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  $('#cartScrim').addEventListener('click', closeCart);
  addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
  $('#checkout').addEventListener('click', () => toast(cart.length ? 'Demo checkout — this is a design preview ☕' : 'Add a coffee first'));
  let tt;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2400); }

  /* ================= INIT ================= */
  applyRoast(25);
  showNote(0, 0);
  renderCart();
  onScroll();
})();
