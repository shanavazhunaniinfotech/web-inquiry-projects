/* Home Craftology · One Diamond at a Time */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined';
  const fmt = n => '$' + n.toFixed(2);
  const rand = (a, b) => a + Math.random() * (b - a);

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    if (hasGSAP && window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  const scrollToHash = hash => {
    const el = hash && hash.length > 1 ? document.querySelector(hash) : null;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -70 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const h = a.getAttribute('href');
    if (a.hasAttribute('data-open-cart')) { e.preventDefault(); openCart(); return; }
    if (a.dataset.vibeLink) setVibe(a.dataset.vibeLink);
    if (a.hasAttribute('data-close-cart')) closeCart();
    if (h.length > 1) { e.preventDefault(); scrollToHash(h); $('.nav-links').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false'); }
  });

  /* ---------- nav ---------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $('#burger').addEventListener('click', e => {
    const open = $('.nav-links').classList.toggle('open');
    e.currentTarget.setAttribute('aria-expanded', String(open));
  });

  /* ---------- hero: hand-drawn dotted-grid canvas ---------- */
  const svgNS = 'http://www.w3.org/2000/svg';
  const mk = (tag, attrs, parent) => { const n = document.createElementNS(svgNS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); parent && parent.appendChild(n); return n; };
  (function sketch() {
    const s = $('#sketchCanvas'); if (!s) return;
    // seeded jitter so the drawing looks the same every visit
    let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const wob = (x1, y1, x2, y2) => {
      const seg = 8; let d = '';
      for (let i = 0; i <= seg; i++) {
        const t = i / seg, x = x1 + (x2 - x1) * t + (r() - .5) * 3.2, y = y1 + (y2 - y1) * t + (r() - .5) * 3.2;
        d += (i ? ' L' : '') + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      return d;
    };
    const box = mk('path', { class: 'wob', d: 'M' + wob(18, 22, 402, 16) + ' L' + wob(402, 16, 406, 502).slice(0) + ' L' + wob(406, 502, 14, 498) + ' L' + wob(14, 498, 18, 22) + ' Z' }, s);
    // second sketchy outline offset (pencil re-trace)
    const box2 = mk('path', { class: 'scribble', d: 'M' + wob(22, 18, 398, 20) + ' L' + wob(398, 20, 402, 498) + ' L' + wob(402, 498, 20, 502) + ' L' + wob(20, 502, 22, 18), opacity: .35 }, s);
    const g = mk('g', {}, s);
    const pal = ['#a3123a', '#1f3f8f', '#0f6b52', '#d9b46a', '#4f7be0', '#d2244f'];
    const codes = 'ABCDEFGHJK+✕○△□'.split('');
    const step = 17, cells = [];
    for (let y = 40; y < 486; y += step) for (let x = 38; x < 388; x += step) cells.push([x, y]);
    cells.forEach(([x, y]) => {
      // a filled corner region: diagonal sweep of drills from bottom-right
      const filled = (x + (486 - y) * 1.05) > 690 + Math.sin(y / 30) * 30;
      if (filled) {
        const c = pal[Math.floor(Math.abs(Math.sin(x * 0.07) * 3 + Math.cos(y * 0.05) * 3)) % pal.length];
        mk('rect', { x: x - 7, y: y - 7, width: 14, height: 14, rx: 3.5, fill: c, class: 'drill' }, g);
      } else if (r() < .14) {
        const t = mk('text', { x, y: y + 2.5, 'text-anchor': 'middle', class: 'code' }, g); t.textContent = codes[Math.floor(r() * codes.length)];
      } else mk('circle', { cx: x, cy: y, r: 1.15, class: 'gdot' }, g);
    });
    // hatch scribbles & a little hand-drawn star
    mk('path', { class: 'scribble', d: 'M30 470 l20 -20 M30 480 l30 -30 M36 486 l32 -32', opacity: .5 }, s);
    mk('path', { class: 'scribble', d: 'M362 52 l6 -16 l6 16 l16 6 l-16 6 l-6 16 l-6 -16 l-16 -6 z', stroke: '#b8893a' }, s);
    if (hasGSAP && !reduce) {
      [box, box2].forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
      gsap.to([box, box2], { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', delay: .2 });
      gsap.from(g.children, { opacity: 0, scale: 0, transformOrigin: 'center', duration: .4, stagger: { each: .002, from: 'end' }, delay: .6 });
    }
  })();

  /* ---------- hero intro ---------- */
  if (hasGSAP && !reduce) {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero-title .line > span', { yPercent: 110, duration: 1.3, stagger: .12 })
      .from('.hero .eyebrow, .lede, .hero-cta, .hero-stats', { y: 24, opacity: 0, duration: 1, stagger: .1 }, '-=.9')
      .from('.hero-frame', { y: 60, rotate: 8, opacity: 0, duration: 1.4 }, '-=1.4')
      .from('.float-gem.fg1, .float-gem.fg2, .float-gem.fg3, .pen-note', { scale: 0, opacity: 0, duration: 1, stagger: .12, ease: 'back.out(2)' }, '-=1');
    $$('.float-gem').forEach((g, i) => gsap.to(g, { y: i % 2 ? 14 : -16, rotate: i % 2 ? -10 : 12, duration: 3 + i, repeat: -1, yoyo: true, ease: 'sine.inOut' }));
    gsap.to('.hero-frame', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.sketch-canvas', { yPercent: 6, rotate: -9, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* ---------- sparkle particles ---------- */
  function sparkleField(canvas, { count = 36, colors = ['#b8893a', '#e8c675', '#ffffff', '#4f7be0', '#d2244f'] } = {}) {
    if (!canvas || reduce) return;
    const ctx = canvas.getContext('2d'); let w, h, dpr = Math.min(devicePixelRatio || 1, 2), parts = [], vis = true;
    const resize = () => { w = canvas.clientWidth; h = canvas.clientHeight; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize(); addEventListener('resize', resize);
    for (let i = 0; i < count; i++) parts.push({ x: Math.random(), y: Math.random(), s: rand(3, 9), p: Math.random() * Math.PI * 2, v: rand(.6, 1.6), c: colors[i % colors.length], dy: rand(-.00012, -.00035) });
    new IntersectionObserver(([e]) => vis = e.isIntersecting).observe(canvas);
    const star = (x, y, s, a, c) => {
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = c; ctx.translate(x, y); ctx.beginPath();
      ctx.moveTo(0, -s); ctx.quadraticCurveTo(0, 0, s, 0); ctx.quadraticCurveTo(0, 0, 0, s); ctx.quadraticCurveTo(0, 0, -s, 0); ctx.quadraticCurveTo(0, 0, 0, -s); ctx.fill(); ctx.restore();
    };
    const loop = t => {
      if (vis) {
        ctx.clearRect(0, 0, w, h);
        parts.forEach(p => { p.y += p.dy; if (p.y < -.05) p.y = 1.05; const a = Math.max(0, Math.sin(t / 1000 * p.v + p.p)); star(p.x * w, p.y * h, p.s * (.4 + a * .6), a * .85, p.c); });
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  sparkleField($('#heroSparkles'));

  /* cursor sparkles (fine pointer only) */
  (function cursor() {
    const c = $('#cursorSparkles'); if (!c || reduce || !matchMedia('(pointer:fine)').matches) return;
    const ctx = c.getContext('2d'); let parts = [], dpr = Math.min(devicePixelRatio || 1, 2), last = 0, running = false;
    const resize = () => { c.width = innerWidth * dpr; c.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize(); addEventListener('resize', resize);
    const cols = ['#b8893a', '#e8c675', '#1f3f8f', '#a3123a', '#0f6b52'];
    const tick = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      parts = parts.filter(p => (p.life -= .028) > 0);
      parts.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += .03;
        ctx.save(); ctx.globalAlpha = p.life; ctx.fillStyle = p.c; ctx.translate(p.x, p.y); ctx.rotate(p.r += .05);
        const s = p.s * p.life; ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * .5, 0); ctx.lineTo(0, s); ctx.lineTo(-s * .5, 0); ctx.fill(); ctx.restore();
      });
      if (parts.length) requestAnimationFrame(tick); else { running = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
    };
    window.__burst = (x, y, n = 14) => {
      for (let i = 0; i < n; i++) parts.push({ x, y, vx: rand(-2.6, 2.6), vy: rand(-3.4, -.6), s: rand(4, 8), life: 1, r: rand(0, 3), c: cols[i % cols.length] });
      if (!running) { running = true; requestAnimationFrame(tick); }
    };
    addEventListener('pointermove', e => {
      const now = performance.now(); if (now - last < 45) return; last = now;
      parts.push({ x: e.clientX, y: e.clientY, vx: rand(-.6, .6), vy: rand(-.8, .2), s: rand(3, 6), life: .9, r: 0, c: cols[Math.floor(Math.random() * cols.length)] });
      if (!running) { running = true; requestAnimationFrame(tick); }
    }, { passive: true });
  })();
  const burst = (x, y, n) => window.__burst && window.__burst(x, y, n);

  /* ---------- counters ---------- */
  function countUp(el, to, suffix = '') {
    if (!hasGSAP || reduce) { el.textContent = to.toLocaleString() + suffix; return; }
    const o = { v: 0 };
    gsap.to(o, { v: to, duration: 2.2, ease: 'power3.out', onUpdate: () => el.textContent = Math.round(o.v).toLocaleString() + suffix });
  }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const el = e.target; countUp(el, +el.dataset.count, el.dataset.suffix || '');
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => io.observe(el));
  const big = $('#bigNum'); if (big) { big.dataset.count = 150000; io.observe(big); }

  /* ---------- section reveals ---------- */
  if (hasGSAP && window.ScrollTrigger && !reduce) {
    $$('.sec:not(.hero) .h2, .sec:not(.hero) .eyebrow, .sec-head .sub').forEach(el =>
      gsap.from(el, { y: 36, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
    gsap.from('.step', { y: 70, opacity: 0, duration: 1.1, stagger: .15, ease: 'expo.out', scrollTrigger: { trigger: '.steps', start: 'top 80%' } });
    const pp = $('#penPath');
    if (pp) { const L = pp.getTotalLength(); gsap.fromTo(pp, { strokeDashoffset: L, strokeDasharray: '3 9' }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 75%', end: 'bottom 60%', scrub: true } }); }
    gsap.from('.resin-gemwin', { scale: .7, rotate: -20, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.resin', start: 'top 75%' } });
    gsap.to('.gemwin-clip img', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.resin', scrub: true } });
    gsap.from('.facet', { x: 40, opacity: 0, duration: .9, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '.facet-list', start: 'top 85%' } });
    gsap.from('.cutout', { y: 80, rotate: 18, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.resin', start: 'top 70%' } });
    gsap.from('.limited-stage .frame', { y: 120, opacity: 0, duration: 1.3, stagger: .14, ease: 'expo.out', scrollTrigger: { trigger: '.limited', start: 'top 70%' } });
    gsap.from('.studio-frame', { y: 60, rotate: -4, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.studio', start: 'top 70%' } });
    gsap.from('.cr-frame', { x: -40, rotate: -8, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.crafters', start: 'top 70%' } });
    gsap.from('.founder', { y: 50, opacity: 0, duration: 1.2, delay: .2, ease: 'expo.out', scrollTrigger: { trigger: '.crafters', start: 'top 65%' } });
    gsap.from('.compare-row', { x: 30, opacity: 0, duration: .7, stagger: .07, ease: 'power3.out', scrollTrigger: { trigger: '.compare', start: 'top 85%' } });
  }

  /* ---------- stages: animated coded grid ---------- */
  (function stages() {
    const board = $('#gridBoard'); if (!board) return;
    const N = 20, cx = 9.5;
    board.style.gridTemplateColumns = `repeat(${N},1fr)`;
    const C = { A: '#1f3f8f', B: '#4f7be0', C: '#a3123a', D: '#0f6b52', E: '#d9b46a', F: '#efe3c8' };
    const sym = { A: 'A', B: 'B', C: 'C', D: 'D', E: 'E', F: '·' };
    const codeAt = (x, y) => {
      if (x === 0 || y === 0 || x === N - 1 || y === N - 1) return (x + y) % 2 ? 'C' : 'E';
      if ((x === 1 || x === N - 2) && (y === 1 || y === N - 2)) return 'D';
      // gem crown rows 4-7, pavilion rows 8-16
      if (y >= 4 && y <= 7) {
        const hw = 2.5 + (y - 4);
        if (Math.abs(x - cx) <= hw) return y === 4 ? 'E' : (x < cx ? 'B' : 'A');
      }
      if (y >= 8 && y <= 16) {
        const hw = 5.5 - (y - 8) * 0.68;
        if (Math.abs(x - cx) <= hw) return (x - cx) * (y % 2 ? 1 : 1) < 0 ? (y > 12 ? 'B' : 'A') : (y > 12 ? 'A' : 'B');
      }
      // sparkle crosses
      const sp = [[3, 3], [16, 4], [4, 15], [15, 16], [16, 11]];
      for (const [sx, sy] of sp) if ((x === sx && Math.abs(y - sy) <= 1) || (y === sy && Math.abs(x - sx) <= 1)) return 'D';
      return 'F';
    };
    const cells = [];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const k = codeAt(x, y), d = document.createElement('i');
      d.className = 'cell'; d.textContent = sym[k]; d.style.setProperty('--c', C[k]);
      board.appendChild(d); cells.push(d);
    }
    const total = cells.length; $('#gridTotal').textContent = total.toLocaleString();
    const countEl = $('#gridCount'), bar = $('#gridBar'), items = $$('#stageList li');
    let shown = 0;
    const set = p => {
      const n = Math.round(p * total);
      if (n !== shown) {
        for (let i = 0; i < total; i++) cells[i].classList.toggle('on', i < n);
        shown = n; countEl.textContent = n.toLocaleString(); bar.style.width = (p * 100) + '%';
      }
      const st = p < .12 ? 0 : p < .9 ? 1 : 2;
      items.forEach((li, i) => li.classList.toggle('active', i === st));
    };
    if (hasGSAP && window.ScrollTrigger) {
      ScrollTrigger.create({ trigger: board, start: 'top 75%', end: 'bottom 35%', scrub: .6, onUpdate: s => set(s.progress) });
    } else {
      new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); let p = 0; const t = setInterval(() => { p = Math.min(1, p + .02); set(p); if (p >= 1) clearInterval(t); }, 40); }, { threshold: .4 }).observe(board);
    }
    items.forEach((li, i) => li.addEventListener('click', () => set([0, .5, 1][i])));
  })();

  /* ---------- catalogue ---------- */
  const KITS = [
    { id: 'fox', name: 'Woodland Fox', price: 35.70, size: 'L', frame: 'walnut', tags: ['limited', 'exclusive', 'florals', 'trees'], badge: 'limited' },
    { id: 'hummingbirds', name: 'The Hummingbirds', price: 54.60, size: 'W', frame: 'oak', tags: ['best', 'florals'], badge: 'best' },
    { id: 'sapphire', name: 'Sapphire Beetle', price: 35.70, size: 'Q', frame: 'brass', tags: ['limited', 'exclusive', 'mystical'], badge: 'new' },
    { id: 'mandala', name: 'Shiny Mandala', price: 35.70, size: 'S', frame: 'walnut', tags: ['mandalas', 'mystical'] },
    { id: 'cardinals', name: 'Two Red Cardinals', price: 35.70, size: 'M', frame: 'oak', tags: ['best', 'classic'], badge: 'best' },
    { id: 'owls', name: 'Owls Orchard', price: 35.70, size: 'M', frame: 'brass', tags: ['limited', 'exclusive', 'trees'], badge: 'new' },
    { id: 'sunset', name: 'Sunset by the Beach', price: 35.70, size: 'W', frame: 'walnut', tags: ['limited', 'ocean'], badge: 'limited' },
    { id: 'coffee', name: 'Coffee Time', price: 35.70, size: 'S', frame: 'oak', tags: ['best', 'quotes'], badge: 'best' },
    { id: 'dragonfly', name: 'Mystic Dragonfly', price: 35.70, size: 'Q', frame: 'walnut', tags: ['limited', 'exclusive', 'mystical', 'lakes'] },
    { id: 'story', name: 'Every Diamond Tells a Story', price: 35.70, size: 'S', frame: 'brass', tags: ['quotes', 'exclusive'] },
    { id: 'fairy', name: 'Forest Fairy', price: 25.20, size: 'W', frame: 'oak', tags: ['limited', 'mystical', 'trees'] },
    { id: 'moonlit', name: 'Moonlit Garden', price: 35.70, size: 'M', frame: 'walnut', tags: ['limited', 'exclusive', 'florals', 'mystical'], badge: 'new' },
    { id: 'cactus', name: 'Colorful Cactus', price: 35.70, size: 'S', frame: 'brass', tags: ['best', 'florals'] },
    { id: 'emerald', name: 'Emerald Beetle', price: 35.70, size: 'Q', frame: 'oak', tags: ['limited', 'exclusive', 'mystical'] },
    { id: 'japan', name: 'A Night in Japan', price: 35.70, size: 'W', frame: 'walnut', tags: ['limited', 'lakes'], badge: 'limited' },
    { id: 'butterfly', name: 'Rainbow Jewel Butterfly', price: 35.70, size: 'M', frame: 'brass', tags: ['exclusive', 'florals', 'mystical'] },
    { id: 'sunflower', name: 'Sunflower Bouquet', price: 35.70, size: 'S', frame: 'walnut', tags: ['florals'] },
    { id: 'nightsky', name: 'Stained Glass Night Sky', price: 35.70, size: 'Q', frame: 'oak', tags: ['classic', 'mystical', 'limited'] },
    { id: 'fuchsia', name: 'Hummingbird & Fuchsia', price: 35.70, size: 'M', frame: 'walnut', tags: ['limited', 'exclusive', 'florals'] },
    { id: 'stream', name: 'House by the Stream', price: 35.70, size: 'W', frame: 'brass', tags: ['limited', 'lakes', 'trees'] },
    { id: 'honey', name: 'Honey Garden', price: 35.70, size: 'S', frame: 'oak', tags: ['limited', 'exclusive', 'florals'] }
  ];
  const UPSELLS = [
    { id: 'lightpad', name: 'LED Light Pad for Diamond Painting', price: 45.00, was: 60.00, img: 'media/up-lightpad.jpg', note: 'See every code, glare-free' },
    { id: 'lamp', name: 'Cordless LED Crafting Lamp', price: 59.95, img: 'media/up-lamp.jpg', note: 'Warm light for late sessions' },
    { id: 'paper', name: '100pcs Butter Paper', price: 24.00, img: 'media/up-paper.jpg', note: 'Protect your finished canvas' },
    { id: 'priority', name: 'Priority Processing', price: 2.99, was: 4.99, img: null, note: 'Jump the queue, ship faster' }
  ];
  const CATALOG = {};
  KITS.forEach(k => CATALOG[k.id] = { ...k, img: `media/kits/${k.id}.jpg`, meta: 'Premium diamond painting kit' });
  UPSELLS.forEach(u => CATALOG[u.id] = { ...u, meta: 'Accessory' });
  CATALOG.custom = { id: 'custom', name: 'Custom AI Kit', price: 69.00, img: null, meta: '40 × 50 cm · your design' };

  /* ---------- salon wall ---------- */
  const wall = $('#wall');
  const frameCls = { walnut: 'frame-walnut', oak: 'frame-oak', brass: 'frame-brass-only' };
  const badgeTxt = { best: 'Best seller', new: 'New', limited: 'Limited' };
  KITS.forEach((k, i) => {
    const el = document.createElement('div');
    el.className = `art s-${k.size}`; el.dataset.tags = k.tags.join(' '); el.dataset.id = k.id;
    el.style.setProperty('--tilt', (i % 3 - 1) * 1.2 + 'deg');
    el.innerHTML = `<span class="hook"></span>${k.badge ? `<span class="badge b-${k.badge}">${badgeTxt[k.badge]}</span>` : ''}
      <figure class="frame ${frameCls[k.frame]}" role="button" tabindex="0" aria-label="Add ${k.name} to cart">
        <div class="frame-brass"><div class="frame-mat"><img src="media/kits/${k.id}.jpg" alt="${k.name} diamond painting kit" loading="lazy"></div></div>
      </figure>
      <div class="plaque"><span>${k.name}</span><em>${fmt(k.price)} · <button class="plaque-add" data-add="${k.id}">Add +</button></em></div>`;
    wall.appendChild(el);
  });
  wall.addEventListener('click', e => {
    const f = e.target.closest('.frame'); if (!f) return;
    const id = f.closest('.art').dataset.id; addToCart(id, 1, e.clientX, e.clientY);
  });
  wall.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('frame')) { e.preventDefault(); const r = e.target.getBoundingClientRect(); addToCart(e.target.closest('.art').dataset.id, 1, r.left + r.width / 2, r.top + r.height / 2); } });

  if (hasGSAP && window.ScrollTrigger && !reduce) {
    ScrollTrigger.batch('.art', { start: 'top 92%', onEnter: b => gsap.from(b, { y: 60, opacity: 0, rotate: () => rand(-4, 4), duration: 1.1, stagger: .08, ease: 'expo.out' }), once: true });
  }

  function setVibe(v) {
    $$('.vibe[data-vibe]').forEach(b => b.classList.toggle('on', b.dataset.vibe === v));
    let any = 0;
    $$('.art').forEach(a => {
      const match = v === 'all' || a.dataset.tags.split(' ').includes(v);
      a.classList.toggle('dim', !match); a.classList.toggle('lit', match && v !== 'all'); if (match) any++;
    });
    $('#wallEmpty').hidden = !!any;
  }
  $('#vibes').addEventListener('click', e => { const b = e.target.closest('.vibe[data-vibe]'); if (b) setVibe(b.dataset.vibe); });

  /* ---------- AI studio ---------- */
  (function studio() {
    const cv = $('#studioCanvas'); if (!cv) return;
    const ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
    const status = $('#studioStatus'), meta = $('#studioMeta'), title = $('#studioTitle');
    const sizePrice = { '30x40': 49, '40x50': 69, '50x65': 89, '60x75': 109 };
    let src = 'media/kits/cardinals.jpg', img = null, busy = false, uploaded = false;
    const load = s => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.src = s; });
    const updateMeta = () => {
      const [w, h] = $('#kitSize').value.split('x').map(Number);
      const drills = w * h * 16; // 2.5 mm drills: 4 per cm each way
      meta.textContent = `${w} × ${h} cm · ${drills.toLocaleString()} drills`;
      const p = sizePrice[$('#kitSize').value];
      CATALOG.custom.price = p; CATALOG.custom.meta = `${w} × ${h} cm · your design`;
      $('#studioAdd').textContent = `Add custom kit to cart · ${fmt(p)}`;
    };
    $('#kitSize').addEventListener('change', updateMeta); updateMeta();

    const draw = (image, cell, quant) => {
      const cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
      const off = document.createElement('canvas'); off.width = cols; off.height = rows;
      const o = off.getContext('2d');
      // cover-fit
      const r = Math.max(cols / image.width, rows / image.height), iw = image.width * r, ih = image.height * r;
      o.drawImage(image, (cols - iw) / 2, (rows - ih) / 2, iw, ih);
      const d = o.getImageData(0, 0, cols, rows).data, palette = new Set();
      ctx.fillStyle = '#0e1d4a'; ctx.fillRect(0, 0, W, H);
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const i = (y * cols + x) * 4; let R = d[i], G = d[i + 1], B = d[i + 2];
        if (quant) { const q = 42; R = Math.round(R / q) * q; G = Math.round(G / q) * q; B = Math.round(B / q) * q; palette.add(R + ',' + G + ',' + B); }
        const px = x * cell, py = y * cell, s = cell - Math.max(1, cell * .1), rr = s * .22;
        ctx.fillStyle = `rgb(${R},${G},${B})`;
        ctx.beginPath(); ctx.roundRect ? ctx.roundRect(px + .5, py + .5, s, s, rr) : ctx.rect(px + .5, py + .5, s, s); ctx.fill();
        if (cell >= 6) { // facet highlight
          ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.beginPath(); ctx.moveTo(px + s * .2, py + s * .2); ctx.lineTo(px + s * .55, py + s * .2); ctx.lineTo(px + s * .2, py + s * .55); ctx.fill();
        }
      }
      return palette.size;
    };
    const generate = async () => {
      if (busy) return; busy = true;
      img = await load(src);
      const steps = [56, 36, 24, 16, 11, 8];
      const msgs = ['Reading your idea…', 'Mapping colours to diamond codes…', 'Sorting the palette…', 'Placing drills…', 'Polishing facets…', 'Almost there…'];
      for (let i = 0; i < steps.length; i++) {
        status.textContent = msgs[i]; draw(img, steps[i], i > 1);
        await new Promise(r => setTimeout(r, reduce ? 0 : 340));
      }
      const colors = draw(img, 8, true);
      const prompt = $('#prompt').value.trim();
      title.textContent = uploaded ? 'Your photo, in diamonds' : (prompt ? prompt.slice(0, 34) + (prompt.length > 34 ? '…' : '') : 'Your custom kit');
      status.textContent = `Concept preview · ${colors} diamond colours · ready to order`;
      const r = cv.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 3, 22);
      busy = false;
    };
    $('#genBtn').addEventListener('click', generate);
    $('#styleChips').addEventListener('click', e => {
      const c = e.target.closest('.chip'); if (!c) return;
      $$('.chip').forEach(x => x.classList.toggle('on', x === c));
      src = `media/kits/${c.dataset.style}.jpg`; uploaded = false;
      const prompts = { cardinals: 'A stained-glass pair of cardinals on a winter branch', mandala: 'A glowing violet mandala with crystal petals', sunflower: 'A bouquet of golden sunflowers and blue blooms', stream: 'A cosy cottage beside a mountain stream at dusk' };
      $('#prompt').value = prompts[c.dataset.style] || '';
      generate();
    });
    $('#upload').addEventListener('change', e => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const rd = new FileReader(); rd.onload = () => { src = rd.result; uploaded = true; $$('.chip').forEach(x => x.classList.remove('on')); generate(); }; rd.readAsDataURL(f);
    });
    // first paint: coarse preview once visible
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); generate(); } }, { threshold: .3 }).observe(cv);
  })();

  /* ---------- guarantee seal ---------- */
  (function seal() {
    const p = $('#scallop'); if (!p) return;
    const n = 44, R1 = 178, R2 = 166, cx = 200, cy = 200; let d = '';
    for (let i = 0; i <= n; i++) {
      const a = i / n * Math.PI * 2, am = (i + .5) / n * Math.PI * 2;
      const x = cx + Math.cos(a) * R2, y = cy + Math.sin(a) * R2, qx = cx + Math.cos(am) * R1 * 1.04, qy = cy + Math.sin(am) * R1 * 1.04;
      if (!i) d += `M${x} ${y}`; else d += ` Q${cx + Math.cos((i - .5) / n * Math.PI * 2) * R1 * 1.04} ${cy + Math.sin((i - .5) / n * Math.PI * 2) * R1 * 1.04} ${x} ${y}`;
    }
    p.setAttribute('d', d + 'Z');
    if (hasGSAP && window.ScrollTrigger && !reduce) {
      gsap.from('.seal-body', { scale: 1.5, rotate: -30, opacity: 0, transformOrigin: '200px 200px', duration: .9, ease: 'back.out(1.6)', scrollTrigger: { trigger: '#seal', start: 'top 75%', onEnter: () => { const r = $('#seal').getBoundingClientRect(); setTimeout(() => burst(r.left + r.width / 2, r.top + r.height * .4, 26), 600); } } });
      gsap.from('.seal-ribbons path', { scaleY: 0, transformOrigin: '50% 0%', duration: .8, delay: .5, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '#seal', start: 'top 75%' } });
    }
  })();

  /* ---------- cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('hc-cart') || '[]').filter(i => CATALOG[i.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('hc-cart', JSON.stringify(cart)); } catch (e) {} };
  const cartEl = $('#cart'), list = $('#cartList');
  const thumb = it => it.img ? `<img src="${it.img}" alt="">` :
    `<svg viewBox="0 0 100 100" style="width:100%;height:100%;background:${it.id === 'custom' ? '#1f3f8f' : '#0f6b52'};--g1:#e7c27a;--g2:#b8893a;--g3:#7d5a1e;--g4:#fff1c9"><use href="#gem-top" x="22" y="22" width="56" height="56"/></svg>`;
  function render() {
    const count = cart.reduce((s, i) => s + i.q, 0);
    const sub = cart.reduce((s, i) => s + i.q * CATALOG[i.id].price, 0);
    $('#cartCount').textContent = count;
    $('#cartItemsLabel').textContent = `· ${count} item${count === 1 ? '' : 's'}`;
    $('#cartSubtotal').textContent = fmt(sub);
    $('#sezzle').textContent = sub > 0 ? `or 4 interest-free payments of ${fmt(sub / 4)} with Sezzle` : 'or 4 interest-free payments with Sezzle';
    cartEl.classList.toggle('empty', !cart.length);
    list.innerHTML = cart.map(i => {
      const it = CATALOG[i.id];
      return `<li class="cart-item" data-id="${i.id}">
        <div class="ci-thumb">${thumb(it)}</div>
        <div><div class="ci-name">${it.name}</div><div class="ci-meta">${it.meta}</div>
          <div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span>${i.q}</span><button data-q="1" aria-label="Increase">+</button></div></div>
        <div class="ci-right"><span class="ci-price">${fmt(it.price * i.q)}</span><button class="ci-remove">Remove</button></div>
      </li>`;
    }).join('');
    // upsells: accessories not in cart, then kits that pair
    const inCart = new Set(cart.map(i => i.id));
    let ups = UPSELLS.filter(u => !inCart.has(u.id));
    if (ups.length < 3) ups = ups.concat(KITS.filter(k => !inCart.has(k.id) && k.badge === 'best').slice(0, 3 - ups.length).map(k => CATALOG[k.id]));
    $('#upsellList').innerHTML = ups.slice(0, 4).map(u => `
      <div class="up" data-id="${u.id}">${u.img ? `<img src="${u.img}" alt="">` : `<div style="width:62px;height:62px;border-radius:10px;overflow:hidden">${thumb(u)}</div>`}
        <div><b>${u.name}</b><span>${fmt(u.price)}${u.was ? `<s>${fmt(u.was)}</s>` : ''} · ${u.note || 'Best seller'}</span></div>
        <button data-add="${u.id}">Add</button></div>`).join('');
  }
  function addToCart(id, q = 1, x, y) {
    const f = cart.find(i => i.id === id);
    if (f) f.q += q; else cart.push({ id, q });
    save(); render();
    const btn = $('#cartBtn'); btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
    if (x != null) burst(x, y, 16);
    toast(`${CATALOG[id].name} added to your cart ✦`);
    if (!document.body.classList.contains('cart-open')) setTimeout(openCart, 380);
  }
  window.addToCart = addToCart;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    addToCart(b.dataset.add, 1, e.clientX, e.clientY);
  }, true);
  list.addEventListener('click', e => {
    const li = e.target.closest('.cart-item'); if (!li) return;
    const it = cart.find(i => i.id === li.dataset.id);
    if (e.target.dataset.q) { it.q += +e.target.dataset.q; if (it.q < 1) cart = cart.filter(i => i !== it); }
    if (e.target.classList.contains('ci-remove')) cart = cart.filter(i => i !== it);
    save(); render();
  });
  let lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    document.body.classList.add('cart-open'); cartEl.setAttribute('aria-hidden', 'false');
    lenis && lenis.stop(); setTimeout(() => $('#cartClose').focus(), 300);
    if (hasGSAP && !reduce) gsap.from('.cart-item, .up', { x: 40, opacity: 0, duration: .6, stagger: .05, delay: .25, ease: 'expo.out' });
  }
  function closeCart() {
    document.body.classList.remove('cart-open'); cartEl.setAttribute('aria-hidden', 'true');
    lenis && lenis.start(); lastFocus && lastFocus.focus && lastFocus.focus();
  }
  $('#cartBtn').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  $('#cartScrim').addEventListener('click', closeCart);
  addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
  $('#checkout').addEventListener('click', () => toast(cart.length ? 'Demo checkout: this is a design concept ✦' : 'Add a kit first ✦'));
  render();

  /* ---------- toast ---------- */
  let tt;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2200); }

  /* keep ScrollTrigger accurate after images load */
  addEventListener('load', () => window.ScrollTrigger && ScrollTrigger.refresh());
})();
