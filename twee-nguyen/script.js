/* Twee Nguyen Coffee — one cup, filling as you scroll */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';
  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  const money = n => '$' + n.toFixed(2);

  /* ================= ROAST ENGINE ================= */
  const PALETTES = [
    { bg:'#FCF4E6', bg2:'#F5E3C6', body:'#9A5E36', body2:'#7A4628', bottom:'#4C2B19', grounds:'#24150D', accent:'#D2703F', crema:'#E6BC7A', liquid:'#B07A48', liquid2:'#6E4426', glow:[255,214,140,.48] },
    { bg:'#FBF0DF', bg2:'#F1DCBC', body:'#85502F', body2:'#683B22', bottom:'#422616', grounds:'#20130B', accent:'#C4643A', crema:'#DDAE6C', liquid:'#8E5A34', liquid2:'#4E2D18', glow:[255,196,120,.4] },
    { bg:'#F7EAD6', bg2:'#EBD3B0', body:'#6E4127', body2:'#55311C', bottom:'#382013', grounds:'#1C110A', accent:'#B65634', crema:'#D39E5E', liquid:'#6E4126', liquid2:'#3A2012', glow:[240,170,100,.34] },
    { bg:'#F1E2CC', bg2:'#E3C8A3', body:'#4F2E1C', body2:'#3C2215', bottom:'#2B190F', grounds:'#170D07', accent:'#A64A2C', crema:'#C98F52', liquid:'#4A2A18', liquid2:'#24130A', glow:[220,140,80,.3] },
    { bg:'#EADAC2', bg2:'#DABD95', body:'#2F1C12', body2:'#24150D', bottom:'#1C110A', grounds:'#100905', accent:'#9A4026', crema:'#BD8447', liquid:'#2A170D', liquid2:'#120A05', glow:[200,110,60,.26] },
  ];
  const ROASTS = [
    { name:'Light', desc:'Tea-like and bright. The farm speaks loudest — florals and stone fruit.', temp:'198°C', brew:'Best as pour-over', m:[92,60,30,10] },
    { name:'Medium-light', desc:'Sweet, balanced, still lively. Our house default for filter.', temp:'205°C', brew:'Pour-over or AeroPress', m:[72,78,48,22] },
    { name:'Medium', desc:'Round and caramel-sweet. Fruit softens into brown sugar and nuts.', temp:'212°C', brew:'Batch brew or moka pot', m:[52,88,64,38] },
    { name:'Medium-dark', desc:'Cocoa-forward with a syrupy body. Made for the phin and milk.', temp:'220°C', brew:'Phin, with condensed milk', m:[30,70,84,60] },
    { name:'Espresso', desc:'Dense, bittersweet, smoky edges. Pulls a thick crema.', temp:'228°C', brew:'Espresso or cà phê sữa đá', m:[14,50,96,82] },
  ];
  const KEYS = ['bg','bg2','body','body2','bottom','grounds','accent','crema','liquid','liquid2'];
  const VAR = { bg:'--bg', bg2:'--bg-2', body:'--body', body2:'--body-2', bottom:'--bottom', grounds:'--grounds', accent:'--accent', crema:'--crema', liquid:'--liquid', liquid2:'--liquid-2' };
  const hex = h => [1,3,5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const rgb = c => `rgb(${c.map(Math.round).join(',')})`;
  let roast = 25; // 0..100

  function applyRoast(v) {
    roast = v;
    const pos = v / 25, i = Math.min(3, Math.floor(pos)), t = pos - i;
    const A = PALETTES[i], B = PALETTES[i + 1];
    KEYS.forEach(k => root.style.setProperty(VAR[k], rgb(mix(hex(A[k]), hex(B[k]), t))));
    const g = mix(A.glow, B.glow, t);
    root.style.setProperty('--glow', `rgba(${g.slice(0,3).map(Math.round).join(',')},${g[3].toFixed(2)})`);
    const idx = Math.round(pos), R = ROASTS[idx];
    $('#roastNum').textContent = String(idx + 1).padStart(2, '0');
    $('#roastName').textContent = R.name;
    $('#roastDesc').textContent = R.desc;
    $('#roastTemp').textContent = R.temp;
    $('#roastBrew').textContent = R.brew;
    $('#miniRoast').textContent = R.name;
    ['mAcid','mSweet','mBody','mBitter'].forEach((id, j) => $('#' + id).style.width = R.m[j] + '%');
    $$('.roast-scale button').forEach(b => b.classList.toggle('is-on', +b.dataset.stop === idx * 25));
    const sl = $('#roastSlider'); sl.value = v; sl.setAttribute('aria-valuetext', R.name);
    updateWheelHeat();
  }
  const slider = $('#roastSlider');
  slider.addEventListener('input', e => applyRoast(+e.target.value));
  slider.addEventListener('change', e => { const snap = Math.round(+e.target.value / 25) * 25; tweenRoast(snap); });
  function tweenRoast(to) {
    if (!hasGsap || reduce) return applyRoast(to);
    const o = { v: roast };
    gsap.to(o, { v: to, duration: .9, ease: 'power3.out', onUpdate: () => applyRoast(o.v) });
  }
  $$('.roast-scale button').forEach(b => b.addEventListener('click', () => tweenRoast(+b.dataset.stop)));

  /* ================= PRODUCTS ================= */
  const VN_PATH = 'M24 48 L44 34 L60 32 L80 40 L100 32 L132 28 L152 12 L180 26 L200 28 L212 48 L236 64 L260 82 L236 96 L220 108 L204 132 L184 148 L176 164 L168 188 L188 208 L200 224 L224 256 L248 280 L268 300 L292 332 L300 360 L308 384 L312 428 L308 472 L292 492 L264 508 L228 528 L208 548 L192 564 L180 572 L148 600 L132 600 L134 560 L120 528 L144 508 L180 496 L196 476 L220 468 L240 452 L244 408 L240 360 L244 328 L228 304 L204 284 L188 260 L172 240 L140 204 L116 188 L100 172 L120 152 L104 144 L68 120 L56 104 L48 80 L36 68 L24 48Z';
  const PRODUCTS = {
    dalat:   { name:'Đà Lạt Highland', short:'ĐL', region:'Cầu Đất, Lâm Đồng', lot:'Lot 04', roast:1, price:22, notes:'Jasmine · white peach · cane sugar', process:'Washed', alt:'1,500 m', xy:[282,470], stamp:'Farmer’s<br>pick' },
    sonla:   { name:'Sơn La Mountain', short:'SL', region:'Sơn La province', lot:'Lot 01', roast:3, price:21, notes:'Plum · brown sugar · cacao nib', process:'Natural', alt:'1,200 m', xy:[96,91] },
    khesanh: { name:'Khe Sanh Heritage', short:'KS', region:'Khe Sanh, Quảng Trị', lot:'Lot 02', roast:2, price:20, notes:'Caramel · red apple · almond', process:'Washed', alt:'600 m', xy:[209,279] },
    bmt:     { name:'Fine Robusta', short:'FR', region:'Buôn Ma Thuột, Đắk Lắk', lot:'Lot 03', roast:4, price:19, notes:'Dark chocolate · tamarind · toasted rice', process:'Honey', alt:'550 m', xy:[262,437], stamp:'Phin<br>favourite' },
  };
  const EXTRAS = {
    phin:   { name:'Stainless phin filter', price:14, icon:'☕', sub:'Brew gear' },
    flight: { name:'Tasting flight · 4×50 g', price:24, icon:'🫘', sub:'All four lots' },
    cup:    { name:'“Crema” ceramic cup', price:28, icon:'🍵', sub:'Hand-thrown, 180 ml' },
    clip:   { name:'Brass bag clip & scoop', price:9, icon:'🥄', sub:'Keeps it fresh' },
  };

  const labels = $('#labels');
  labels.innerHTML = ['dalat','sonla','khesanh','bmt'].map(k => {
    const p = PRODUCTS[k];
    return `<article class="label-card tilt" data-key="${k}">
      <div class="glare"></div>
      ${p.stamp ? `<div class="label-stamp">${p.stamp}</div>` : ''}
      <div class="label-inner">
        <span class="lot">${p.lot} · Twee Nguyen</span>
        <h4>${p.name}</h4>
        <span class="region">${p.region}</span>
        <svg class="label-mini-map" viewBox="0 0 340 620" aria-hidden="true"><path d="${VN_PATH}" fill="rgba(217,168,103,.35)" stroke="currentColor" stroke-width="12" stroke-linejoin="round" filter="url(#rough-strong)"/><circle cx="${p.xy[0]}" cy="${p.xy[1]}" r="30" fill="var(--accent)"/></svg>
        <div class="roast-dots" title="Roast ${p.roast} of 5">${[1,2,3,4,5].map(n => `<i class="${n <= p.roast ? 'on' : ''}"></i>`).join('')}</div>
        <p class="label-notes">${p.notes}</p>
        <div class="label-meta"><span>${p.process}</span><span>${p.alt}</span><span>250 g</span></div>
      </div>
      <div class="label-buy"><div><b>$${p.price}</b><small>or $${(p.price * .85).toFixed(2)} on Refill</small></div><button class="btn btn-small" data-add="${k}">Add to cup</button></div>
    </article>`;
  }).join('');

  /* tilt on cursor */
  function bindTilt(el, max = 12) {
    if (reduce || matchMedia('(hover: none)').matches) return;
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.transition = 'transform .12s linear, box-shadow .4s';
      el.style.transform = `rotateY(${(x - .5) * max * 2}deg) rotateX(${(.5 - y) * max * 2}deg) translateZ(0)`;
      el.style.setProperty('--gx', x * 100 + '%'); el.style.setProperty('--gy', y * 100 + '%');
    });
    el.addEventListener('pointerleave', () => { el.style.transition = ''; el.style.transform = ''; });
  }
  $$('.label-card').forEach(c => bindTilt(c, 11));
  $$('.pack').forEach(c => { c.parentElement.style.perspective = '1000px'; bindTilt(c, 6); });

  /* ================= ORIGIN MAP ================= */
  const FARMS = [
    { name:'Sơn La', grower:'Grown by the Thái co-op of Chiềng Ban', story:'Limestone ridges in the far north-west, where Catimor was planted to replace opium in the 1990s. Long sun-drying on raised beds gives a jammy plum sweetness.', alt:'1,200 m', variety:'Catimor', proc:'Natural', harv:'Oct – Jan', notes:['Plum','Brown sugar','Cacao nib'], coords:'21.33° N · 103.90° E', key:'sonla' },
    { name:'Khe Sanh', grower:'Grown by the Vân Kiều hill farmers', story:'Old French-era arabica planted on red basalt near the Lao border. A small, stubborn crop with an orchard-fruit lift and soft caramel finish.', alt:'600 m', variety:'Arabica, Catuai', proc:'Washed', harv:'Oct – Dec', notes:['Caramel','Red apple','Almond'], coords:'16.63° N · 106.73° E', key:'khesanh' },
    { name:'Buôn Ma Thuột', grower:'Grown by the Ê Đê family farm of H’Linh', story:'The coffee capital of Vietnam. We buy only hand-picked, honey-processed fine robusta — chocolate-dense, low in harshness, made for the phin.', alt:'550 m', variety:'Fine Robusta', proc:'Honey', harv:'Nov – Jan', notes:['Dark chocolate','Tamarind','Toasted rice'], coords:'12.67° N · 108.05° E', key:'bmt' },
    { name:'Đà Lạt · Cầu Đất', grower:'Grown by the K’Ho family co-op', story:'Cool, misty ridges above the old French tea estates. Bourbon and Typica trees under pine shade ripen slowly — which is where the jasmine comes from.', alt:'1,500 m', variety:'Bourbon, Typica', proc:'Washed', harv:'Nov – Feb', notes:['Jasmine','White peach','Cane sugar'], coords:'11.85° N · 108.55° E', key:'dalat' },
  ];
  let farmIdx = 3;
  function showFarm(i) {
    farmIdx = i; const f = FARMS[i];
    $('#farmIndex').textContent = `0${i + 1} / 04`;
    $('#farmCoords').textContent = f.coords;
    $('#farmName').textContent = f.name;
    $('#farmGrower').textContent = f.grower;
    $('#farmStory').textContent = f.story;
    $('#farmAlt').textContent = f.alt; $('#farmVar').textContent = f.variety;
    $('#farmProc').textContent = f.proc; $('#farmHarv').textContent = f.harv;
    $('#farmNotes').innerHTML = f.notes.map(n => `<span>${n}</span>`).join('');
    $$('.pin').forEach(p => p.classList.toggle('is-active', +p.dataset.farm === i));
    $$('.farm-tabs button').forEach(b => b.classList.toggle('is-active', +b.dataset.farm === i));
    const card = $('#farmCard'); card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
  }
  $$('.pin, .farm-tabs button').forEach(el => {
    el.addEventListener('click', () => showFarm(+el.dataset.farm));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showFarm(+el.dataset.farm); } });
  });
  $$('.pin').forEach(el => el.addEventListener('mouseenter', () => showFarm(+el.dataset.farm)));
  $('#farmBuy').addEventListener('click', () => addToCart(FARMS[farmIdx].key));

  /* ================= FLAVOUR WHEEL ================= */
  const WHEEL = [
    { cat:'Floral', color:'#E7B9A4', dark:true, aff:0, notes:[
      ['Jasmine','Perfumed, tea-like lift on the nose.',['dalat']],
      ['Orange blossom','Sweet citrus flower, very delicate.',['dalat','khesanh']],
      ['Black tea','Clean, gently tannic finish.',['dalat']] ]},
    { cat:'Fruity', color:'#D9825B', dark:false, aff:.15, notes:[
      ['White peach','Juicy stone fruit, soft acidity.',['dalat']],
      ['Plum','Dark, jammy — from natural drying.',['sonla']],
      ['Red apple','Crisp orchard sweetness.',['khesanh']] ]},
    { cat:'Sweet', color:'#E3B46C', dark:true, aff:.42, notes:[
      ['Cane sugar','Light, clean sweetness.',['dalat']],
      ['Caramel','Cooked sugar, round and buttery.',['khesanh','sonla']],
      ['Brown sugar','Molasses-tinged warmth.',['sonla']] ]},
    { cat:'Nutty', color:'#C29468', dark:true, aff:.58, notes:[
      ['Almond','Marzipan-soft, gentle.',['khesanh']],
      ['Toasted rice','Gạo rang — a classic Vietnamese note.',['bmt']],
      ['Hazelnut','Praline-like, lingering.',['sonla','khesanh']] ]},
    { cat:'Cocoa', color:'#8C5A3C', dark:false, aff:.8, notes:[
      ['Milk chocolate','Smooth, creamy, easy.',['khesanh']],
      ['Cacao nib','Dry, crunchy, faintly bitter.',['sonla']],
      ['Dark chocolate','Dense 70% bar, long finish.',['bmt']] ]},
    { cat:'Roasty', color:'#5A3624', dark:false, aff:1, notes:[
      ['Tamarind','Tangy-sweet, dark fruit edge.',['bmt']],
      ['Molasses','Thick, bittersweet syrup.',['bmt']],
      ['Cedar','Woody, smoky aromatics.',['bmt']] ]},
  ];
  const svgNS = 'http://www.w3.org/2000/svg';
  const wheel = $('#wheel');
  const polar = (r, a) => [r * Math.sin(a * Math.PI / 180), -r * Math.cos(a * Math.PI / 180)];
  function arc(r0, r1, a0, a1) {
    const [x0, y0] = polar(r1, a0), [x1, y1] = polar(r1, a1), [x2, y2] = polar(r0, a1), [x3, y3] = polar(r0, a0);
    const lg = a1 - a0 > 180 ? 1 : 0;
    return `M${x0} ${y0} A${r1} ${r1} 0 ${lg} 1 ${x1} ${y1} L${x2} ${y2} A${r0} ${r0} 0 ${lg} 0 ${x3} ${y3}Z`;
  }
  const lighten = (h, t) => rgb(mix(hex(h), [255, 246, 234], t));
  function el(tag, attrs, parent) { const n = document.createElementNS(svgNS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); parent && parent.appendChild(n); return n; }
  function textAt(parent, str, r, a, cls, fill) {
    const [x, y] = polar(r, a);
    let rot = a; if (a > 90 && a < 270) rot = a + 180;
    const t = el('text', { x, y, class: 'wlabel ' + cls, 'text-anchor': 'middle', 'dominant-baseline': 'middle', transform: `rotate(${rot} ${x} ${y})` }, parent);
    if (fill) t.setAttribute('style', 'fill:' + fill);
    t.textContent = str; return t;
  }
  const segs = [];
  WHEEL.forEach((c, ci) => {
    const a0 = ci * 60, g = el('g', { class: 'wcat' }, wheel);
    const catSeg = el('path', { d: arc(74, 128, a0 + .6, a0 + 59.4), fill: c.color, class: 'seg' }, g);
    catSeg.dataset.cat = ci; segs.push({ node: catSeg, ci });
    textAt(g, c.cat, 101, a0 + 30, 'cat', c.dark ? '#2A180F' : '#FFF6EA');
    c.notes.forEach((n, ni) => {
      const b0 = a0 + ni * 20;
      const s = el('path', { d: arc(131, 204, b0 + .5, b0 + 19.5), fill: lighten(c.color, .25 + ni * .12), class: 'seg' }, g);
      s.dataset.cat = ci; s.dataset.note = ni; segs.push({ node: s, ci, ni });
      // radial text
      const mid = b0 + 10, [x, y] = polar(167, mid);
      let rot = mid - 90; if (mid > 180) rot = mid + 90;
      const t = el('text', { x, y, class: 'wlabel', 'text-anchor': 'middle', 'dominant-baseline': 'middle', transform: `rotate(${rot} ${x} ${y})` }, g);
      t.textContent = n[0];
    });
  });
  function showNote(ci, ni) {
    const c = WHEEL[ci];
    segs.forEach(s => s.node.classList.toggle('is-hover', s.ci === ci && (ni === undefined ? s.ni === undefined : s.ni === ni)));
    let notes, matches;
    if (ni === undefined) {
      $('#wcCat').textContent = 'Family'; $('#wcNote').textContent = c.cat;
      $('#wcDesc').textContent = c.notes.map(n => n[0]).join(' · ');
      matches = [...new Set(c.notes.flatMap(n => n[2]))];
    } else {
      notes = c.notes[ni];
      $('#wcCat').textContent = c.cat; $('#wcNote').textContent = notes[0]; $('#wcDesc').textContent = notes[1];
      matches = notes[2];
    }
    $('#tasteList').innerHTML = matches.map(k => {
      const p = PRODUCTS[k];
      return `<div class="taste-item"><i style="background:${c.color}"></i><div><b>${p.name}</b><small>${p.notes}</small></div><button data-add="${k}">Add · $${p.price}</button></div>`;
    }).join('');
  }
  segs.forEach(s => {
    s.node.addEventListener('mouseenter', () => showNote(s.ci, s.ni));
    s.node.addEventListener('click', () => showNote(s.ci, s.ni));
  });
  function updateWheelHeat() {
    const r = roast / 100;
    segs.forEach(s => {
      const d = Math.abs(WHEEL[s.ci].aff - r);
      s.node.classList.toggle('hot', d < .22);
      s.node.classList.toggle('dim', d > .45);
    });
  }

  /* ================= SCROLL: THE CUP FILLS ================= */
  const railLiquid = $('#railLiquid'), railPct = $('#railPct'), railLayer = $('#railLayer');
  const heroLiquid = $('#heroLiquid'), nav = $('#nav');
  const layers = $$('[data-layer]');
  let lastY = 0, ticking = false;
  function onScroll() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    const p = Math.min(1, Math.max(0, y / max));
    railLiquid.style.height = (p * 100).toFixed(1) + '%';
    railPct.textContent = Math.round(p * 100) + '%';
    // hero cup: from a splash (8%) to full by ~65% of the page
    const fill = Math.min(1, .16 + p * 1.4);
    heroLiquid.setAttribute('transform', `translate(0 ${(330 - fill * 262).toFixed(1)})`);
    // which layer is under the middle
    const mid = innerHeight * .5;
    let current = layers[0];
    for (const l of layers) { const r = l.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) { current = l; break; } }
    railLayer.textContent = current.dataset.layer;
    const dark = !current.classList.contains('layer-aroma') && !current.classList.contains('layer-crema');
    document.body.classList.toggle('in-dark', dark);
    // nav: colour by what's under it, hide on fast scroll-down
    let navDark = false;
    for (const l of layers) { const r = l.getBoundingClientRect(); if (r.top <= 46 && r.bottom > 46) { navDark = !l.classList.contains('layer-aroma') && !l.classList.contains('layer-crema'); break; } }
    nav.classList.toggle('is-dark', navDark);
    nav.classList.toggle('is-hidden', y > lastY && y > 600 && !document.body.classList.contains('cart-open'));
    lastY = y; ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  addEventListener('resize', onScroll);

  /* ================= GSAP MOTION ================= */
  function setupDraw() {
    $$('.draw, .draw path').forEach(p => {
      if (p.tagName.toLowerCase() === 'g') return;
      const len = Math.ceil(p.getTotalLength ? p.getTotalLength() : 1500);
      p.style.setProperty('--len', len); p.classList.add('draw-ready');
    });
  }
  if (hasGsap && !reduce) {
    gsap.from('.hero-title .line > span', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: .12, delay: .1 });
    gsap.from('.hero .eyebrow, .hero .lead, .hero-ctas, .hero-proof', { y: 24, opacity: 0, duration: .9, stagger: .08, delay: .45, ease: 'power3.out' });
    gsap.from('.hero-cup', { y: 60, opacity: 0, rotate: -4, duration: 1.3, ease: 'power3.out', delay: .2 });

    setupDraw();
    const drawTargets = $$('.draw-ready');
    ScrollTrigger.create({ trigger: '.map-wrap', start: 'top 75%', once: true, onEnter: () => {
      gsap.to(drawTargets, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', stagger: .15 });
      gsap.from('.vn-land', { opacity: 0, duration: 1.4, delay: .6 });
      gsap.from('.pin', { scale: 0, transformOrigin: 'center', duration: .6, ease: 'back.out(2)', stagger: .18, delay: 1.2 });
      gsap.from('.mount path, .sea-hatch, .compass, .map-scribble, .city, .roastery', { opacity: 0, duration: .8, stagger: .1, delay: 1.4 });
      gsap.from('.route', { opacity: 0, duration: 1, delay: 2 });
    }});

    const reveal = (sel, opts = {}) => $$(sel).forEach(n => gsap.from(n, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', ...opts, scrollTrigger: { trigger: n, start: 'top 86%' } }));
    reveal('.section-head');
    reveal('.farm-card');
    reveal('.roast-console');
    reveal('.refill');
    gsap.from('.journey li', { y: 30, opacity: 0, stagger: .1, duration: .8, scrollTrigger: { trigger: '.journey', start: 'top 85%' } });
    gsap.from('.label-card', { y: 80, opacity: 0, rotateX: -18, stagger: .12, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.labels', start: 'top 82%' } });
    gsap.from('.pack', { y: 40, opacity: 0, stagger: .1, duration: .9, scrollTrigger: { trigger: '.pack-strip', start: 'top 88%' } });
    gsap.from('.wheel .wcat', { scale: .6, opacity: 0, rotate: -40, svgOrigin: '0 0', stagger: .08, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.wheel-wrap', start: 'top 80%' } });
    gsap.from('.brew-steps li', { x: -40, opacity: 0, stagger: .12, duration: .8, scrollTrigger: { trigger: '.brew-steps', start: 'top 82%' } });
    gsap.from('.reviews figure', { y: 30, opacity: 0, stagger: .12, duration: .8, scrollTrigger: { trigger: '.reviews', start: 'top 88%' } });
    // glass fills while you read the brew steps
    gsap.fromTo('.glass-coffee', { attr: { y: 330 } }, { attr: { y: 230 }, ease: 'none', scrollTrigger: { trigger: '.brew-grid', start: 'top 70%', end: 'bottom 40%', scrub: true } });
    // parallax on the hero cup
    gsap.to('.hero-cup-wrap', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* ================= REFILL ================= */
  let weeks = 3, bags = 1;
  function refillPrice() { const was = 22 * bags; return { was, now: was * .85 }; }
  function renderRefill() { const r = refillPrice(); $('#refillWas').textContent = money(r.was); $('#refillNow').textContent = money(r.now); }
  $$('.seg').forEach(seg => seg.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', seg).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
    if (b.dataset.weeks) weeks = +b.dataset.weeks; if (b.dataset.bags) bags = +b.dataset.bags;
    renderRefill();
  }));
  renderRefill();
  $('#refillAdd').addEventListener('click', () => {
    const r = refillPrice();
    cart = cart.filter(i => i.key !== 'refill');
    cart.push({ key: 'refill', qty: 1, custom: { name: `Refill · every ${weeks} wks`, sub: `${bags} bag${bags > 1 ? 's' : ''} · 15% off · free shipping`, price: r.now, short: 'RF' } });
    renderCart(); openCart(); toast('Refill added — fresh roast every ' + weeks + ' weeks');
  });

  /* ================= CART ================= */
  let cart = [];
  const FREE_SHIP = 50, FREE_PHIN = 75;
  const info = key => {
    if (PRODUCTS[key]) { const p = PRODUCTS[key]; return { name: p.name, sub: `${p.region} · 250 g`, price: p.price, short: p.short }; }
    const x = EXTRAS[key]; return { name: x.name, sub: x.sub, price: x.price, short: x.icon };
  };
  function addToCart(key, silent) {
    const it = cart.find(i => i.key === key);
    it ? it.qty++ : cart.push({ key, qty: 1 });
    renderCart();
    const c = $('#cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    if (!silent) openCart();
  }
  function lineInfo(i) { return i.custom || info(i.key); }
  function subtotal() { return cart.reduce((s, i) => s + lineInfo(i).price * i.qty, 0); }
  function renderCart() {
    const body = $('#cartBody');
    const count = cart.reduce((s, i) => s + i.qty, 0);
    $('#cartCount').textContent = count;
    if (!cart.length) {
      body.innerHTML = `<div class="cart-empty">
        <svg viewBox="0 0 120 100" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" filter="url(#rough)"><path d="M20 30h70c0 0-2 34-10 48-6 10-16 14-25 14s-19-4-25-14C22 64 20 30 20 30Z"/><path d="M90 40c14-2 18 8 14 16-3 7-10 10-18 10"/><path d="M45 20c-4-6 4-10 0-16M60 20c-4-6 4-10 0-16"/></svg>
        <p>Your cup is empty — let’s fill it.</p><a href="#shop" class="btn btn-small btn-primary" data-close>Shop the beans</a></div>`;
    } else {
      body.innerHTML = cart.map((i, idx) => {
        const f = lineInfo(i);
        return `<div class="citem">
          <div class="cthumb"><span>${f.short}</span></div>
          <div><h5>${f.name}</h5><small>${f.sub}</small>
            ${i.key === 'refill' ? '' : `<div class="qty"><button data-dec="${idx}" aria-label="Decrease">−</button><span>${i.qty}</span><button data-inc="${idx}" aria-label="Increase">+</button></div>`}
          </div>
          <div class="citem-r"><b>${money(f.price * i.qty)}</b><button data-rm="${idx}">Remove</button></div>
        </div>`;
      }).join('');
    }
    const sub = subtotal() + ($('#giftWrap').checked && cart.length ? 4 : 0);
    $('#cartTotal').textContent = money(sub);
    const hasRefill = cart.some(i => i.key === 'refill');
    const fill = Math.min(100, sub / FREE_PHIN * 100);
    $('#shipFill').style.width = fill + '%';
    let msg;
    if (hasRefill && sub < FREE_SHIP) msg = `Refill unlocks <b>free shipping</b> · <b>${money(FREE_PHIN - sub)}</b> to a free phin`;
    else if (sub < FREE_SHIP) msg = `You’re <b>${money(FREE_SHIP - sub)}</b> from free shipping`;
    else if (sub < FREE_PHIN) msg = `Free shipping unlocked ✓ · <b>${money(FREE_PHIN - sub)}</b> to a free phin filter`;
    else msg = `<b>Free shipping + a free phin filter</b> are in your cup ✓`;
    $('#shipMsg').innerHTML = msg;
    $('#cartSub').textContent = count ? `${count} item${count > 1 ? 's' : ''} · roasted to order this week` : 'Roasted to order this week';
    // upsells: extras not already in cart, plus a lot they don't have
    const ups = Object.keys(EXTRAS).filter(k => !cart.some(i => i.key === k));
    const lot = ['dalat','bmt','sonla','khesanh'].find(k => !cart.some(i => i.key === k));
    if (lot) ups.splice(1, 0, lot);
    $('#upRail').innerHTML = ups.slice(0, 4).map(k => {
      const f = info(k), isLot = !!PRODUCTS[k];
      return `<div class="up"><div class="up-ico">${isLot ? '🫘' : EXTRAS[k].icon}</div><div><b>${f.name}</b><small>${isLot ? f.sub.split(',')[0] : f.sub} · ${money(f.price)}</small></div><button data-up="${k}">+ Add to cup</button></div>`;
    }).join('');
    $('.cart-upsell').style.display = ups.length ? '' : 'none';
  }
  $('#cart').addEventListener('click', e => {
    const t = e.target;
    if (t.dataset.inc) { cart[+t.dataset.inc].qty++; renderCart(); }
    else if (t.dataset.dec) { const it = cart[+t.dataset.dec]; it.qty--; if (!it.qty) cart.splice(+t.dataset.dec, 1); renderCart(); }
    else if (t.dataset.rm) { cart.splice(+t.dataset.rm, 1); renderCart(); }
    else if (t.dataset.up) { addToCart(t.dataset.up, true); toast(info(t.dataset.up).name + ' added'); }
    else if (t.closest('[data-close]')) closeCart();
  });
  $('#giftWrap').addEventListener('change', renderCart);
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]'); if (!b || b.closest('#cart')) return;
    addToCart(b.dataset.add);
  });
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
