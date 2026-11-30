(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = typeof gsap !== 'undefined';
  if (hasGsap && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (!reduce && typeof Lenis !== 'undefined' && hasGsap) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const t = $(id); if (!t) return;
    e.preventDefault();
    lenis ? lenis.scrollTo(t, { offset: -20 }) : t.scrollIntoView({ behavior: 'smooth' });
  }));

  /* ---------- Nav hide on scroll ---------- */
  const nav = $('#nav'); let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    nav.classList.toggle('is-hidden', y > lastY && y > 400 && !document.body.classList.contains('cart-open'));
    lastY = y;
  }, { passive: true });

  /* ---------- Data ---------- */
  const PRODUCTS = [
    { id: 'velvet-lip', cat: 'lip', badge: 'Bestseller', name: 'Velvet Lip', em: 'Pigment', price: 28,
      desc: 'Blurred-matte lip colour that feels like a balm. One swipe, full pigment.',
      shades: [['Fig', '#8e4e5c'], ['Rosewood', '#b0636b'], ['Peony', '#d48b8f'], ['Cocoa Kiss', '#6b3f36']] },
    { id: 'glass-gloss', cat: 'lip', name: 'Glass Gloss', em: 'Balm', price: 24,
      desc: 'Cushiony shine with a whisper of tint. Never sticky, always glassy.',
      shades: [['Blush', '#e7a9a6'], ['Mauve', '#a9737f'], ['Champagne', '#e9cba3']] },
    { id: 'cheek-dew', cat: 'cheek', badge: 'New', name: 'Cheek Dew', em: 'Balm', price: 32,
      desc: 'A sheer, melt-in flush that looks like you just walked in from the cold.',
      shades: [['Peony', '#e59a9a'], ['Apricot', '#e8a27e'], ['Berry', '#a7506a']] },
    { id: 'lumiere', cat: 'cheek', name: 'Lumière', em: 'Highlighter', price: 34,
      desc: 'Finely milled light that sits on skin, not in texture. Champagne-born.',
      shades: [['Champagne', '#ead2a8'], ['Rose Gold', '#e2b09c'], ['Bronze', '#b98257']] },
    { id: 'skin-veil', cat: 'skin', badge: '42 shades', name: 'Skin Veil', em: 'Tint', price: 38,
      desc: 'Second-skin coverage that evens and glows. Find your shade below.',
      shades: [['03 Sand', '#d9aa88'], ['05 Caramel', '#a86f4a'], ['07 Espresso', '#5a3826'], ['01 Porcelain', '#f2d6c9']] },
    { id: 'soft-focus', cat: 'skin', name: 'Soft Focus', em: 'Veil', price: 30,
      desc: 'Weightless setting powder that blurs pores and leaves a satin finish.',
      shades: [['Translucent', '#f1e2d3'], ['Warm', '#e3c4a8'], ['Deep', '#a5765a']] }
  ];
  const UPSELLS = [
    { id: 'kabuki', name: 'Kabuki Blending Brush', price: 22, color: '#d9b98a', shade: 'Vegan bristle' },
    { id: 'liner', name: 'Precision Lip Liner', price: 18, color: '#8e4e5c', shade: 'Fig' },
    { id: 'mini-gloss', name: 'Mini Glass Gloss', price: 14, color: '#e7a9a6', shade: 'Blush' },
    { id: 'primer', name: 'Dew Primer Milk', price: 36, color: '#f3e6d3', shade: '50 ml' },
    { id: 'mist', name: 'Rose Setting Mist', price: 26, color: '#f4d3cf', shade: '100 ml' },
    { id: 'refill', name: 'Compact Refill Pan', price: 20, color: '#e3c4a8', shade: 'Any shade' }
  ];
  const TONES = [
    { n: '01 Porcelain', bare: '#f2d6c9', match: '#f3dacb', under: 'Cool-neutral undertone' },
    { n: '02 Ivory', bare: '#e9c4ab', match: '#ebc9b0', under: 'Neutral undertone' },
    { n: '03 Sand', bare: '#d9aa88', match: '#dcb08f', under: 'Neutral-warm undertone' },
    { n: '04 Honey', bare: '#c48e64', match: '#c8956b', under: 'Golden undertone' },
    { n: '05 Caramel', bare: '#a86f4a', match: '#ad7752', under: 'Warm undertone' },
    { n: '06 Mocha', bare: '#7f5136', match: '#86593d', under: 'Warm-red undertone' },
    { n: '07 Espresso', bare: '#5a3826', match: '#62402c', under: 'Deep neutral undertone' }
  ];

  /* ---------- Colour utils ---------- */
  const shadeHex = (hex, amt) => {
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = v => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
    return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('');
  };
  const rgb = hex => { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };

  /* ---------- Smear SVGs ---------- */
  let uid = 0;
  function smearSVG(cat, color) {
    const id = 'g' + (uid++);
    const hi = shadeHex(color, .35), lo = shadeHex(color, -.25);
    const grad = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset=".5" stop-color="${color}"/><stop offset="1" stop-color="${lo}"/></linearGradient>
      <radialGradient id="${id}r"><stop offset="0" stop-color="${color}" stop-opacity=".95"/><stop offset=".6" stop-color="${color}" stop-opacity=".55"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>`;
    let shape;
    if (cat === 'lip') {
      shape = `<path d="M28 138 C 36 84, 120 58, 206 66 C 258 71, 288 88, 280 108 C 272 128, 226 118, 176 128 C 122 138, 66 166, 38 156 C 30 152, 26 146, 28 138Z" fill="url(#${id})" filter="url(#pigment)"/>
        <path d="M60 128 C 110 98, 180 86, 250 92" stroke="${hi}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55" filter="url(#smudge)"/>
        <path d="M70 142 C 120 124, 170 116, 230 112" stroke="${lo}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".4" filter="url(#smudge)"/>`;
    } else if (cat === 'cheek') {
      shape = `<ellipse cx="150" cy="100" rx="120" ry="70" fill="url(#${id}r)" filter="url(#pigment)"/>
        <path d="M58 110 C 100 60, 200 56, 246 96" stroke="${hi}" stroke-width="18" fill="none" stroke-linecap="round" opacity=".5" filter="url(#smudge)"/>`;
    } else {
      shape = `<path d="M22 120 C 70 80, 150 70, 230 78 C 270 82, 292 96, 284 110 C 250 108, 200 116, 150 126 C 100 136, 56 150, 30 140 Z" fill="url(#${id})" filter="url(#pigment)" opacity=".95"/>
        <path d="M30 140 C 90 132, 180 118, 280 112" stroke="${color}" stroke-width="22" stroke-linecap="round" fill="none" opacity=".35" filter="url(#smudge)"/>`;
    }
    return `<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet">${grad}<g class="smear-shape">${shape}</g>
      <ellipse class="gloss" cx="190" cy="80" rx="46" ry="9" fill="#fff" opacity="0" filter="url(#smudge)"/></svg>`;
  }

  /* ---------- Build product cards ---------- */
  const grid = $('#swatchGrid');
  grid.innerHTML = PRODUCTS.map((p, i) => `
    <article class="swatch-card rv" data-cat="${p.cat}" data-i="${i}" data-pigment="${p.shades[0][1]}">
      <div class="smear">${p.badge ? `<span class="badge">${p.badge}</span>` : ''}<div class="smear-art">${smearSVG(p.cat, p.shades[0][1])}</div></div>
      <p class="sw-cat">${p.cat === 'lip' ? 'Lips' : p.cat === 'cheek' ? 'Cheeks' : 'Skin'}</p>
      <h3 class="sw-name">${p.name} <em>${p.em}</em></h3>
      <p class="sw-desc">${p.desc}</p>
      <div class="shades" role="radiogroup" aria-label="${p.name} shades">
        ${p.shades.map((s, j) => `<button class="${j ? '' : 'on'}" style="background:${s[1]}" data-j="${j}" aria-label="${s[0]}" title="${s[0]}"></button>`).join('')}
      </div>
      <div class="sw-foot"><span class="price">$${p.price}</span><button class="add-btn" data-add="${i}">Add <span class="sh-name">· ${p.shades[0][0]}</span></button></div>
    </article>`).join('');

  grid.addEventListener('click', e => {
    const card = e.target.closest('.swatch-card'); if (!card) return;
    const p = PRODUCTS[+card.dataset.i];
    const dot = e.target.closest('.shades button');
    if (dot) {
      $$('.shades button', card).forEach(b => b.classList.remove('on'));
      dot.classList.add('on');
      const s = p.shades[+dot.dataset.j];
      card.dataset.pigment = s[1];
      const art = $('.smear-art', card);
      art.innerHTML = smearSVG(p.cat, s[1]);
      card.classList.remove('in'); void art.offsetWidth;
      requestAnimationFrame(() => card.classList.add('in'));
      $('.sh-name', card).textContent = '· ' + s[0];
      return;
    }
    if (e.target.closest('.add-btn')) {
      const j = +($('.shades .on', card)?.dataset.j || 0);
      const s = p.shades[j];
      addToCart({ id: p.id + '-' + j, name: `${p.name} ${p.em}`, shade: s[0], color: s[1], price: p.price }, e);
    }
  });

  $$('.filters .chip').forEach(c => c.addEventListener('click', () => {
    $$('.filters .chip').forEach(x => x.classList.toggle('is-on', x === c));
    const f = c.dataset.filter;
    $$('.swatch-card').forEach(card => {
      const show = f === 'all' || card.dataset.cat === f;
      card.classList.toggle('is-hidden', !show);
      if (show && hasGsap) gsap.fromTo(card, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' });
    });
    if (hasGsap) ScrollTrigger.refresh();
  }));

  // smear reveal when in view
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: .35 });
  $$('.swatch-card').forEach(c => io.observe(c));

  /* ---------- Face (shade wipe) ---------- */
  function faceSVG(variant, skin) {
    const dark = shadeHex(skin, -.22), darker = shadeHex(skin, -.38), light = shadeHex(skin, .25);
    const f = 'f' + variant;
    const bare = variant === 'bare';
    const bg = bare ? '#efd9cf' : '#f6e2d8';
    const marks = bare ? `
      <g filter="url(#${f}b)">
        <ellipse cx="148" cy="282" rx="30" ry="20" fill="#c2574c" opacity=".26"/>
        <ellipse cx="256" cy="276" rx="24" ry="16" fill="#c2574c" opacity=".22"/>
        <ellipse cx="200" cy="292" rx="14" ry="10" fill="#c2574c" opacity=".2"/>
        <path d="M138 244 Q160 258 182 246" stroke="${darker}" stroke-width="12" fill="none" opacity=".35"/>
        <path d="M218 246 Q240 258 262 244" stroke="${darker}" stroke-width="12" fill="none" opacity=".35"/>
        <ellipse cx="200" cy="168" rx="40" ry="14" fill="#fff" opacity=".18"/>
      </g>
      <circle cx="245" cy="300" r="3" fill="#a24a40" opacity=".45"/><circle cx="160" cy="180" r="2.5" fill="#a24a40" opacity=".4"/><circle cx="178" cy="330" r="2.2" fill="#a24a40" opacity=".35"/>`
      : `
      <g filter="url(#${f}b)">
        <ellipse cx="146" cy="280" rx="34" ry="22" fill="#e48b8d" opacity=".38"/>
        <ellipse cx="256" cy="276" rx="32" ry="20" fill="#e48b8d" opacity=".34"/>
        <ellipse cx="152" cy="252" rx="22" ry="8" fill="#fff4e4" opacity=".55"/>
        <ellipse cx="250" cy="250" rx="22" ry="8" fill="#fff4e4" opacity=".55"/>
        <ellipse cx="200" cy="262" rx="5" ry="22" fill="#fff4e4" opacity=".5"/>
        <ellipse cx="200" cy="165" rx="34" ry="10" fill="#fff4e4" opacity=".35"/>
      </g>`;
    const lip = bare ? shadeHex(skin, -.3) : '#a65464';
    return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><filter id="${f}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${bare ? 6 : 9}"/></filter>
      <radialGradient id="${f}g" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="${bare ? skin : light}"/><stop offset=".55" stop-color="${skin}"/><stop offset="1" stop-color="${dark}"/></radialGradient></defs>
      <rect width="400" height="500" fill="${bg}"/>
      <circle cx="${bare ? 70 : 330}" cy="90" r="90" fill="${bare ? '#e6c3b6' : '#f1cfc4'}" opacity=".7"/>
      <path d="M90 240 C 70 120, 150 44, 210 46 C 300 50, 342 130, 322 250 C 314 330, 342 420, 362 500 L 40 500 C 64 420, 96 330, 90 240Z" fill="#3a2420"/>
      <path d="M50 500 C 70 446, 136 428, 168 422 L 232 422 C 266 428, 330 446, 350 500Z" fill="url(#${f}g)"/>
      <path d="M166 330 L 234 330 L 242 436 C 218 452, 182 452, 158 436 Z" fill="${skin}"/>
      <ellipse cx="200" cy="350" rx="44" ry="18" fill="${darker}" opacity=".35" filter="url(#${f}b)"/>
      <ellipse cx="104" cy="250" rx="14" ry="26" fill="${dark}"/><ellipse cx="296" cy="250" rx="14" ry="26" fill="${dark}"/>
      <path d="M200 96 C 266 96, 300 152, 296 226 C 292 300, 250 360, 200 362 C 150 360, 108 300, 104 226 C 100 152, 134 96, 200 96Z" fill="url(#${f}g)"/>
      ${marks}
      <path d="M104 214 C 98 120, 160 80, 216 82 C 272 86, 306 132, 300 196 C 282 146, 244 120, 194 126 C 152 132, 122 162, 104 214Z" fill="#3a2420"/>
      <path d="M136 210 Q 158 198 182 206" stroke="#3a2420" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M218 206 Q 242 198 264 210" stroke="#3a2420" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M140 234 Q 160 248 180 234" stroke="#2d1b19" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M220 234 Q 240 248 260 234" stroke="#2d1b19" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M146 240 l-4 7 M156 244 l-2 8 M166 244 l0 8 M234 244 l0 8 M244 244 l2 8 M254 240 l4 7" stroke="#2d1b19" stroke-width="2" stroke-linecap="round"/>
      <path d="M201 238 Q 197 270 189 282 Q 200 290 212 282" stroke="${darker}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
      <path d="M168 316 Q 184 302 200 310 Q 216 302 232 316 Q 216 336 200 337 Q 184 336 168 316Z" fill="${lip}"/>
      <path d="M170 316 Q 200 322 230 316" stroke="${shadeHex(lip, -.35)}" stroke-width="1.6" fill="none"/>
      ${bare ? '' : '<ellipse cx="208" cy="326" rx="9" ry="3" fill="#fff" opacity=".55"/>'}
    </svg>`;
  }
  const faceBare = $('#faceBare'), faceMatch = $('#faceMatch');
  const tonePicker = $('#tonePicker');
  let tone = 2;
  tonePicker.innerHTML = TONES.map((t, i) => `<button class="tone" role="radio" aria-checked="${i === tone}" data-t="${i}"><span style="background:${t.bare}"></span>${t.n.split(' ')[0]}</button>`).join('');
  function setTone(i) {
    tone = i; const t = TONES[i];
    faceBare.innerHTML = faceSVG('bare', t.bare);
    faceMatch.innerHTML = faceSVG('match', t.match);
    $$('.tone', tonePicker).forEach(b => b.setAttribute('aria-checked', +b.dataset.t === i));
    $('#matchName').textContent = 'Skin Veil Tint · ' + t.n;
    $('#matchUnder').textContent = t.under;
    $('#matchSwatch').style.background = `linear-gradient(135deg, ${shadeHex(t.match, .2)}, ${t.match} 55%, ${shadeHex(t.match, -.2)})`;
    $('#shade').dataset.pigment = t.match;
  }
  tonePicker.addEventListener('click', e => { const b = e.target.closest('.tone'); if (b) setTone(+b.dataset.t); });
  setTone(tone);
  $('#matchAdd').addEventListener('click', e => {
    const t = TONES[tone];
    addToCart({ id: 'skin-veil-t' + tone, name: 'Skin Veil Tint', shade: t.n, color: t.match, price: 38 }, e);
  });
  const wipeRange = $('#wipeRange'), wipeHandle = $('#wipeHandle');
  const setWipe = v => { faceMatch.style.clipPath = `inset(0 0 0 ${v}%)`; wipeHandle.style.left = v + '%'; };
  wipeRange.addEventListener('input', () => setWipe(+wipeRange.value));
  setWipe(50);
  // intro nudge
  if (hasGsap && !reduce) {
    const o = { v: 50 };
    gsap.timeline({ scrollTrigger: { trigger: '#wipe', start: 'top 70%', once: true } })
      .to(o, { v: 22, duration: 1, ease: 'power2.inOut', onUpdate: () => { setWipe(o.v); wipeRange.value = o.v; } })
      .to(o, { v: 72, duration: 1.2, ease: 'power2.inOut', onUpdate: () => { setWipe(o.v); wipeRange.value = o.v; } })
      .to(o, { v: 50, duration: .8, ease: 'power2.out', onUpdate: () => { setWipe(o.v); wipeRange.value = o.v; } });
  }

  /* ---------- Ritual: press & hold ---------- */
  const canvas = $('#skinCanvas');
  const labels = ['Bare canvas', 'Prepped · dewy', 'Perfected · even', 'Set · soft-focus glow'];
  let done = 0;
  function applyStep(n) {
    if (n !== done + 1) return;
    done = n;
    canvas.className = 'skin-canvas s' + n;
    $('#canvasLabel').textContent = labels[n];
    $('#canvasPct').textContent = n + ' / 3';
    $$('.step').forEach(s => {
      const k = +s.dataset.step;
      s.classList.toggle('is-done', k <= n);
      s.classList.toggle('is-active', k === n + 1);
      const b = $('.hold', s); b.disabled = k !== n + 1;
    });
    burst(n);
    if (n === 3) { $('#ritualCta').classList.add('unlocked'); toast('Ritual complete ✦ the full set is unlocked'); }
  }
  function burst(n) {
    const sp = $('#sparkles');
    const count = n === 3 ? 28 : 14;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('i');
      el.style.left = (20 + Math.random() * 60) + '%';
      el.style.top = (20 + Math.random() * 60) + '%';
      const s = 3 + Math.random() * 9; el.style.width = el.style.height = s + 'px';
      sp.appendChild(el);
      if (hasGsap) gsap.fromTo(el, { scale: 0, opacity: 1 }, { scale: 1.6, opacity: 0, x: (Math.random() - .5) * 120, y: (Math.random() - .5) * 120, duration: 1.2 + Math.random(), ease: 'power2.out', onComplete: () => el.remove() });
      else setTimeout(() => el.remove(), 1200);
    }
  }
  $$('.hold').forEach(btn => {
    let raf = 0, start = 0, p = 0, holding = false;
    const DUR = 900;
    const tick = t => {
      if (!start) start = t;
      p = holding ? Math.min(1, p + (t - start) / DUR) : Math.max(0, p - (t - start) / 400);
      start = t;
      btn.style.setProperty('--p', p);
      if (p >= 1) { holding = false; btn.style.setProperty('--p', 0); p = 0; applyStep(+btn.dataset.step); return; }
      if (holding || p > 0) raf = requestAnimationFrame(tick);
    };
    const down = e => { if (btn.disabled) return; e.preventDefault(); holding = true; start = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); $('#brush').classList.add('is-press'); };
    const up = () => { if (!holding) return; holding = false; start = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); $('#brush').classList.remove('is-press'); };
    btn.addEventListener('pointerdown', down);
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => btn.addEventListener(ev, up));
    btn.addEventListener('contextmenu', e => e.preventDefault());
    btn.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); applyStep(+btn.dataset.step); } });
  });
  $('#ritualAdd').addEventListener('click', e => addToCart({ id: 'ritual-set', name: 'The Ritual Set', shade: 'Primer · Tint · Veil + brush', color: '#d9b98a', price: 98 }, e));

  /* ---------- Cart ---------- */
  let cart = { items: [], gift: false };
  try { const s = JSON.parse(localStorage.getItem('agc-cart') || 'null'); if (s && Array.isArray(s.items)) cart = s; } catch (e) {}
  const save = () => { try { localStorage.setItem('agc-cart', JSON.stringify(cart)); } catch (e) {} };
  const cartEl = $('#cart'), overlay = $('#cartOverlay');
  const FREE_SHIP = 75, FREE_GIFT = 120;

  function openCart() {
    cartEl.classList.add('on'); overlay.classList.add('on'); cartEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('cart-open'); lenis && lenis.stop();
    if (hasGsap) gsap.fromTo('.ci, .up', { opacity: 0, x: 30 }, { opacity: 1, x: 0, stagger: .05, duration: .6, delay: .2, ease: 'power3.out' });
  }
  function closeCart() {
    cartEl.classList.remove('on'); overlay.classList.remove('on'); cartEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('cart-open'); lenis && lenis.start();
  }
  $('#bagBtn').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
  cartEl.addEventListener('click', e => { if (e.target.closest('[data-close]')) { closeCart(); } });

  function addToCart(item, ev) {
    const ex = cart.items.find(i => i.id === item.id);
    ex ? ex.qty++ : cart.items.push({ ...item, qty: 1 });
    save(); render();
    flyDot(item.color, ev);
    const c = $('#bagCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    setTimeout(openCart, 380);
  }
  function flyDot(color, ev) {
    if (!ev || !hasGsap || reduce) return;
    const b = $('#bagBtn').getBoundingClientRect();
    const d = document.createElement('div');
    Object.assign(d.style, { position: 'fixed', left: ev.clientX + 'px', top: ev.clientY + 'px', width: '22px', height: '22px', margin: '-11px', borderRadius: '50%', background: color, zIndex: 160, pointerEvents: 'none', boxShadow: 'inset 0 -3px 6px rgba(0,0,0,.2)' });
    document.body.appendChild(d);
    gsap.to(d, { left: b.left + b.width / 2, top: b.top + b.height / 2, scale: .4, duration: .6, ease: 'power2.in', onComplete: () => d.remove() });
  }
  function render() {
    const items = cart.items;
    const count = items.reduce((a, i) => a + i.qty, 0);
    const sub = items.reduce((a, i) => a + i.qty * i.price, 0);
    $('#bagCount').textContent = count;
    $('#cartTitle').textContent = count === 1 ? '1 item' : count + ' items';
    $('#cartEmpty').classList.toggle('on', !items.length);
    $('#cartItems').innerHTML = items.map(i => `
      <li class="ci" data-id="${i.id}">
        <div class="ci-sw" style="background:linear-gradient(135deg, ${shadeHex(i.color, .25)}, ${i.color} 55%, ${shadeHex(i.color, -.2)})"></div>
        <div><p class="ci-name">${i.name}</p><p class="ci-shade">${i.shade}</p>
          <div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span>${i.qty}</span><button data-q="1" aria-label="Increase">+</button></div></div>
        <div class="ci-right"><p class="ci-price">${money(i.price * i.qty)}</p><button class="ci-rm" data-rm>Remove</button></div>
      </li>`).join('');
    // progress
    const pct = Math.min(1, sub / FREE_GIFT);
    $('#progressBar').style.width = pct * 100 + '%';
    $('.tick.t1').classList.toggle('hit', sub >= FREE_SHIP);
    $('.tick.t2').classList.toggle('hit', sub >= FREE_GIFT);
    $('#progressMsg').innerHTML = sub >= FREE_GIFT ? '✦ <b>Free shipping + a free Kabuki brush</b> are yours'
      : sub >= FREE_SHIP ? `Free shipping unlocked! Add <b>${money(FREE_GIFT - sub)}</b> for a free Kabuki brush`
      : `You're <b>${money(FREE_SHIP - sub)}</b> away from free shipping`;
    const gift = cart.gift && items.length ? 5 : 0;
    $('#giftWrap').checked = cart.gift;
    $('#subtotal').textContent = money(sub + gift);
    $('#shipping').textContent = !items.length ? 'Calculated at checkout' : sub >= FREE_SHIP ? 'Free' : '$8.00';
    $('#checkoutTotal').textContent = money(sub + gift + (items.length && sub < FREE_SHIP ? 8 : 0));
    // upsells
    const inCart = new Set(items.map(i => i.id));
    const ups = UPSELLS.filter(u => !inCart.has('up-' + u.id));
    $('#upsellRail').innerHTML = ups.map(u => `
      <div class="up"><div class="up-sw" style="background:linear-gradient(135deg, ${shadeHex(u.color, .3)}, ${u.color} 55%, ${shadeHex(u.color, -.25)})"></div>
      <b>${u.name}</b><small>${u.shade} · $${u.price}</small><button data-up="${u.id}">+ Add</button></div>`).join('');
  }
  $('#cartItems').addEventListener('click', e => {
    const li = e.target.closest('.ci'); if (!li) return;
    const it = cart.items.find(i => i.id === li.dataset.id); if (!it) return;
    const q = e.target.closest('[data-q]');
    if (q) { it.qty += +q.dataset.q; if (it.qty < 1) cart.items = cart.items.filter(i => i !== it); }
    if (e.target.closest('[data-rm]')) cart.items = cart.items.filter(i => i !== it);
    save(); render();
  });
  $('#upsellRail').addEventListener('click', e => {
    const b = e.target.closest('[data-up]'); if (!b) return;
    const u = UPSELLS.find(x => x.id === b.dataset.up);
    cart.items.push({ id: 'up-' + u.id, name: u.name, shade: u.shade, color: u.color, price: u.price, qty: 1 });
    save(); render(); toast(u.name + ' added ✦');
  });
  $('#upPrev').addEventListener('click', () => $('#upsellRail').scrollBy({ left: -162, behavior: 'smooth' }));
  $('#upNext').addEventListener('click', () => $('#upsellRail').scrollBy({ left: 162, behavior: 'smooth' }));
  $('#giftWrap').addEventListener('change', e => { cart.gift = e.target.checked; save(); render(); });
  $('#checkoutBtn').addEventListener('click', () => toast(cart.items.length ? 'Demo checkout · this is a design concept' : 'Your bag is empty, add a swatch first'));
  $$('.express button').forEach(b => b.addEventListener('click', () => toast('Express pay · demo only')));
  render();

  /* ---------- Toast ---------- */
  let tt;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); }

  /* ---------- Club form ---------- */
  $('#clubForm').addEventListener('submit', e => { e.preventDefault(); $('#clubOk').hidden = false; e.target.reset(); });

  /* ---------- Brush cursor + pigment trail ---------- */
  if (finePointer && !reduce) {
    document.documentElement.classList.add('has-brush');
    const brush = $('#brush');
    const cv = $('#trail'), ctx = cv.getContext('2d');
    let W, H, dpr = Math.min(devicePixelRatio || 1, 1.5);
    const size = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener('resize', size);
    let x = -100, y = -100, px = null, py = null, color = [169, 115, 127], moving = 0;
    const qx = hasGsap ? gsap.quickTo(brush, 'x', { duration: .18, ease: 'power3.out' }) : v => brush.style.left = v + 'px';
    const qy = hasGsap ? gsap.quickTo(brush, 'y', { duration: .18, ease: 'power3.out' }) : v => brush.style.top = v + 'px';
    addEventListener('pointermove', e => {
      x = e.clientX; y = e.clientY; qx(x); qy(y); moving = 30;
      const el = e.target.closest ? e.target.closest('[data-pigment]') : null;
      const hex = el ? el.dataset.pigment : '#a9737f';
      color = rgb(hex);
      document.documentElement.style.setProperty('--brush-tip', hex);
      brush.classList.toggle('is-hover', !!(e.target.closest && e.target.closest('a,button,input,label,.tone')));
    }, { passive: true });
    addEventListener('pointerdown', () => brush.classList.add('is-press'));
    addEventListener('pointerup', () => brush.classList.remove('is-press'));
    document.addEventListener('mouseleave', () => { px = py = null; brush.style.opacity = 0; });
    document.addEventListener('mouseenter', () => { brush.style.opacity = ''; });
    function dab(cx, cy, r) {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      const [R, G, B] = color;
      g.addColorStop(0, `rgba(${R},${G},${B},.16)`);
      g.addColorStop(.6, `rgba(${R},${G},${B},.07)`);
      g.addColorStop(1, `rgba(${R},${G},${B},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    }
    (function loop() {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,.045)'; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
      if (moving > 0 && x > 0) {
        if (px === null) { px = x; py = y; }
        const dx = x - px, dy = y - py, dist = Math.hypot(dx, dy);
        const steps = Math.max(1, Math.floor(dist / 5));
        const r = Math.max(14, Math.min(34, 34 - dist * .15));
        for (let i = 0; i < steps; i++) dab(px + dx * i / steps + (Math.random() - .5) * 3, py + dy * i / steps + (Math.random() - .5) * 3, r);
        px = x; py = y; moving--;
      } else { px = null; }
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Scroll animations ---------- */
  if (!hasGsap || reduce) {
    $('#statement').style.opacity = 1; $('#statement').style.transform = 'none';
    $('#lid').style.transform = 'rotateX(172deg)';
    $$('.rv').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
    $$('.lipstroke path').forEach(p => p.style.strokeDashoffset = 0);
    $$('[data-count]').forEach(el => el.textContent = el.dataset.count + (el.dataset.suffix || ''));
    return;
  }

  // Hero intro
  gsap.from('.ht-line', { yPercent: 110, opacity: 0, duration: 1.4, stagger: .12, ease: 'expo.out', delay: .15 });
  gsap.from('.compact-stage', { y: 120, rotate: -8, opacity: 0, duration: 1.6, ease: 'expo.out', delay: .35 });
  gsap.from('.hero-eyebrow, .scroll-hint', { opacity: 0, y: 20, duration: 1, delay: .8, stagger: .1 });

  // Compact opens on scroll
  const heroTl = gsap.timeline({
    scrollTrigger: { trigger: '#hero', start: 'top top', end: '+=140%', scrub: 1, pin: true, anticipatePin: 1 }
  });
  heroTl
    .to('.scroll-hint', { opacity: 0, duration: .1 }, 0)
    .to('.hero-title', { y: -120, opacity: 0, scale: .9, duration: .45, ease: 'power2.in' }, 0)
    .to('.hero-eyebrow', { opacity: 0, duration: .2 }, 0)
    .to('.compact-stage', { y: () => innerWidth < 760 ? '-14vh' : '-22vh', scale: () => innerWidth < 760 ? 1.12 : 1.22, duration: 1, ease: 'power2.inOut' }, 0)
    .to('#lid', { rotateX: 172, duration: .9, ease: 'power2.inOut' }, .1)
    .to('.mirror-sheen', { xPercent: 140, duration: .7, ease: 'none' }, .45)
    .to('#statement', { opacity: 1, scale: 1, duration: .45, ease: 'power2.out' }, .6)
    .to('.b1', { x: '8vw', y: '-6vh', duration: 1 }, 0)
    .to('.b2', { x: '-6vw', y: '8vh', duration: 1 }, 0);

  // lipstick strokes
  $$('.lipstroke path').forEach(p => {
    gsap.to(p, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: p.closest('section'), start: 'top 90%', end: 'top 15%', scrub: 1 } });
  });

  // reveals
  $$('.section-head, .filters, .shade-copy, .wipe, .canvas-wrap, .steps, .ritual-cta, .notes, .stats > div, .club-card').forEach(el => el.classList.add('rv'));
  ScrollTrigger.batch('.rv', {
    start: 'top 88%', once: true,
    onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: .08, ease: 'expo.out', overwrite: true, onComplete: () => els.forEach(el => { el.classList.toggle('rv', false); gsap.set(el, { clearProps: 'transform,opacity' }); }) })
  });
  $$('.note').forEach((n, i) => gsap.to(n, { y: i % 2 ? -30 : 20, ease: 'none', scrollTrigger: { trigger: '.notes', start: 'top bottom', end: 'bottom top', scrub: 1 } }));

  // counters
  $$('[data-count]').forEach(el => {
    const target = +el.dataset.count, dec = String(target).includes('.') ? 1 : 0, o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () =>
      gsap.to(o, { v: target, duration: 1.8, ease: 'power3.out', onUpdate: () => el.textContent = o.v.toFixed(dec) + (el.dataset.suffix || '') }) });
  });

  // floating blobs parallax
  $$('.section .blob').forEach(b => gsap.to(b, { yPercent: -30, ease: 'none', scrollTrigger: { trigger: b.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1 } }));

  addEventListener('load', () => ScrollTrigger.refresh());
})();
