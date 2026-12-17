/* =========================================================
   RETTRO · Design B "Studio"
   Products, prices, photos and reviews are Rettro's own (rettro.co).
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const CDN = 'https://cdn.shopify.com/s/files/1/0526/8347/3077/files/';
  const money = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
  const money2 = n => '$' + n.toFixed(2);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer:fine)').matches;
  if (reduce || !window.gsap) document.documentElement.classList.add('no-motion');

  const FREE = 150, PROTECT = 2.99;
  const AD = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'], ADX = ['XXS', ...AD], FIVE = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'];

  /* ---------- catalogue ---------- */
  const P = [
    { id: 'mamba-green', n: 'Mamba Green', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#6BD12A', s: AD, tags: ['mamba'], low: 1, word: 'MAMBA' },
    { id: 'what-the-snake', n: 'What The Snake', t: 'Heavyweight Mesh Shorts', p: 20, w: 80, c: '#F2762E', s: ADX, tags: ['mamba', 'snake', 'deal'], low: 1, word: 'SNAKE', badge: 'Most reviewed' },
    { id: 'mamba-pink', n: 'Mamba Pink', t: 'Heavyweight Mesh Shorts', p: 20, w: 80, c: '#F06FAF', s: ADX, tags: ['mamba', 'deal'], low: 1, word: 'PINK' },
    { id: 'cosmic-blue', n: 'Cosmic Blue', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#6A45E0', s: AD, tags: [], word: 'COSMIC' },
    { id: 'mamba-red', n: 'Mamba Red', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#E8432A', s: AD, tags: ['mamba'], low: 1, badge: 'Best seller', word: 'RED' },
    { id: 'powder-bolts', n: 'Powder Bolts', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#3FA9F5', s: AD, tags: ['bolts'], word: 'BOLTS' },
    { id: 'snake-blue', n: 'Snake Blue', t: 'Heavyweight Mesh Shorts', p: 20, w: 80, c: '#2B4FE0', s: ADX, tags: ['mamba', 'snake', 'deal'] },
    { id: 'usa-gradient', n: 'USA Gradient Stars', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#3A4FB8', s: AD, tags: ['intl', 'usa'] },
    { id: 'mexico-aztec', n: 'Mexico Aztec Green', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#1E8C55', s: AD, tags: ['intl'] },
    { id: 'brasil-diamond', n: 'Brasil Diamond', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#E8C200', s: AD, tags: ['intl'], low: 1 },
    { id: 'liberty-mint', n: 'Liberty Mint Camo', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#3FD0B0', s: AD, tags: ['mamba'] },
    { id: 'viper-black', n: 'Viper Black', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#77736b', s: AD, tags: ['mamba'], badge: 'Best seller' },
    { id: 'golden-gate', n: 'Golden Gate Black', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#A8322B', s: AD, tags: ['bolts'], low: 1 },
    { id: 'bred', n: 'BRED', t: 'Heavyweight Mesh Shorts', p: 48, w: 80, c: '#C8102E', s: ADX, tags: ['deal'] },
    { id: 'venom-purple', n: 'Venom Purple', t: 'Heavyweight Mesh Shorts', p: 80, w: 0, c: '#7B3FD6', s: AD, tags: ['mamba'], badge: 'Limited' },
    { id: 'usa-5', n: 'USA Stars & Stripes', t: '5" Mesh Shorts', p: 50, w: 60, c: '#D7263D', s: FIVE, tags: ['intl', 'usa', 'deal'] },
    { id: 'hat-purple-gold', n: 'Kobe Halo Snapback, Purple/Gold', t: 'Snapback Hat', p: 50, w: 0, c: '#7B3FD6', s: ['One size'], tags: ['tops'] },
    { id: 'hat-black-gold', n: 'Kobe Halo Snapback, Black/Gold', t: 'Snapback Hat', p: 50, w: 0, c: '#C9A23A', s: ['One size'], tags: ['tops'] },
    { id: 'hoodie-bolts', n: 'Black Bolts Heavyweight Hoodie', t: 'Cotton Hoodie', p: 99, w: 120, c: '#E0B030', s: FIVE, tags: ['tops'] },
    { id: 'forest-paisley', n: 'Forest Green Paisley', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#1F4D36', s: AD, tags: ['paisley'], photo: 'forest-green-cement-green-rack_7b44847b-60d1-4b66-b65a-f69800975785.jpg' },
    { id: 'snake-royal', n: 'Snake Royal', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#2448C9', s: AD, tags: ['mamba'], photo: 'snake-royal-chair.jpg' },
    { id: 'dragon-gold', n: 'Dragon Gold', t: 'Heavyweight Mesh Shorts', p: 80, w: 0, c: '#F2A900', s: AD, tags: ['mamba'], photo: 'dragon-gold-chair-square-product.jpg' },
    { id: 'chi-black-paisley', n: 'Chi Black Paisley', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#555', s: AD, tags: ['paisley'], photo: 'chi-black-paisley_b6c8d6dd-14d4-4270-82c0-718295af8073.jpg' }
  ];
  const by = id => P.find(x => x.id === id);
  const src = (x, w = 700) => x.photo ? `${CDN}${x.photo}?width=${w}` : `../img/${x.id}.webp`;
  const off = x => x.w > x.p ? Math.round((1 - x.p / x.w) * 100) : 0;
  const ref = x => Math.max(x.w || 0, x.p);
  const priceHTML = x => `${money(x.p)}${x.w > x.p ? `<s>${money(x.w)}</s>` : ''}`;

  /* ---------- toast ---------- */
  const toastEl = $('#toast'); let tT;
  const toast = m => { toastEl.textContent = m; toastEl.classList.add('show'); clearTimeout(tT); tT = setTimeout(() => toastEl.classList.remove('show'), 2600); };

  /* ---------- announcement ---------- */
  const tick = () => {
    const now = new Date(), t = new Date(now); t.setUTCHours(18, 0, 0, 0); if (t <= now) t.setUTCDate(t.getUTCDate() + 1);
    let s = Math.floor((t - now) / 1000); const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60); s -= m * 60;
    const pad = n => String(n).padStart(2, '0');
    $('[data-t=h]').textContent = pad(h); $('[data-t=m]').textContent = pad(m); $('[data-t=s]').textContent = pad(s);
  };
  tick(); setInterval(tick, 1000);
  (() => { const msgs = $$('#annMsg span'); let i = 0;
    setInterval(() => { msgs[i].classList.replace('is-on', 'out'); const prev = msgs[i]; setTimeout(() => prev.classList.remove('out'), 700); i = (i + 1) % msgs.length; msgs[i].classList.add('is-on'); }, 3800);
  })();

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ lerp: .1, smoothWheel: true });
    if (window.gsap) { gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  const lock = on => { if (lenis) on ? lenis.stop() : lenis.start(); document.body.style.overflow = on ? 'hidden' : ''; };
  const goTo = sel => { const el = $(sel); if (!el) return; lenis ? lenis.scrollTo(el, { offset: -90, duration: 1.3 }) : el.scrollIntoView({ behavior: 'smooth' }); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const h = a.getAttribute('href'); e.preventDefault(); if (h.length > 1) goTo(h);
  });

  /* ---------- header + sticky ---------- */
  const hero = $('#hero'), ms = $('#msticky'), ftr = $('.ftr'); let lastY = 0;
  const onScroll = () => {
    const y = scrollY, b = document.body;
    b.classList.toggle('scrolled', y > 40);
    if (y > innerHeight && y > lastY + 4) b.classList.add('hdr-hide');
    else if (y < lastY - 4 || y < innerHeight) b.classList.remove('hdr-hide');
    lastY = y;
    const msOn = y > hero.offsetHeight - 200 && y + innerHeight < ftr.offsetTop + 100;
    ms.classList.toggle('show', msOn); b.classList.toggle('ms-on', msOn);
  };
  addEventListener('scroll', onScroll, { passive: true });

  /* =========================================================
     Hero studio
     ========================================================= */
  const FEAT = ['mamba-green', 'what-the-snake', 'mamba-pink', 'cosmic-blue', 'mamba-red', 'powder-bolts'];
  let hi = 0, hSize = null, hTimer = null, hPaused = false;
  const setAcc = c => document.body.style.setProperty('--acc', c);
  $('#swatches').innerHTML = FEAT.map((id, i) => { const x = by(id); return `<button class="sw ${i ? '' : 'is-on'}" role="tab" aria-selected="${!i}" data-i="${i}" style="--c:${x.c}" aria-label="${x.n}"><span class="sw__th"><img src="${src(x)}" alt=""></span><span class="sw__tx">${x.n}</span></button>`; }).join('');
  FEAT.forEach(id => { const im = new Image(); im.src = src(by(id)); });
  const renderBuy = () => {
    const x = by(FEAT[hi]);
    $('#stNo').textContent = 'No. 0' + (hi + 1);
    $('#stName').textContent = x.n;
    $('#stPrice').textContent = money(x.p);
    $('#stWas').textContent = x.w > x.p ? money(x.w) : '';
    $('#stSave').style.display = off(x) ? '' : 'none'; $('#stSave').textContent = `Save ${money(x.w - x.p)}`;
    const ch = $('#stStock'); ch.classList.toggle('ok', !x.low); ch.lastChild.textContent = x.low ? 'Selling fast' : 'In stock';
    $('#stSizes').innerHTML = x.s.map(s => `<button class="sz" role="radio" aria-checked="false" data-s="${s}">${s}</button>`).join('');
    hSize = null; $('#stAddTxt').textContent = 'Select a size';
    $('#msImg').src = src(x); $('#msName').textContent = x.n; $('#msPrice').textContent = money(x.p);
  };
  const setHero = (i, instant) => {
    hi = i; const x = by(FEAT[i]); setAcc(x.c);
    $$('.sw').forEach((b, k) => { b.classList.toggle('is-on', k === i); b.setAttribute('aria-selected', k === i); });
    const img = $('#stImg'), word = $('#stWord');
    if (window.gsap && !instant && !reduce) {
      gsap.timeline()
        .to(img, { y: 40, scale: .9, opacity: 0, duration: .4, ease: 'power3.in' })
        .to(word, { opacity: 0, letterSpacing: '.1em', duration: .4, ease: 'power3.in' }, 0)
        .to('.buy__info', { opacity: 0, y: 8, duration: .3 }, 0)
        .add(() => { img.src = src(x); img.alt = `${x.n} heavyweight mesh shorts`; word.textContent = x.word || x.n.split(' ')[0].toUpperCase(); renderBuy(); })
        .fromTo(img, { y: -50, rotate: -5, scale: 1.05, opacity: 0 }, { y: 0, rotate: 0, scale: 1, opacity: 1, duration: 1, ease: 'elastic.out(1,.75)' })
        .fromTo(word, { opacity: 0, letterSpacing: '-.12em' }, { opacity: 1, letterSpacing: '-.04em', duration: .9, ease: 'power4.out' }, '<')
        .to('.buy__info', { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }, '<.1');
    } else { img.src = src(x); word.textContent = x.word || x.n.split(' ')[0].toUpperCase(); renderBuy(); }
    queue();
  };
  const queue = () => { clearTimeout(hTimer); if (!hPaused) hTimer = setTimeout(() => setHero((hi + 1) % FEAT.length), 6000); };
  const pauseHero = () => { hPaused = true; clearTimeout(hTimer); };
  $('#swatches').addEventListener('click', e => { const b = e.target.closest('.sw'); if (b) { pauseHero(); setHero(+b.dataset.i); } });
  $('#stSizes').addEventListener('click', e => {
    const b = e.target.closest('.sz'); if (!b) return; pauseHero();
    $$('#stSizes .sz').forEach(z => { z.classList.toggle('is-on', z === b); z.setAttribute('aria-checked', z === b); });
    hSize = b.dataset.s; $('#stAddTxt').textContent = `Add to bag · ${money(by(FEAT[hi]).p)}`;
  });
  $('#stAdd').addEventListener('click', () => {
    if (!hSize) { const b = $('#stAdd'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); toast('Pick your size first'); return; }
    add(FEAT[hi], hSize);
  });
  $('#buy').addEventListener('pointerenter', pauseHero);
  $('#msBtn').addEventListener('click', () => openQA(FEAT[hi]));
  renderBuy(); setAcc(by(FEAT[0]).c);

  /* ---------- ticker ---------- */
  const tk = ['Heavyweight', '<em>Pro mesh</em>', 'Made to match', '<em>250GSM</em>', 'Zip pockets', '<em>Silk lining</em>', 'Designed in Las Vegas', '<em>300+ colorways</em>'];
  const tkHTML = tk.map(t => `<span>${t}<svg><use href="#crest"/></svg></span>`).join('');
  $('#ticker').innerHTML = tkHTML + tkHTML;

  /* =========================================================
     Best-seller rail
     ========================================================= */
  const items = P.filter(x => !x.photo && !x.tags.includes('tops'));
  const rail = $('#rail');
  rail.innerHTML = items.map(x => `<article class="pc" data-tags="${x.tags.join(' ')}" style="--c:${x.c}">
    <div class="pc__media" data-quick="${x.id}" tabindex="0" role="button" aria-label="Quick add ${x.n}">
      <div class="pc__badges">${off(x) ? `<span class="tag tag--sale">-${off(x)}%</span>` : ''}${x.badge ? `<span class="tag ${x.badge === 'Limited' ? 'tag--gold' : 'tag--ink'}">${x.badge}</span>` : ''}</div>
      <div class="pc__img"><img src="${src(x)}" alt="${x.n} ${x.t}" loading="lazy" draggable="false"></div>
      <div class="pc__quick"><p>Quick add · select size</p><div>${x.s.map(s => `<button data-add="${x.id}" data-size="${s}">${s}</button>`).join('')}</div></div>
      <span class="pc__plus" aria-hidden="true">+</span>
    </div>
    <div class="pc__info"><div><h3>${x.n}</h3><p>${x.t}</p>${x.low ? '<span class="pc__low">Selling fast</span>' : ''}</div><div class="pc__pr"><b>${money(x.p)}</b>${x.w > x.p ? `<s>${money(x.w)}</s>` : ''}</div></div>
  </article>`).join('');
  const railBar = () => { const max = rail.scrollWidth - rail.clientWidth; const vis = rail.clientWidth / rail.scrollWidth; $('#railBar').style.width = Math.max(8, Math.min(100, (vis + (max > 0 ? rail.scrollLeft / max : 1) * (1 - vis)) * 100)) + '%'; };
  rail.addEventListener('scroll', railBar, { passive: true }); addEventListener('resize', railBar);
  const step = () => (rail.querySelector('.pc:not(.hide)')?.offsetWidth || 300) + 18;
  $('#shNext').addEventListener('click', () => rail.scrollBy({ left: step() * 2, behavior: 'smooth' }));
  $('#shPrev').addEventListener('click', () => rail.scrollBy({ left: -step() * 2, behavior: 'smooth' }));
  const setF = f => {
    $$('#filters button').forEach(b => b.classList.toggle('is-on', b.dataset.f === f));
    $$('.pc', rail).forEach(c => c.classList.toggle('hide', !(f === 'all' || c.dataset.tags.split(' ').includes(f))));
    rail.scrollTo({ left: 0 }); railBar();
    if (window.gsap && !reduce) gsap.fromTo($$('.pc:not(.hide)', rail).slice(0, 5), { x: 60, opacity: 0 }, { x: 0, opacity: 1, stagger: .06, duration: .8, ease: 'power3.out' });
  };
  $('#filters').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setF(b.dataset.f); });
  rail.addEventListener('click', e => { const a = e.target.closest('[data-add]'); if (a) { e.stopPropagation(); add(a.dataset.add, a.dataset.size); } }, true);
  // drag to scroll (mouse)
  (() => { let d = false, sx = 0, sl = 0, moved = 0;
    rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.target.closest('button')) return; d = true; moved = 0; sx = e.clientX; sl = rail.scrollLeft; });
    addEventListener('pointerup', () => { if (d) { d = false; rail.classList.remove('drag'); } });
    rail.addEventListener('pointermove', e => { if (!d) return; moved += Math.abs(e.movementX); if (moved > 6) rail.classList.add('drag'); rail.scrollLeft = sl - (e.clientX - sx); });
    rail.addEventListener('click', e => { if (moved > 6) { e.stopPropagation(); e.preventDefault(); moved = 0; } }, true);
  })();
  railBar();

  /* =========================================================
     Collections
     ========================================================= */
  const COLS = [
    { t: 'Mamba', s: '58 styles · our biggest series', f: 'mamba', id: 'mamba-red', c: '#E8432A' },
    { t: 'Snake', s: 'The "What The" series', f: 'mamba', id: 'what-the-snake', c: '#2B4FE0' },
    { t: "Int'l Football", s: '27 nations', f: 'intl', id: 'brasil-diamond', c: '#1E8C55' },
    { t: 'Bolts', s: '13 styles', f: 'bolts', id: 'powder-bolts', c: '#2E8FD8' },
    { t: 'Stars & Stripes', s: 'USA drop', f: 'intl', id: 'usa-gradient', c: '#2F3F96' },
    { t: 'Hats & Hoodies', s: 'Complete the fit', f: 'tops', id: 'hoodie-bolts', c: '#8C6F1C' }
  ];
  $('#cgrid').innerHTML = COLS.map((c, i) => `<a class="ct rv" href="#shop" data-f="${c.f}" style="--c:${c.c}">
    <div class="ct__top"><span class="ct__n">0${i + 1}</span><span class="ct__go"><svg><use href="#arrow"/></svg></span></div>
    <div><h3>${c.t}</h3><p class="ct__sub">${c.s}</p></div>
    <img class="ct__img" src="../img/${c.id}.webp" alt="" loading="lazy"></a>`).join('');
  $('#cgrid').addEventListener('click', e => {
    const t = e.target.closest('.ct'); if (!t) return;
    if (t.dataset.f === 'tops') { setTimeout(() => goTo('#bundle'), 0); return; }
    setF(t.dataset.f);
  });

  /* =========================================================
     Tour (sticky anatomy)
     ========================================================= */
  const feats = $$('.feat'), hots = $$('.hot');
  const setFeat = el => {
    feats.forEach(f => f.classList.toggle('is-on', f === el));
    hots.forEach(h => h.classList.toggle('is-on', h.dataset.h === el.dataset.h));
    $('#tourTag').textContent = `0${feats.indexOf(el) + 1} / 05`;
  };
  setFeat(feats[0]);
  const fio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setFeat(e.target); }), { rootMargin: '-45% 0px -45% 0px' });
  feats.forEach(f => fio.observe(f));
  hots.forEach(h => h.addEventListener('click', () => { const f = feats.find(x => x.dataset.h === h.dataset.h); if (f) { setFeat(f); } }));
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.disconnect(); } }), { threshold: .3 }).observe($('#vs'));

  /* =========================================================
     Match your kicks
     ========================================================= */
  const KICKS = [
    { n: 'Grinch Green', d: 'Volt + green', c: ['#6BD12A', '#F4E21C'], m: '#4FA81F', ids: ['mamba-green', 'liberty-mint', 'mexico-aztec'] },
    { n: 'What The', d: 'Multi-color', c: ['#F2762E', '#2B4FE0'], m: '#E0662A', ids: ['what-the-snake', 'snake-blue', 'cosmic-blue'] },
    { n: 'Think Pink', d: 'Pink + black', c: ['#F06FAF', '#111'], m: '#D9579A', ids: ['mamba-pink', 'viper-black', 'hat-black-gold'] },
    { n: 'Bred', d: 'Black + red', c: ['#C8102E', '#111'], m: '#C21A32', ids: ['bred', 'mamba-red', 'golden-gate'] },
    { n: 'Purple & Gold', d: 'Showtime', c: ['#7B3FD6', '#F2C500'], m: '#6A36C0', ids: ['venom-purple', 'hat-purple-gold', 'cosmic-blue'] },
    { n: 'Patriot', d: 'Red, white + blue', c: ['#2B4FE0', '#D7263D'], m: '#2F48B5', ids: ['usa-gradient', 'usa-5', 'snake-blue'] }
  ];
  $('#kicks').innerHTML = KICKS.map((k, i) => `<button class="kick ${i ? '' : 'is-on'}" role="radio" aria-checked="${!i}" data-k="${i}" style="--c1:${k.c[0]};--c2:${k.c[1]}"><i></i><span><b>${k.n}</b><small>${k.d}</small></span></button>`).join('');
  const mr = (x, big) => `<div class="mr ${big ? 'mr--big' : ''}" style="--c:${x.c}"><div class="mr__img"><img src="${src(x)}" alt="${x.n}" loading="lazy"></div>
    <div class="mr__b"><div>${big ? '<small>Perfect match</small>' : ''}<h4>${x.n}</h4><p>${priceHTML(x)}</p></div><button class="plus" data-quick="${x.id}" aria-label="Quick add ${x.n}">+</button></div></div>`;
  const renderMatch = (i, anim) => {
    const k = KICKS[i]; document.body.style.setProperty('--m', k.m); $('#match').style.setProperty('--m', k.m);
    const html = k.ids.map((id, j) => mr(by(id), !j)).join('');
    if (anim && window.gsap && !reduce) {
      gsap.to('.mr', { y: 20, opacity: 0, duration: .25, stagger: .04, ease: 'power2.in', onComplete: () => { $('#matchRes').innerHTML = html; gsap.from('.mr', { y: 40, opacity: 0, duration: .8, stagger: .08, ease: 'power4.out' }); } });
    } else $('#matchRes').innerHTML = html;
  };
  $('#kicks').addEventListener('click', e => {
    const b = e.target.closest('.kick'); if (!b) return;
    $$('.kick').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
    renderMatch(+b.dataset.k, true);
  });
  renderMatch(0);

  /* =========================================================
     Reviews (verbatim from rettro.co)
     ========================================================= */
  const R = [
    ['Highest quality shorts I\'ve ever seen', 'These are by far the best quality shorts I\'ve ever seen. Was honestly shocked at how heavy they felt in hand. The construction and materials are A1.', 'Cody', 'what-the-snake', 'feat'],
    ['Customer for life', 'This is my 6th pair with 14 more in pre-order. Hands down the best shorts on the market. Feels durable and not flimsy. You got a customer for life. 🔥', 'T. D.', 'snake-blue'],
    ['Day 1', 'I think I\'m addicted, I own 35 pairs of these premium shorts!', 'XxxMovementxxX', 'mamba-green', 'gold'],
    ['Got my pair!!', 'I was a bit sceptical ordering from a company I found on Instagram, but I\'m so happy I did! Heavy duty, materials are plush. Customer service was impeccable.', 'Joe B.', 'what-the-snake'],
    ['Perfect fit for my son', 'Ordered my 9 year old an XXS and it\'s a perfect fit. He\'s normally a Youth Large. The quality is truly top shelf A++.', 'Alex M.', 'what-the-snake'],
    ['The dopest shorts are here!', 'If you haven\'t copped a pair, you\'re missing out on quality, stitching, design and durability! The dopest in the game! 🫡💯', 'Ducky C.', 'snake-blue'],
    ['Great shorts', 'These match the X-Rays PERFECTLY. Fits well, as I\'m a 36 waist and got a Medium.', 'DrewMonrreal', 'cosmic-blue'],
    ['Best brand of shorts', 'Best brand of shorts I\'ve purchased & I\'m at like 13 pairs haha', 'Marcel', 'mamba-pink']
  ];
  const star5 = '<span class="stars">' + '<svg><use href="#star"/></svg>'.repeat(5) + '</span>';
  $('#wall').innerHTML = R.map(r => { const x = by(r[3]); return `<article class="rv-c rv ${r[4] ? 'rv-c--' + r[4] : ''}">${star5}<h4>${r[0]}</h4><p>${r[1]}</p><div class="rv-c__f"><span class="rv-c__th" style="--c:${x.c}"><img src="${src(x)}" alt="" loading="lazy"></span><div><b>${r[2]}</b><small>✓ Verified buyer · ${x.n}</small></div></div></article>`; }).join('');

  /* =========================================================
     Bundle
     ========================================================= */
  const BS = ['mamba-green', 'what-the-snake', 'powder-bolts', 'usa-gradient', 'mexico-aztec', 'cosmic-blue'];
  const BT = ['hat-purple-gold', 'hat-black-gold', 'hoodie-bolts'];
  let bt = 'shorts'; const sel = { shorts: [], tops: [] };
  const renderBList = () => {
    const ids = bt === 'shorts' ? BS : BT;
    $('#bList').innerHTML = ids.map(id => {
      const x = by(id), on = sel[bt].find(s => s.id === id);
      const sz = x.s.length > 1 ? `<select data-bs aria-label="Size for ${x.n}">${x.s.map(s => `<option ${(on ? on.size === s : s === 'M') ? 'selected' : ''}>${s}</option>`).join('')}</select>` : '';
      return `<div class="bi ${on ? 'is-on' : ''}" data-id="${id}" role="button" tabindex="0" aria-pressed="${!!on}" style="--c:${x.c}"><span class="bi__chk"><svg><use href="#check"/></svg></span><div class="bi__img"><img src="${src(x)}" alt="${x.n}" loading="lazy"></div><div class="bi__b"><h5>${x.n}</h5><span>${money(x.p)}</span>${sz}</div></div>`;
    }).join('');
  };
  const renderSlots = () => {
    const slots = [sel.shorts[0], sel.shorts[1], sel.tops[0]];
    $('#slots').innerHTML = slots.map((s, i) => {
      if (!s) return `<div class="slot">${i < 2 ? `Shorts ${i + 1}` : 'Hat or hoodie'}</div>`;
      const x = by(s.id);
      return `<div class="slot full" style="--c:${x.c}"><button data-un="${i < 2 ? 'shorts' : 'tops'}:${s.id}" aria-label="Remove ${x.n}">✕</button><img src="${src(x)}" alt="${x.n}"><em>${s.size !== 'One size' ? s.size + ' · ' : ''}${x.n}</em></div>`;
    }).join('');
    const all = [...sel.shorts, ...sel.tops], was = all.reduce((a, s) => a + by(s.id).p, 0), now = was * .85;
    $('#bWas').textContent = was ? money(was) : ''; $('#bNow').textContent = money2(now);
    const ready = sel.shorts.length === 2 && sel.tops.length === 1, b = $('#bAdd');
    b.disabled = !ready; b.textContent = ready ? `Add 3-pack · save ${money2(was * .15)}` : `Pick ${3 - all.length} more`;
    $('#bcS').textContent = `${sel.shorts.length}/2`; $('#bcT').textContent = `${sel.tops.length}/1`;
    $('#bShip').classList.toggle('ok', now >= FREE);
    $('#bShip').lastChild.textContent = now >= FREE ? 'Unlocks free 2-day shipping' : all.length ? `${money2(FREE - now)} away from free 2-day shipping` : 'Most 3-packs unlock free 2-day shipping';
    const st = $$('#steps li');
    st[0].className = sel.shorts.length === 2 ? 'done' : 'is-on';
    st[1].className = sel.tops.length ? 'done' : sel.shorts.length === 2 ? 'is-on' : '';
    st[2].className = ready ? 'is-on' : '';
  };
  const toggleB = el => {
    const id = el.dataset.id, L = sel[bt], max = bt === 'shorts' ? 2 : 1, ix = L.findIndex(s => s.id === id);
    const size = $('[data-bs]', el)?.value || 'One size';
    if (ix > -1) L.splice(ix, 1); else { if (L.length >= max) L.shift(); L.push({ id, size }); }
    renderBList(); renderSlots();
    if (window.gsap && ix < 0 && !reduce) gsap.from('.slot.full img', { scale: .4, opacity: 0, duration: .6, ease: 'back.out(2)' });
    if (bt === 'shorts' && sel.shorts.length === 2 && !sel.tops.length) setTimeout(() => $('[data-bt=tops]').click(), 380);
  };
  $('#btabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; bt = b.dataset.bt; $$('#btabs button').forEach(x => x.classList.toggle('is-on', x === b)); renderBList(); });
  $('#bList').addEventListener('click', e => { if (e.target.closest('select')) return; const el = e.target.closest('.bi'); if (el) toggleB(el); });
  $('#bList').addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('bi')) { e.preventDefault(); toggleB(e.target); } });
  $('#bList').addEventListener('change', e => { const s = e.target.closest('[data-bs]'); if (!s) return; const it = sel[bt].find(x => x.id === s.closest('.bi').dataset.id); if (it) { it.size = s.value; renderSlots(); } });
  $('#slots').addEventListener('click', e => { const b = e.target.closest('[data-un]'); if (!b) return; const [k, id] = b.dataset.un.split(':'); sel[k] = sel[k].filter(s => s.id !== id); renderBList(); renderSlots(); });
  $('#bAdd').addEventListener('click', () => {
    [...sel.shorts, ...sel.tops].forEach(s => add(s.id, s.size, { bundle: 1, unit: +(by(s.id).p * .85).toFixed(2), silent: 1 }));
    sel.shorts = []; sel.tops = []; bt = 'shorts'; $$('#btabs button').forEach((x, i) => x.classList.toggle('is-on', !i));
    renderBList(); renderSlots(); toast('3-pack added. You saved 15%'); openCart();
  });
  renderBList(); renderSlots();

  /* =========================================================
     Fit + ship
     ========================================================= */
  const FS = ['XXS', 'XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'];
  const fit = () => {
    const r = $('#waist'), w = +r.value, pref = $('input[name=pref]:checked').value;
    r.style.setProperty('--p', ((w - 24) / 24 * 100) + '%');
    $('#waistOut').textContent = w + '"';
    let i = w <= 27 ? 0 : w <= 29 ? 1 : w <= 32 ? 2 : w <= 36 ? 3 : w <= 39 ? 4 : w <= 42 ? 5 : w <= 45 ? 6 : 7;
    i = pref === 'y' ? 0 : Math.min(7, i + +pref);
    const el = $('#fitSize');
    if (el.textContent !== FS[i]) { el.textContent = FS[i]; if (window.gsap && !reduce) gsap.fromTo(el, { scale: .5, opacity: 0 }, { scale: 1, opacity: 1, duration: .5, ease: 'back.out(2.2)' }); }
    $('#fitNote').textContent = pref === 'y' ? 'A Youth Large is about a Rettro XXS ("a perfect fit," Alex M.).' : `Our pick for a ${w}" waist${pref === '1' ? ', roomier fit' : ''}. Elastic waist and drawstring for an easy fit.`;
  };
  $('#fitForm').addEventListener('input', fit); fit();
  const TL = {
    now: [['Day 0', 'Order confirmed by email + SMS'], ['Day 1', 'Packed and shipped from Las Vegas'], ['Day 2–3', 'Delivered with free 2-day shipping over $150']],
    pre: [['Day 0', 'Size and price locked in'], ['Week 1', 'Production begins'], ['Wk 2–4', 'Made and quality checked'], ['Wk 3–6', 'Shipped with tracking']]
  };
  const renderTL = k => { $('#tl').innerHTML = TL[k].map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join(''); if (window.gsap && !reduce) gsap.from('#tl li', { x: 20, opacity: 0, stagger: .06, duration: .5, ease: 'power3.out' }); };
  $('#shipTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#shipTabs button').forEach(x => x.classList.toggle('is-on', x === b)); renderTL(b.dataset.s); });
  $('#tl').innerHTML = TL.now.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('');

  /* ---------- community ---------- */
  const CM = [['mexico-models-2.jpg', 'mexico-aztec'], ['snake-royal-chair.jpg', 'snake-royal'], ['usa-model--football.jpg', 'usa-5'], ['dragon-gold-chair-square-product.jpg', 'dragon-gold'], ['what-the-snake-fence-square.jpg', 'what-the-snake'], ['mamba-red-chair-square-product.jpg', 'mamba-red'], ['forest-green-cement-green-rack_7b44847b-60d1-4b66-b65a-f69800975785.jpg', 'forest-paisley'], ['chi-may-13.jpg', 'chi-black-paisley']];
  $('#cm').innerHTML = CM.map(([f, id]) => { const x = by(id); return `<figure class="cm__it rv" style="margin:0"><img src="${CDN}${f}?width=640" alt="${x.n} styled" loading="lazy"><figcaption class="cm__b"><div><b>${x.n}</b><span>${money(x.p)}</span></div><button class="plus" data-quick="${x.id}" aria-label="Quick add ${x.n}">+</button></figcaption></figure>`; }).join('');

  /* =========================================================
     Quick add
     ========================================================= */
  const qa = $('#qa'); let qId = null, qSize = null;
  function openQA(id) {
    const x = by(id); if (!x) return;
    if (x.s.length === 1) { add(id, x.s[0]); return; }
    qId = id; qSize = null;
    const w = $('#qaImgWrap'); w.style.setProperty('--c', x.c); w.classList.toggle('qa__img--photo', !!x.photo);
    $('#qaImg').src = src(x, 900); $('#qaImg').alt = x.n;
    $('#qaType').textContent = x.t; $('#qaName').textContent = x.n; $('#qaPrice').innerHTML = priceHTML(x);
    $('#qaSizes').innerHTML = x.s.map(s => `<button class="sz" data-s="${s}">${s}</button>`).join('');
    const a = $('#qaAdd'); a.disabled = true; a.textContent = 'Select a size';
    qa.classList.add('show'); qa.setAttribute('aria-hidden', 'false'); lock(true);
  }
  const closeQA = () => { if (!qa.classList.contains('show')) return; qa.classList.remove('show'); qa.setAttribute('aria-hidden', 'true'); if (!$('#cart').classList.contains('show')) lock(false); };
  $('#qaSizes').addEventListener('click', e => { const b = e.target.closest('.sz'); if (!b) return; $$('#qaSizes .sz').forEach(z => z.classList.toggle('is-on', z === b)); qSize = b.dataset.s; const a = $('#qaAdd'); a.disabled = false; a.textContent = `Add to bag · ${money(by(qId).p)}`; });
  $('#qaAdd').addEventListener('click', () => { if (!qSize) return; closeQA(); add(qId, qSize); });
  qa.addEventListener('click', e => { if (e.target === qa || e.target.closest('[data-close]')) closeQA(); });
  document.addEventListener('click', e => { const q = e.target.closest('[data-quick]'); if (!q || e.target.closest('[data-add]')) return; e.preventDefault(); openQA(q.dataset.quick); });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches && e.target.matches('.pc__media')) openQA(e.target.dataset.quick); });

  /* =========================================================
     Cart
     ========================================================= */
  let cart = []; try { cart = JSON.parse(localStorage.getItem('rettroB') || '[]').filter(i => by(i.id)); } catch (e) {}
  const save = () => { try { localStorage.setItem('rettroB', JSON.stringify(cart)); } catch (e) {} };
  const cartEl = $('#cart'), veil = $('#veil');
  function openCart() { cartEl.classList.add('show'); veil.classList.add('show'); cartEl.setAttribute('aria-hidden', 'false'); lock(true); }
  const closeCart = () => { if (!cartEl.classList.contains('show')) return; cartEl.classList.remove('show'); veil.classList.remove('show'); cartEl.setAttribute('aria-hidden', 'true'); lock(false); };
  $('#cartBtn').addEventListener('click', openCart);
  veil.addEventListener('click', closeCart);
  cartEl.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeCart(); });

  function add(id, size, o = {}) {
    const x = by(id); if (!x) return;
    const key = `${id}|${size}|${o.bundle ? 'b' : ''}`, ex = cart.find(i => i.key === key);
    if (ex) ex.qty++; else cart.push({ key, id, size, qty: 1, unit: o.unit ?? x.p, bundle: !!o.bundle });
    save(); renderCart();
    const b = $('#cartBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
    if (!o.silent) { toast(`Added ${x.n}${size !== 'One size' ? ' · ' + size : ''}`); openCart(); }
  }
  const UPS = ['hat-black-gold', 'hoodie-bolts', 'hat-purple-gold', 'what-the-snake', 'mamba-pink', 'usa-gradient', 'powder-bolts'];
  const seen = new Set(cart.map(i => i.key));
  function renderCart() {
    const n = cart.reduce((a, i) => a + i.qty, 0), sub = cart.reduce((a, i) => a + i.unit * i.qty, 0);
    const sv = cart.reduce((a, i) => a + (ref(by(i.id)) - i.unit) * i.qty, 0), prot = n && $('#prot').checked ? PROTECT : 0;
    $('#cartCount').textContent = n; $('#cartN').textContent = n; cartEl.classList.toggle('empty', !n);
    $('#cItems').innerHTML = cart.map(i => { const x = by(i.id), r = ref(x), nw = !seen.has(i.key); seen.add(i.key);
      return `<div class="ci${nw ? ' new' : ''}" data-key="${i.key}"><div class="ci__img" style="--c:${x.c}"><img src="${x.photo ? src(x, 300) : src(x)}" alt="${x.n}" ${x.photo ? 'style="width:100%;height:100%;object-fit:cover;border-radius:12px"' : ''}></div><div>
      <div class="ci__top"><div><h4>${x.n}</h4><p class="ci__meta">${x.t}${i.size !== 'One size' ? ' · Size ' + i.size : ''}</p>${i.bundle ? '<span class="ci__tag">3-pack −15%</span>' : ''}</div><button class="ci__rm" data-rm aria-label="Remove ${x.n}"><svg><use href="#x"/></svg></button></div>
      <div class="ci__bot"><div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span>${i.qty}</span><button data-q="1" aria-label="Increase">+</button></div><div class="ci__pr">${money2(i.unit * i.qty)}${r > i.unit ? `<s>${money2(r * i.qty)}</s>` : ''}</div></div></div></div>`; }).join('');
    const left = Math.max(0, FREE - sub);
    $('#shipFill').style.width = Math.min(100, sub / FREE * 100) + '%'; $('#ship').classList.toggle('done', n > 0 && !left);
    $('#shipMsg').innerHTML = !n ? 'Spend <b>$150</b> for free 2-day shipping' : left ? `You're <b>${money2(left)}</b> away from free 2-day shipping` : '🎉 You unlocked <b>free 2-day shipping</b>';
    $('#cSave').textContent = money2(sv); $('#cSub').textContent = money2(sub + prot);
    const inC = new Set(cart.map(i => i.id)), ups = UPS.filter(id => !inC.has(id)).slice(0, 6);
    $('#upsTitle').textContent = n ? 'Complete the fit' : 'Customer favorites';
    $('#upsTrack').innerHTML = ups.map(id => { const x = by(id);
      const s = x.s.length > 1 ? `<select aria-label="Size for ${x.n}">${x.s.map(z => `<option ${z === 'M' ? 'selected' : ''}>${z}</option>`).join('')}</select>` : '<select disabled aria-label="One size"><option>One size</option></select>';
      return `<div class="uc" data-id="${id}" style="--c:${x.c}"><div class="uc__img"><img src="${src(x)}" alt="${x.n}" loading="lazy">${x.tags.includes('tops') ? '<span class="tag tag--gold">Pairs well</span>' : off(x) ? `<span class="tag tag--sale">-${off(x)}%</span>` : ''}</div>
      <div class="uc__b"><h6>${x.n}</h6><div class="p">${priceHTML(x)}</div><div class="uc__row">${s}<button data-ua>Add</button></div></div></div>`; }).join('');
    $('#ups').style.display = ups.length ? '' : 'none';
  }
  $('#cItems').addEventListener('click', e => {
    const r = e.target.closest('.ci'); if (!r) return; const it = cart.find(i => i.key === r.dataset.key); if (!it) return;
    if (e.target.closest('[data-rm]')) cart = cart.filter(i => i !== it);
    const q = e.target.closest('[data-q]'); if (q) { it.qty += +q.dataset.q; if (it.qty < 1) cart = cart.filter(i => i !== it); }
    save(); renderCart();
  });
  $('#upsTrack').addEventListener('click', e => {
    const b = e.target.closest('[data-ua]'); if (!b) return; const c = b.closest('.uc'), x = by(c.dataset.id);
    add(x.id, x.s.length > 1 ? $('select', c).value : x.s[0], { silent: 1 }); toast(`Added ${x.n}`);
  });
  $('#upNext').addEventListener('click', () => $('#upsTrack').scrollBy({ left: 182 }));
  $('#upPrev').addEventListener('click', () => $('#upsTrack').scrollBy({ left: -182 }));
  $('#prot').addEventListener('change', renderCart);
  $('#checkout').addEventListener('click', () => toast('Concept demo: this goes to Shopify checkout'));
  $$('.xpay button').forEach(b => b.addEventListener('click', () => toast(`Concept demo: ${b.textContent}`)));
  renderCart();

  /* ---------- menu + search ---------- */
  const menu = $('#menu');
  const closeMenu = () => { if (!menu.classList.contains('show')) return; menu.classList.remove('show'); menu.setAttribute('aria-hidden', 'true'); lock(false); };
  $('#burger').addEventListener('click', () => { menu.classList.add('show'); menu.setAttribute('aria-hidden', 'false'); lock(true); });
  menu.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeMenu(); });
  const srch = $('#search'), sIn = $('#sIn'), sRes = $('#sRes');
  const doSearch = q => { q = q.trim().toLowerCase();
    const L = (q ? P.filter(x => (x.n + ' ' + x.t + ' ' + x.tags.join(' ')).toLowerCase().includes(q)) : P.filter(x => !x.photo).slice(0, 8)).slice(0, 12);
    sRes.innerHTML = L.length ? L.map(x => `<button class="sr" data-quick="${x.id}" style="--c:${x.c}"><div class="sr__img ${x.photo ? 'sr__img--photo' : ''}"><img src="${src(x, 300)}" alt=""></div><div><b>${x.n}</b><span>${money(x.p)}</span></div></button>`).join('') : '<p style="grid-column:1/-1;color:var(--mut);padding:14px">No matches. Try "Mamba" or "Bolts".</p>'; };
  const openS = () => { srch.classList.add('show'); srch.setAttribute('aria-hidden', 'false'); doSearch(''); lock(true); setTimeout(() => sIn.focus(), 120); };
  const closeS = () => { if (!srch.classList.contains('show')) return; srch.classList.remove('show'); srch.setAttribute('aria-hidden', 'true'); sIn.value = ''; if (!qa.classList.contains('show')) lock(false); };
  $('#searchBtn').addEventListener('click', openS);
  sIn.addEventListener('input', () => doSearch(sIn.value));
  srch.addEventListener('click', e => {
    if (e.target === srch || e.target.closest('[data-close]')) closeS();
    const p = e.target.closest('.search__pop button'); if (p) { sIn.value = p.textContent; doSearch(p.textContent); }
    if (e.target.closest('.sr')) { srch.classList.remove('show'); srch.setAttribute('aria-hidden', 'true'); sIn.value = ''; }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeQA(); closeCart(); closeMenu(); closeS(); } });

  $('#newsForm').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast("You're on the list. Watch for the next drop."); });

  /* ---------- CRO notes ---------- */
  $$('[data-cro]').forEach((el, i) => { const d = document.createElement('div'); d.className = 'cro-note'; d.innerHTML = `<b>CRO note ${String(i + 1).padStart(2, '0')}</b>${el.dataset.cro}`; el.appendChild(d); });
  const croBtn = $('#croBtn');
  croBtn.addEventListener('click', () => { const on = document.body.classList.toggle('cro'); croBtn.setAttribute('aria-pressed', on); $('span', croBtn).textContent = on ? 'Hide notes' : 'CRO notes'; });
  if (location.hash === '#cro') croBtn.click();

  /* ---------- counters ---------- */
  const countUp = el => { const to = +el.dataset.to, dec = +(el.dataset.dec || 0), t0 = performance.now();
    const f = t => { const k = Math.min(1, (t - t0) / 1500), v = to * (1 - Math.pow(1 - k, 4)); el.textContent = dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US'); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const cio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { cio.unobserve(e.target); countUp(e.target); } }), { threshold: .4 });
  $$('.count').forEach(c => cio.observe(c));

  /* =========================================================
     Motion
     ========================================================= */
  onScroll(); queue();
  if (!window.gsap || reduce) { $$('.rv').forEach(r => r.classList.remove('rv')); return; }
  gsap.registerPlugin(ScrollTrigger);
  if (lenis) lenis.on('scroll', ScrollTrigger.update);

  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from('.hdr__pill', { y: -30, opacity: 0, duration: 1 }, 0)
    .from('.hero__title .ln>span', { yPercent: 110, duration: 1.1, stagger: .08 }, .1)
    .from('.studio__card', { clipPath: 'inset(18% 10% 18% 10% round 40px)', duration: 1.4, ease: 'power4.inOut' }, 0)
    .from('#stImg', { y: 120, rotate: -8, scale: .8, opacity: 0, duration: 1.4 }, .45)
    .from('#stWord', { opacity: 0, letterSpacing: '.2em', duration: 1.6 }, .4)
    .from('.pill, .hero__sub, .hero__ctas, .proof', { y: 24, opacity: 0, duration: .9, stagger: .07 }, .4)
    .from('.buy', { y: 40, opacity: 0, duration: 1 }, .9)
    .from('.studio__top, .studio__gsm', { opacity: 0, y: -10, duration: .8 }, 1)
    .from('.sw', { y: 20, opacity: 0, stagger: .05, duration: .7 }, 1)
    .from('.bento__it', { y: 30, opacity: 0, stagger: .07, duration: .9 }, 1.1);

  if (fine) {
    const img = $('#stImg'), card = $('#studioCard');
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
      gsap.to(img, { rotateY: dx * 16, rotateX: -dy * 10, x: dx * 24, y: dy * 14, duration: 1, ease: 'power3.out', transformPerspective: 900 });
      gsap.to('#stWord', { x: -dx * 40, duration: 1.4, ease: 'power3.out' });
    });
    card.addEventListener('pointerleave', () => gsap.to(img, { rotateY: 0, rotateX: 0, x: 0, y: 0, duration: 1.2, ease: 'elastic.out(1,.6)' }));
  }
  gsap.to('.studio__card', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });

  $$('.h2, .h3').forEach(h => gsap.from(h, { y: 50, opacity: 0, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 90%' } }));
  ScrollTrigger.batch('.rv', { start: 'top 92%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .9, stagger: .07, ease: 'power3.out', onComplete() { b.forEach(x => x.classList.remove('rv')); } }) });
  gsap.from('.pc', { x: 80, opacity: 0, stagger: .06, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '#rail', start: 'top 85%' } });
  gsap.from('.tour__card', { scale: .92, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.tour', start: 'top 80%' } });
  gsap.from('.match__grid', { scale: .96, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '#match', start: 'top 80%' } });
  gsap.from('.score', { x: -40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '#reviews', start: 'top 80%' } });
  gsap.from('.bpick, .bsum', { y: 50, opacity: 0, stagger: .1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.bgrid', start: 'top 85%' } });
  gsap.from('.fitcard, .shipcard', { y: 50, opacity: 0, stagger: .1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '#fit', start: 'top 80%' } });
  gsap.from('.final__card', { clipPath: 'inset(10% 6% 10% 6% round 48px)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: '#news', start: 'top 80%' } });
  gsap.from('.ftr__word', { yPercent: 30, opacity: 0, duration: 1.4, ease: 'power4.out', scrollTrigger: { trigger: '.ftr__word', start: 'top 95%' } });

  if (fine) $$('.btn--ink, .btn--gold, .bagbtn').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .15, y: (e.clientY - r.top - r.height / 2) * .25, duration: .4 }); });
    b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }));
  });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
