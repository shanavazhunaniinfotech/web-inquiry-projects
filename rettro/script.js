/* =========================================================
   RETTRO · "Hall of Fame" homepage concept (v2)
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
  const desk = () => innerWidth > 1024;
  if (reduce) document.documentElement.classList.add('reduced');

  const FREE = 150, PROTECT = 2.99;
  const AD = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'], ADX = ['XXS', ...AD], FIVE = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'];

  /* ---------- catalogue ---------- */
  const P = [
    { id: 'mamba-green', n: 'Mamba Green', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#6BD12A', s: AD, tags: ['mamba'], low: 1, word: 'MAMBA' },
    { id: 'what-the-snake', n: 'What The Snake', t: 'Heavyweight Mesh Shorts', p: 20, w: 80, c: '#F2762E', s: ADX, tags: ['mamba', 'snake', 'deal'], low: 1, word: 'SNAKE', badge: 'Most reviewed' },
    { id: 'mamba-pink', n: 'Mamba Pink', t: 'Heavyweight Mesh Shorts', p: 20, w: 80, c: '#F06FAF', s: ADX, tags: ['mamba', 'deal'], low: 1, word: 'PINK' },
    { id: 'cosmic-blue', n: 'Cosmic Blue', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#6A45E0', s: AD, tags: [], word: 'COSMIC' },
    { id: 'snake-blue', n: 'Snake Blue', t: 'Heavyweight Mesh Shorts', p: 20, w: 80, c: '#2B4FE0', s: ADX, tags: ['mamba', 'snake', 'deal'] },
    { id: 'mamba-red', n: 'Mamba Red', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#E8432A', s: AD, tags: ['mamba'], low: 1, badge: 'Best seller' },
    { id: 'usa-gradient', n: 'USA Gradient Stars', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#3A4FB8', s: AD, tags: ['intl', 'usa'] },
    { id: 'powder-bolts', n: 'Powder Bolts', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#3FA9F5', s: AD, tags: ['bolts'] },
    { id: 'mexico-aztec', n: 'Mexico Aztec Green', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#1E8C55', s: AD, tags: ['intl'] },
    { id: 'brasil-diamond', n: 'Brasil Diamond', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#E8C200', s: AD, tags: ['intl'], low: 1 },
    { id: 'liberty-mint', n: 'Liberty Mint Camo', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#3FD0B0', s: AD, tags: ['mamba'] },
    { id: 'viper-black', n: 'Viper Black', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#77736b', s: AD, tags: ['mamba'], badge: 'Best seller' },
    { id: 'golden-gate', n: 'Golden Gate Black', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#A8322B', s: AD, tags: ['bolts'], low: 1 },
    { id: 'bred', n: 'BRED', t: 'Heavyweight Mesh Shorts', p: 48, w: 80, c: '#C8102E', s: ADX, tags: ['deal'] },
    { id: 'venom-purple', n: 'Venom Purple', t: 'Heavyweight Mesh Shorts', p: 80, w: 0, c: '#7B3FD6', s: AD, tags: ['mamba'], badge: 'Limited' },
    { id: 'usa-5', n: 'USA Stars & Stripes', t: '5" Mesh Shorts', p: 50, w: 60, c: '#D7263D', s: FIVE, tags: ['intl', 'usa', 'deal', 'five'] },
    { id: 'hat-purple-gold', n: 'Kobe Halo Snapback, Purple/Gold', t: 'Snapback Hat', p: 50, w: 0, c: '#7B3FD6', s: ['One size'], tags: ['tops'] },
    { id: 'hat-black-gold', n: 'Kobe Halo Snapback, Black/Gold', t: 'Snapback Hat', p: 50, w: 0, c: '#C9A23A', s: ['One size'], tags: ['tops'] },
    { id: 'hoodie-bolts', n: 'Black Bolts Heavyweight Hoodie', t: 'Cotton Hoodie', p: 99, w: 120, c: '#E0B030', s: ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'], tags: ['tops'] },
    // lifestyle-photo products (no cut-out): used in community + search
    { id: 'forest-paisley', n: 'Forest Green Paisley', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#1F4D36', s: AD, tags: ['paisley'], photo: 'forest-green-paisley-hang.jpg' },
    { id: 'snake-royal', n: 'Snake Royal', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#2448C9', s: AD, tags: ['mamba'], photo: 'snake-royal-chair.jpg' },
    { id: 'dragon-gold', n: 'Dragon Gold', t: 'Heavyweight Mesh Shorts', p: 80, w: 0, c: '#F2A900', s: AD, tags: ['mamba'], photo: 'dragon-gold-chair-square-product.jpg' },
    { id: 'chi-black-paisley', n: 'Chi Black Paisley', t: 'Heavyweight Mesh Shorts', p: 70, w: 80, c: '#555', s: AD, tags: ['paisley'], photo: 'chi-black-paisley_b6c8d6dd-14d4-4270-82c0-718295af8073.jpg' }
  ];
  const by = id => P.find(x => x.id === id);
  const src = (x, w = 700) => x.photo ? `${CDN}${x.photo}?width=${w}` : `img/${x.id}.webp`;
  const off = x => x.w > x.p ? Math.round((1 - x.p / x.w) * 100) : 0;
  const ref = x => Math.max(x.w || 0, x.p);

  /* ---------- toast ---------- */
  const toastEl = $('#toast'); let tT;
  const toast = m => { toastEl.textContent = m; toastEl.classList.add('show'); clearTimeout(tT); tT = setTimeout(() => toastEl.classList.remove('show'), 2600); };

  /* ---------- countdown to 10AM PST ---------- */
  const tick = () => {
    const now = new Date(), t = new Date(now); t.setUTCHours(18, 0, 0, 0); if (t <= now) t.setUTCDate(t.getUTCDate() + 1);
    let s = Math.floor((t - now) / 1000); const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60); s -= m * 60;
    const pad = n => String(n).padStart(2, '0');
    $('[data-t=h]').textContent = pad(h); $('[data-t=m]').textContent = pad(m); $('[data-t=s]').textContent = pad(s);
  };
  tick(); setInterval(tick, 1000);

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ lerp: .1, smoothWheel: true });
    if (window.gsap) { gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  const lock = on => { if (lenis) on ? lenis.stop() : lenis.start(); document.body.style.overflow = on ? 'hidden' : ''; };
  const goTo = sel => { const el = $(sel); if (!el) return; lenis ? lenis.scrollTo(el, { offset: -70, duration: 1.4 }) : el.scrollIntoView({ behavior: 'smooth' }); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const h = a.getAttribute('href'); if (h.length < 2) { e.preventDefault(); return; }
    e.preventDefault(); goTo(h);
  });

  /* ---------- header behaviour + mobile sticky ---------- */
  const hero = $('.hero'), ms = $('#msticky'), ftr = $('.ftr'); let lastY = 0;
  const onScroll = () => {
    const y = scrollY, b = document.body;
    b.classList.toggle('scrolled', y > 40);
    b.classList.toggle('hdr-hide', y > innerHeight && y > lastY + 2 && !$('#cart').classList.contains('show'));
    if (y < lastY - 2) b.classList.remove('hdr-hide');
    lastY = y;
    const past = y > hero.offsetHeight - 120, end = y + innerHeight > ftr.offsetTop;
    ms.classList.toggle('show', past && !end);
  };
  addEventListener('scroll', onScroll, { passive: true });

  /* =========================================================
     HERO showroom
     ========================================================= */
  const FEAT = ['mamba-green', 'what-the-snake', 'mamba-pink', 'cosmic-blue'];
  let hi = 0, hSize = null, hTimer = null, hPaused = false;
  const rail = $('#heroRail');
  rail.innerHTML = FEAT.map((id, i) => { const x = by(id); return `<button class="rail__it ${i ? '' : 'is-on'}" role="tab" data-i="${i}" style="--c:${x.c}" aria-label="${x.n}"><span class="rail__th"><img src="${src(x)}" alt=""></span><span class="rail__tx"><small>0${i + 1}</small><b>${x.n}</b></span><span class="rail__pg"><i></i></span></button>`; }).join('');
  FEAT.forEach(id => { const im = new Image(); im.src = src(by(id)); });

  const renderBuy = () => {
    const x = by(FEAT[hi]);
    $('#bbNo').textContent = $('#heroNo').textContent = '0' + (hi + 1);
    $('#bbName').textContent = x.n;
    $('#bbPrice').textContent = money(x.p);
    $('#bbWas').textContent = x.w > x.p ? money(x.w) : '';
    $('#bbSave').style.display = off(x) ? '' : 'none';
    $('#bbSave').textContent = `Save ${money(x.w - x.p)}`;
    $('#bbStock').textContent = x.low ? 'Selling fast' : 'In stock';
    $('#bbSizes').innerHTML = x.s.map(s => `<button class="sz" role="radio" aria-checked="false" data-s="${s}">${s}</button>`).join('');
    hSize = null; $('#bbAddTxt').textContent = 'Select a size';
    $('#msImg').src = src(x); $('#msName').textContent = x.n; $('#msPrice').textContent = money(x.p);
  };
  const setHero = (i, instant) => {
    hi = i; const x = by(FEAT[i]);
    hero.style.setProperty('--acc', x.c);
    $$('.rail__it').forEach((b, k) => b.classList.toggle('is-on', k === i));
    const img = $('#heroImg'), word = $('#heroWord span');
    if (window.gsap && !instant && !reduce) {
      gsap.timeline()
        .to(img, { x: -60, opacity: 0, rotate: -6, duration: .45, ease: 'power3.in' })
        .to(word, { yPercent: 30, opacity: 0, duration: .4, ease: 'power3.in' }, 0)
        .add(() => { img.src = src(x); img.alt = `${x.n} heavyweight mesh shorts`; word.textContent = x.word; renderBuy(); })
        .fromTo(img, { x: 80, rotate: 6, opacity: 0 }, { x: 0, rotate: 0, opacity: 1, duration: .9, ease: 'power4.out' })
        .fromTo(word, { yPercent: -30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .9, ease: 'power4.out' }, '<');
      gsap.fromTo('#buybox', { y: 10 }, { y: 0, duration: .8, ease: 'power3.out' });
    } else { img.src = src(x); word.textContent = x.word; renderBuy(); }
    startProgress();
  };
  const startProgress = () => {
    $$('.rail__pg i').forEach(i => { i.style.transition = 'none'; i.style.width = '0'; });
    clearTimeout(hTimer);
    if (hPaused) return;
    const bar = $$('.rail__pg i')[hi]; void bar.offsetWidth;
    bar.style.transition = 'width 7s linear'; bar.style.width = '100%';
    hTimer = setTimeout(() => setHero((hi + 1) % FEAT.length), 7000);
  };
  const pauseHero = () => { hPaused = true; clearTimeout(hTimer); $$('.rail__pg i').forEach(i => { const w = getComputedStyle(i).width; i.style.transition = 'none'; i.style.width = w; }); };
  rail.addEventListener('click', e => { const b = e.target.closest('.rail__it'); if (b) { hPaused = true; setHero(+b.dataset.i); } });
  $('#bbSizes').addEventListener('click', e => {
    const b = e.target.closest('.sz'); if (!b) return; pauseHero();
    $$('#bbSizes .sz').forEach(z => { z.classList.toggle('is-on', z === b); z.setAttribute('aria-checked', z === b); });
    hSize = b.dataset.s; $('#bbAddTxt').textContent = `Add to bag · ${money(by(FEAT[hi]).p)}`;
  });
  $('#bbAdd').addEventListener('click', () => {
    if (!hSize) { const b = $('#bbAdd'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); toast('Pick your size first'); return; }
    add(FEAT[hi], hSize);
  });
  $('#buybox').addEventListener('pointerenter', pauseHero);
  $('#msBtn').addEventListener('click', () => openQA(FEAT[hi]));
  renderBuy(); hero.style.setProperty('--acc', by(FEAT[0]).c);

  /* =========================================================
     Product grid
     ========================================================= */
  const gridItems = P.filter(x => !x.photo && !x.tags.includes('tops'));
  const card = (x, i) => `<article class="pc rv" data-tags="${x.tags.join(' ')}" style="--c:${x.c}">
      <div class="pc__media" data-cursor="View" data-quick="${x.id}">
        <span class="pc__num">${String(i + 1).padStart(2, '0')}</span>
        <div class="pc__badges">${off(x) ? `<span class="tag tag--sale">-${off(x)}%</span>` : ''}${x.badge ? `<span class="tag ${x.badge === 'Limited' ? 'tag--gold' : ''}">${x.badge}</span>` : ''}</div>
        <div class="pc__img"><img src="${src(x)}" alt="${x.n} ${x.t}" loading="lazy"></div>
        <div class="pc__quick" data-nocursor><p>Quick add · pick size</p><div>${x.s.map(s => `<button data-add="${x.id}" data-size="${s}">${s}</button>`).join('')}</div></div>
        <button class="pc__plus" data-quick="${x.id}" aria-label="Quick add ${x.n}">+</button>
      </div>
      <div class="pc__info"><div><h3>"${x.n}"</h3><p>${x.t}</p>${x.low ? '<span class="pc__low">Selling fast</span>' : ''}</div>
      <div class="pc__pr"><b>${money(x.p)}</b>${x.w > x.p ? `<s>${money(x.w)}</s>` : ''}</div></div>
    </article>`;
  const grid = $('#pgrid');
  grid.innerHTML = gridItems.map(card).join('');
  let filt = 'all', shown = 8;
  const applyF = () => {
    let n = 0;
    $$('.pc', grid).forEach(c => {
      const ok = filt === 'all' || c.dataset.tags.split(' ').includes(filt);
      const vis = ok && n < shown; if (ok) n++;
      c.classList.toggle('hide', !vis);
      if (vis && c.classList.contains('rv') && c.dataset.seen) { c.classList.remove('rv'); }
    });
    $('#more').style.display = n > shown ? '' : 'none';
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  };
  const setF = f => {
    filt = f; shown = 8;
    $$('#filters button').forEach(b => b.classList.toggle('is-on', b.dataset.f === f));
    $$('.pc', grid).forEach(c => { c.dataset.seen = 1; });
    applyF();
    if (window.gsap && !reduce) gsap.fromTo($$('.pc:not(.hide)', grid), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: .05, duration: .7, ease: 'power3.out' });
  };
  $('#filters').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setF(b.dataset.f); });
  $('#more').addEventListener('click', () => { shown += 8; $$('.pc', grid).forEach(c => { c.dataset.seen = 1; }); applyF(); });
  grid.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) { e.stopPropagation(); add(a.dataset.add, a.dataset.size); }
  }, true);
  applyF();

  /* =========================================================
     Drops (horizontal)
     ========================================================= */
  const DROPS = [
    { t: 'Mamba', s: '58 styles', f: 'mamba', id: 'mamba-red', c: '#E8432A' },
    { t: 'Snake', s: 'What The series', f: 'snake', id: 'what-the-snake', c: '#2B4FE0' },
    { t: "Int'l Football", s: '27 nations', f: 'intl', id: 'brasil-diamond', c: '#1E8C55' },
    { t: 'Bolts', s: '13 styles', f: 'bolts', id: 'powder-bolts', c: '#3FA9F5' },
    { t: 'Stars & Stripes', s: 'USA drop', f: 'usa', id: 'usa-gradient', c: '#3A4FB8' },
    { t: 'Hats & Hoodies', s: 'Complete the fit', f: 'tops', id: 'hoodie-bolts', c: '#C9A23A' }
  ];
  $('#dropsTrack').innerHTML = DROPS.map((d, i) => `<a class="drop" href="#rotation" data-f="${d.f}" style="--c:${d.c}" data-cursor="Shop">
    <div class="drop__n">0${i + 1}<span>${d.s}</span></div>
    <div class="drop__img"><img src="img/${d.id}.webp" alt="" loading="lazy"></div>
    <h3 class="drop__t">${d.t}</h3>
    <span class="drop__cta">Shop the drop →</span></a>`).join('');
  $('#dropsTrack').addEventListener('click', e => {
    const d = e.target.closest('.drop'); if (!d) return;
    const f = d.dataset.f;
    if (f === 'tops') { setTimeout(() => goTo('#bundle'), 0); return; }
    setF(f);
  });

  /* =========================================================
     Anatomy lines
     ========================================================= */
  const PTS = [[.52, .80], [.70, .38], [.40, .50], [.24, .69], [.64, .70]];
  const drawAnat = () => {
    const box = $('#anat'), svg = $('#anatLines'), img = $('.anat__img img');
    if (!desk() || !img.complete) { svg.innerHTML = ''; return; }
    const B = box.getBoundingClientRect(), I = img.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${B.width} ${B.height}`);
    let html = '';
    $$('.anat__lbl').forEach(l => {
      const k = +l.dataset.p, L = l.getBoundingClientRect(), h = $('h4', l).getBoundingClientRect();
      const left = L.left + L.width / 2 < B.left + B.width / 2;
      const sx = (left ? L.right + 12 : L.left - 12) - B.left, sy = h.top + h.height / 2 - B.top;
      const px = I.left + I.width * PTS[k][0] - B.left, py = I.top + I.height * PTS[k][1] - B.top;
      const mx = left ? sx + 40 : sx - 40;
      html += `<path d="M${sx} ${sy} H${mx} L${px} ${py}"/><circle cx="${px}" cy="${py}" r="5"/><circle class="ring" cx="${px}" cy="${py}" r="12"/>`;
    });
    svg.innerHTML = html;
    if (window.gsap && !reduce) {
      $$('path', svg).forEach(p => { const len = p.getTotalLength(); p.style.strokeDasharray = len; p.style.strokeDashoffset = anatShown ? 0 : len; });
      if (!anatShown) $$('circle', svg).forEach(c => c.style.opacity = 0);
    }
  };
  let anatShown = false;
  const showAnat = () => {
    if (anatShown) return; anatShown = true;
    if (!window.gsap || reduce) return;
    gsap.to('#anatLines path', { strokeDashoffset: 0, duration: 1.4, stagger: .15, ease: 'power3.inOut' });
    gsap.to('#anatLines circle', { opacity: 1, duration: .5, stagger: .08, delay: .9 });
    gsap.from('.anat__lbl', { opacity: 0, y: 20, stagger: .12, duration: .9, ease: 'power3.out' });
  };

  /* =========================================================
     Match your kicks
     ========================================================= */
  const KICKS = [
    { n: 'Grinch Green', d: 'Volt + green', c: ['#6BD12A', '#F4E21C'], m: '#4FA81F', ids: ['mamba-green', 'liberty-mint', 'mexico-aztec'] },
    { n: 'What The', d: 'Multi-color', c: ['#F2762E', '#2B4FE0'], m: '#E0662A', ids: ['what-the-snake', 'snake-blue', 'cosmic-blue'] },
    { n: 'Think Pink', d: 'Pink + black', c: ['#F06FAF', '#111'], m: '#D9579A', ids: ['mamba-pink', 'viper-black', 'hat-black-gold'] },
    { n: 'Bred', d: 'Black + red', c: ['#C8102E', '#111'], m: '#B3122A', ids: ['bred', 'mamba-red', 'golden-gate'] },
    { n: 'Purple & Gold', d: 'Showtime', c: ['#7B3FD6', '#F2C500'], m: '#6A36C0', ids: ['venom-purple', 'hat-purple-gold', 'cosmic-blue'] },
    { n: 'Patriot', d: 'Red, white + blue', c: ['#2B4FE0', '#D7263D'], m: '#2F48B5', ids: ['usa-gradient', 'usa-5', 'snake-blue'] }
  ];
  $('#kicks').innerHTML = KICKS.map((k, i) => `<button class="kick ${i ? '' : 'is-on'}" role="radio" aria-checked="${!i}" data-k="${i}" style="--c1:${k.c[0]};--c2:${k.c[1]}"><i></i><span><b>${k.n}</b><small>${k.d}</small></span></button>`).join('');
  const renderMatch = (i, anim) => {
    const k = KICKS[i]; $('#match').style.setProperty('--m', k.m);
    const h = by(k.ids[0]);
    const html = `<div class="mhero" style="--c:${h.c}"><div class="mhero__img"><img src="${src(h)}" alt="${h.n}"></div>
      <div class="mhero__b"><div><small>Perfect match</small><h4>${h.n}</h4><div class="pr">${money(h.p)}${h.w > h.p ? `<s>${money(h.w)}</s>` : ''}</div></div><button class="btn btn--gold btn--sm" data-quick="${h.id}">Quick add</button></div></div>`;
    const alts = k.ids.slice(1).map(id => { const x = by(id); return `<div class="malt"><div class="malt__img"><img src="${src(x)}" alt="${x.n}" loading="lazy"></div><div class="malt__b"><div><b>${x.n}</b><span>${money(x.p)}</span></div><button class="plusbtn" data-quick="${x.id}" aria-label="Quick add ${x.n}">+</button></div></div>`; }).join('');
    const swap = () => { $('#matchHero').innerHTML = html; $('#matchAlts').innerHTML = alts; };
    if (anim && window.gsap && !reduce) {
      gsap.to('.match__stage', { opacity: 0, y: 16, duration: .25, ease: 'power2.in', onComplete: () => { swap(); gsap.fromTo('.match__stage', { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: .7, ease: 'power4.out' }); gsap.from('.mhero__img img', { scale: .85, rotate: -6, duration: 1, ease: 'power4.out' }); } });
    } else swap();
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
    ['Highest quality shorts I\'ve ever seen', 'These are by far the best quality shorts I\'ve ever seen. Was honestly shocked at how heavy they felt in hand. The construction and materials are A1.', 'Cody', 'what-the-snake'],
    ['Customer for life', 'This is my 6th pair with 14 more in pre-order. Hands down the best shorts on the market. Feels durable and not flimsy. You got a customer for life. 🔥', 'T. D.', 'snake-blue'],
    ['Got my pair!!', 'I was a bit sceptical ordering from a company I found on Instagram, but I\'m so happy I did! Heavy duty, materials are plush. Customer service was impeccable.', 'Joe B.', 'what-the-snake'],
    ['The dopest shorts are here!', 'If you haven\'t copped a pair, you\'re missing out on quality, stitching, design and durability! The dopest in the game! 🫡💯', 'Ducky C.', 'snake-blue'],
    ['Perfect fit for my son', 'Ordered my 9 year old an XXS and it\'s a perfect fit. He\'s normally a Youth Large. The quality is truly top shelf A++.', 'Alex M.', 'what-the-snake'],
    ['Great shorts', 'These match the X-Rays PERFECTLY. Fits well, as I\'m a 36 waist and got a Medium.', 'DrewMonrreal', 'cosmic-blue'],
    ['Day 1', 'I think I\'m addicted, I own 35 pairs of these premium shorts!', 'XxxMovementxxX', 'mamba-green'],
    ['Best brand of shorts', 'Best brand of shorts I\'ve purchased & I\'m at like 13 pairs haha', 'Marcel', 'mamba-pink']
  ];
  const rc = r => { const x = by(r[3]); return `<article class="rc"><span class="stars">★★★★★</span><h4>${r[0]}</h4><p>${r[1]}</p><div class="rc__f"><span class="rc__th" style="--c:${x.c}"><img src="${src(x)}" alt="" loading="lazy"></span><div><b>${r[2]}</b><small>✓ Verified · "${x.n}"</small></div></div></article>`; };
  const row1 = R.slice(0, 4).map(rc).join(''), row2 = R.slice(4).map(rc).join('');
  $('#revRow1').innerHTML = row1 + row1 + row1; $('#revRow2').innerHTML = row2 + row2 + row2;

  /* =========================================================
     Bundle builder
     ========================================================= */
  const BS = ['mamba-green', 'what-the-snake', 'powder-bolts', 'usa-gradient', 'mexico-aztec', 'cosmic-blue'];
  const BT = ['hat-purple-gold', 'hat-black-gold', 'hoodie-bolts'];
  let bt = 'shorts'; const sel = { shorts: [], tops: [] };
  const renderList = () => {
    const ids = bt === 'shorts' ? BS : BT;
    $('#bpList').innerHTML = ids.map(id => {
      const x = by(id), on = sel[bt].find(s => s.id === id);
      const sz = x.s.length > 1 ? `<select data-bs aria-label="Size for ${x.n}">${x.s.map(s => `<option ${(on ? on.size === s : s === 'M') ? 'selected' : ''}>${s}</option>`).join('')}</select>` : '';
      return `<div class="bi ${on ? 'is-on' : ''}" data-id="${id}" role="button" tabindex="0" aria-pressed="${!!on}" style="--c:${x.c}"><div class="bi__img"><img src="${src(x)}" alt="${x.n}" loading="lazy"></div><div class="bi__b"><h5>${x.n}</h5><span>${money(x.p)}</span>${sz}</div></div>`;
    }).join('');
  };
  const renderLock = () => {
    const slots = [sel.shorts[0], sel.shorts[1], sel.tops[0]];
    $('#lockers').innerHTML = slots.map((s, i) => {
      const lbl = i < 2 ? `Shorts ${i + 1}` : 'Hat / hoodie';
      if (!s) return `<div class="locker"><span class="locker__lbl">+ ${lbl}</span></div>`;
      const x = by(s.id);
      return `<div class="locker full" style="--c:${x.c}"><button class="locker__x" data-un="${i < 2 ? 'shorts' : 'tops'}:${s.id}" aria-label="Remove">✕</button><div class="locker__img"><img src="${src(x)}" alt="${x.n}"></div><span class="locker__lbl">${x.n}<br>${s.size !== 'One size' ? 'Size ' + s.size : ''}</span></div>`;
    }).join('');
    const all = [...sel.shorts, ...sel.tops], was = all.reduce((a, s) => a + by(s.id).p, 0);
    $('#bWas').textContent = was ? money(was) : ''; $('#bNow').textContent = money2(was * .85);
    const ready = sel.shorts.length === 2 && sel.tops.length === 1, b = $('#bAdd');
    b.disabled = !ready; b.textContent = ready ? `Add bundle · save ${money2(was * .15)}` : `Pick ${3 - all.length} more`;
    $('#bcS').textContent = `${sel.shorts.length}/2`; $('#bcT').textContent = `${sel.tops.length}/1`;
  };
  const toggleB = el => {
    const id = el.dataset.id, L = sel[bt], max = bt === 'shorts' ? 2 : 1, ix = L.findIndex(s => s.id === id);
    const size = $('[data-bs]', el)?.value || 'One size';
    if (ix > -1) L.splice(ix, 1); else { if (L.length >= max) L.shift(); L.push({ id, size }); }
    renderList(); renderLock();
    if (window.gsap && ix < 0 && !reduce) gsap.from('.locker.full:last-of-type .locker__img, .locker.full .locker__img', { y: 30, opacity: 0, duration: .6, ease: 'back.out(2)', stagger: 0 });
    if (bt === 'shorts' && sel.shorts.length === 2 && !sel.tops.length) setTimeout(() => $('[data-bt=tops]').click(), 380);
  };
  $('.bpick__tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; bt = b.dataset.bt; $$('.bpick__tabs button').forEach(x => x.classList.toggle('is-on', x === b)); renderList(); });
  $('#bpList').addEventListener('click', e => { if (e.target.closest('select')) return; const el = e.target.closest('.bi'); if (el) toggleB(el); });
  $('#bpList').addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('bi')) { e.preventDefault(); toggleB(e.target); } });
  $('#bpList').addEventListener('change', e => { const s = e.target.closest('[data-bs]'); if (!s) return; const it = sel[bt].find(x => x.id === s.closest('.bi').dataset.id); if (it) { it.size = s.value; renderLock(); } });
  $('#lockers').addEventListener('click', e => { const b = e.target.closest('[data-un]'); if (!b) return; const [k, id] = b.dataset.un.split(':'); sel[k] = sel[k].filter(s => s.id !== id); renderList(); renderLock(); });
  $('#bAdd').addEventListener('click', () => {
    [...sel.shorts, ...sel.tops].forEach(s => add(s.id, s.size, { bundle: 1, unit: +(by(s.id).p * .85).toFixed(2), silent: 1 }));
    sel.shorts = []; sel.tops = []; bt = 'shorts'; $$('.bpick__tabs button').forEach((x, i) => x.classList.toggle('is-on', !i));
    renderList(); renderLock(); toast('Bundle added. You saved 15%'); openCart();
  });
  renderList(); renderLock();

  /* =========================================================
     Fit finder
     ========================================================= */
  const FS = ['XXS', 'XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'];
  const fit = () => {
    const r = $('#waist'), w = +r.value, pref = $('input[name=pref]:checked').value;
    r.style.setProperty('--p', ((w - 24) / 24 * 100) + '%');
    $('#waistOut').textContent = w + '"';
    let i = w <= 27 ? 0 : w <= 29 ? 1 : w <= 32 ? 2 : w <= 36 ? 3 : w <= 39 ? 4 : w <= 42 ? 5 : w <= 45 ? 6 : 7;
    if (pref === 'y') i = 0; else i = Math.min(7, i + +pref);
    const el = $('#fitSize'); if (el.textContent !== FS[i]) { el.textContent = FS[i]; if (window.gsap && !reduce) gsap.fromTo(el, { scale: .6, opacity: 0 }, { scale: 1, opacity: 1, duration: .5, ease: 'back.out(2)' }); }
    $('#fitNote').textContent = pref === 'y' ? 'Youth Large is about a Rettro XXS ("a perfect fit," Alex M.).' : `For a ${w}" waist${pref === '1' ? ' with a roomier fit' : ''}. Elastic waist and drawstring for an easy fit.`;
  };
  $('#fitForm').addEventListener('input', fit); fit();

  /* =========================================================
     Community polaroids
     ========================================================= */
  const POL = [['forest-green-cement-green-rack_7b44847b-60d1-4b66-b65a-f69800975785.jpg', 'forest-paisley', -3], ['mexico-models-2.jpg', 'mexico-aztec', 2], ['snake-royal-chair.jpg', 'snake-royal', -2], ['usa-model--football.jpg', 'usa-5', 3], ['dragon-gold-chair-square-product.jpg', 'dragon-gold', -2.5], ['what-the-snake-fence-square.jpg', 'what-the-snake', 2], ['mamba-red-chair-square-product.jpg', 'mamba-red', -1.5], ['chi-may-13.jpg', 'chi-black-paisley', 2.5]];
  $('#polaroids').innerHTML = POL.map(([f, id, r]) => { const x = by(id); return `<figure class="pol" style="--r:${r}deg" data-cursor="Drag"><div class="pol__img"><img src="${CDN}${f}?width=640" alt="${x.n} styled" loading="lazy"></div><figcaption><span>${x.n}<small>Shop the look · ${money(x.p)}</small></span><button class="plusbtn" data-quick="${x.id}" aria-label="Quick add ${x.n}">+</button></figcaption></figure>`; }).join('');
  // drag to scroll
  (() => { const el = $('#polaroids'); let d = false, sx = 0, sl = 0, moved = 0;
    el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; d = true; moved = 0; sx = e.clientX; sl = el.scrollLeft; });
    addEventListener('pointerup', () => { d = false; });
    el.addEventListener('pointermove', e => { if (!d) return; moved += Math.abs(e.movementX); el.scrollLeft = sl - (e.clientX - sx); });
    el.addEventListener('click', e => { if (moved > 6) { e.stopPropagation(); e.preventDefault(); } }, true);
  })();

  /* =========================================================
     Quick add modal
     ========================================================= */
  const qa = $('#qa'); let qId = null, qSize = null;
  function openQA(id) {
    const x = by(id); if (!x) return;
    if (x.s.length === 1) { add(id, x.s[0]); return; }
    qId = id; qSize = null;
    const w = $('#qaImgWrap'); w.style.setProperty('--c', x.c); w.classList.toggle('qa__img--photo', !!x.photo);
    $('#qaImg').src = src(x, 800); $('#qaImg').alt = x.n;
    $('#qaType').textContent = x.t; $('#qaName').textContent = x.n;
    $('#qaPrice').innerHTML = money(x.p) + (x.w > x.p ? `<s>${money(x.w)}</s>` : '');
    $('#qaSizes').innerHTML = x.s.map(s => `<button class="sz" data-s="${s}">${s}</button>`).join('');
    $('#qaAdd').disabled = true; $('#qaAdd').textContent = 'Select a size';
    qa.classList.add('show'); qa.setAttribute('aria-hidden', 'false'); lock(true);
  }
  const closeQA = () => { if (!qa.classList.contains('show')) return; qa.classList.remove('show'); qa.setAttribute('aria-hidden', 'true'); if (!$('#cart').classList.contains('show')) lock(false); };
  $('#qaSizes').addEventListener('click', e => { const b = e.target.closest('.sz'); if (!b) return; $$('#qaSizes .sz').forEach(z => z.classList.toggle('is-on', z === b)); qSize = b.dataset.s; const a = $('#qaAdd'); a.disabled = false; a.textContent = `Add to bag · ${money(by(qId).p)}`; });
  $('#qaAdd').addEventListener('click', () => { if (!qSize) return; closeQA(); add(qId, qSize); });
  qa.addEventListener('click', e => { if (e.target === qa || e.target.closest('[data-close]')) closeQA(); });
  document.addEventListener('click', e => { const q = e.target.closest('[data-quick]'); if (!q || e.target.closest('[data-add]')) return; e.preventDefault(); openQA(q.dataset.quick); });

  /* =========================================================
     Cart
     ========================================================= */
  let cart = []; try { cart = JSON.parse(localStorage.getItem('rettro2') || '[]').filter(i => by(i.id)); } catch (e) {}
  const save = () => { try { localStorage.setItem('rettro2', JSON.stringify(cart)); } catch (e) {} };
  const cartEl = $('#cart'), veil = $('#veil');
  function openCart() { cartEl.classList.add('show'); veil.classList.add('show'); cartEl.setAttribute('aria-hidden', 'false'); lock(true); document.body.classList.remove('hdr-hide'); }
  const closeCart = () => { cartEl.classList.remove('show'); veil.classList.remove('show'); cartEl.setAttribute('aria-hidden', 'true'); lock(false); };
  $('#cartBtn').addEventListener('click', openCart);
  veil.addEventListener('click', closeCart);
  cartEl.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeCart(); });

  function add(id, size, o = {}) {
    const x = by(id); if (!x) return;
    const key = `${id}|${size}|${o.bundle ? 'b' : ''}`, ex = cart.find(i => i.key === key);
    if (ex) ex.qty++; else cart.push({ key, id, size, qty: 1, unit: o.unit ?? x.p, bundle: !!o.bundle });
    save(); renderCart();
    const b = $('#cartBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
    if (!o.silent) { toast(`Added "${x.n}"${size !== 'One size' ? ' · ' + size : ''}`); openCart(); }
  }
  const UPS = ['hat-black-gold', 'hoodie-bolts', 'hat-purple-gold', 'what-the-snake', 'mamba-pink', 'usa-gradient', 'powder-bolts'];
  const seenKeys = new Set();
  function renderCart() {
    const n = cart.reduce((a, i) => a + i.qty, 0), sub = cart.reduce((a, i) => a + i.unit * i.qty, 0);
    const sv = cart.reduce((a, i) => a + (ref(by(i.id)) - i.unit) * i.qty, 0), prot = n && $('#prot').checked ? PROTECT : 0;
    $('#cartCount').textContent = n; $('#cartN').textContent = n; cartEl.classList.toggle('empty', !n);
    $('#cItems').innerHTML = cart.map(i => { const x = by(i.id), r = ref(x), nw = !seenKeys.has(i.key); seenKeys.add(i.key);
      return `<div class="ci${nw ? ' new' : ''}" data-key="${i.key}"><div class="ci__img" style="--c:${x.c}"><img src="${src(x, 300)}" alt="${x.n}"></div><div>
      <div class="ci__top"><div><h4>${x.n}</h4><p class="ci__meta">${x.t}${i.size !== 'One size' ? ' · ' + i.size : ''}</p>${i.bundle ? '<span class="ci__tag">Bundle −15%</span>' : ''}</div><button class="ci__rm" data-rm aria-label="Remove">✕</button></div>
      <div class="ci__bot"><div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span>${i.qty}</span><button data-q="1" aria-label="Increase">+</button></div><div class="ci__pr">${money2(i.unit * i.qty)}${r > i.unit ? `<s>${money2(r * i.qty)}</s>` : ''}</div></div></div></div>`; }).join('');
    const left = Math.max(0, FREE - sub), pct = Math.min(100, sub / FREE * 100);
    $('#shipFill').style.width = pct + '%'; $('.ship').classList.toggle('done', n > 0 && !left);
    $('#shipMsg').innerHTML = !n ? 'Spend <b>$150</b> for <b>free 2-day shipping</b>' : left ? `You're <b>${money2(left)}</b> away from <b>free 2-day shipping</b>` : '🎉 You unlocked <b>free 2-day shipping</b>';
    $('#cSave').textContent = money2(sv); $('#cSub').textContent = money2(sub + prot);
    const inC = new Set(cart.map(i => i.id)), ups = UPS.filter(id => !inC.has(id)).slice(0, 6);
    $('#upsTitle').textContent = n ? 'Complete the fit' : 'Customer favorites';
    $('#upsTrack').innerHTML = ups.map(id => { const x = by(id);
      const s = x.s.length > 1 ? `<select aria-label="Size">${x.s.map(z => `<option ${z === 'M' ? 'selected' : ''}>${z}</option>`).join('')}</select>` : '<select disabled><option>One size</option></select>';
      return `<div class="uc" data-id="${id}" style="--c:${x.c}"><div class="uc__img"><img src="${src(x, 400)}" alt="${x.n}" loading="lazy">${x.tags.includes('tops') ? '<span class="tag tag--gold">Pairs well</span>' : off(x) ? `<span class="tag tag--sale">-${off(x)}%</span>` : ''}</div>
      <div class="uc__b"><h6>${x.n}</h6><div class="p">${money(x.p)}${x.w > x.p ? `<s>${money(x.w)}</s>` : ''}</div><div class="uc__row">${s}<button data-ua>Add</button></div></div></div>`; }).join('');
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
    add(x.id, x.s.length > 1 ? $('select', c).value : x.s[0], { silent: 1 }); toast(`Added "${x.n}"`);
  });
  $('#upNext').addEventListener('click', () => $('#upsTrack').scrollBy({ left: 220 }));
  $('#upPrev').addEventListener('click', () => $('#upsTrack').scrollBy({ left: -220 }));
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
    sRes.innerHTML = L.length ? L.map(x => `<button class="sr" data-quick="${x.id}" style="--c:${x.c}"><div class="sr__img">${x.photo ? `<img src="${src(x, 300)}" alt="" style="width:100%;height:100%;object-fit:cover">` : `<img src="${src(x)}" alt="">`}</div><div><b>${x.n}</b><span>${money(x.p)}</span></div></button>`).join('') : '<p style="grid-column:1/-1;color:var(--mut);padding:14px">No matches. Try "Mamba" or "Bolts".</p>'; };
  const openS = () => { srch.classList.add('show'); srch.setAttribute('aria-hidden', 'false'); doSearch(''); lock(true); setTimeout(() => sIn.focus(), 120); };
  const closeS = () => { if (!srch.classList.contains('show')) return; srch.classList.remove('show'); srch.setAttribute('aria-hidden', 'true'); sIn.value = ''; if (!qa.classList.contains('show')) lock(false); };
  $('#searchBtn').addEventListener('click', openS);
  sIn.addEventListener('input', () => doSearch(sIn.value));
  srch.addEventListener('click', e => {
    if (e.target === srch || e.target.closest('[data-close]')) closeS();
    const p = e.target.closest('.search__pop button'); if (p) { sIn.value = p.textContent; doSearch(p.textContent); }
    if (e.target.closest('.sr')) { srch.classList.remove('show'); srch.setAttribute('aria-hidden', 'true'); }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeQA(); closeCart(); closeMenu(); closeS(); } });

  /* ---------- newsletter ---------- */
  $('#newsForm').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast("You're on the list. Watch for the next drop."); });

  /* ---------- CRO notes ---------- */
  $$('[data-cro]').forEach((el, i) => { const d = document.createElement('div'); d.className = 'cro-note'; d.innerHTML = `<b>CRO note ${String(i + 1).padStart(2, '0')}</b>${el.dataset.cro}`; el.appendChild(d); });
  $('#croBtn').addEventListener('click', e => { const on = document.body.classList.toggle('cro'); e.currentTarget.setAttribute('aria-pressed', on); $('span', e.currentTarget).textContent = on ? 'Hide notes' : 'CRO notes'; });

  /* ---------- custom cursor ---------- */
  if (fine && !reduce && window.gsap) {
    const cur = $('#cursor'), lab = $('#cursorLabel');
    const xT = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), yT = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('pointermove', e => { cur.classList.add('on'); xT(e.clientX); yT(e.clientY);
      const t = e.target.closest('[data-cursor]'), no = e.target.closest('[data-nocursor], button, a:not([data-cursor]), input, select');
      if (t && !no) { cur.classList.add('big'); lab.textContent = t.dataset.cursor; } else cur.classList.remove('big');
    });
    document.addEventListener('pointerleave', () => cur.classList.remove('on'));
  }

  /* ---------- counters ---------- */
  const countUp = el => { const to = +el.dataset.to, dec = +(el.dataset.dec || 0), t0 = performance.now();
    const f = t => { const k = Math.min(1, (t - t0) / 1600), v = to * (1 - Math.pow(1 - k, 4)); el.textContent = dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US'); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); if (e.target.id === 'anat') { drawAnat(); showAnat(); } else countUp(e.target); } }), { threshold: .35 });
  $$('.count').forEach(c => io.observe(c));
  io.observe($('#anat'));
  addEventListener('resize', () => { clearTimeout(window.__ra); window.__ra = setTimeout(drawAnat, 150); });
  $('.anat__img img').addEventListener('load', drawAnat);

  /* =========================================================
     Motion
     ========================================================= */
  const intro = () => {
    onScroll(); startProgress();
    if (!window.gsap || reduce) { $$('.rv').forEach(r => r.classList.remove('rv')); return; }
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) lenis.on('scroll', ScrollTrigger.update);

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.from('.hero__title .ln>span', { yPercent: 115, duration: 1.2, stagger: .08 })
      .from('#heroImg', { y: 120, scale: .85, rotate: -8, opacity: 0, duration: 1.4 }, 0.1)
      .from('#heroWord span', { scale: 1.2, opacity: 0, duration: 1.6 }, 0)
      .from('.hero__halo', { scale: .6, opacity: 0, duration: 1.4 }, .2)
      .from('.kicker, .hero__sub, .hero__proof', { y: 24, opacity: 0, duration: .9, stagger: .08 }, .4)
      .from('#buybox', { x: 60, opacity: 0, duration: 1.1 }, .5)
      .from('.hero__seal', { scale: 0, rotate: -90, duration: 1 }, .7)
      .from('.hero__rail', { y: 40, opacity: 0, duration: .9 }, .8)
      .from('.hdr__in > *', { y: -20, opacity: 0, duration: .8, stagger: .08 }, .3);

    // hero pointer parallax
    if (fine) {
      const st = $('#heroStage'), img = $('#heroImg');
      hero.addEventListener('pointermove', e => {
        const dx = e.clientX / innerWidth - .5, dy = e.clientY / innerHeight - .5;
        gsap.to(img, { rotateY: dx * 14, rotateX: -dy * 10, x: dx * 30, duration: 1.2, ease: 'power3.out', transformPerspective: 900 });
        gsap.to('#heroWord', { x: -dx * 60, duration: 1.6, ease: 'power3.out' });
        gsap.to('.hero__halo', { x: dx * 20, y: dy * 20, duration: 1.4, ease: 'power3.out' });
      });
    }
    // hero exit on scroll
    gsap.to('.hero__stage', { yPercent: 18, scale: .92, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('#heroWord', { yPercent: -40, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });

    // ticker with scroll velocity
    const row = $('#tickerRow'); let tx = 0, vel = 0;
    ScrollTrigger.create({ onUpdate: s => { vel = s.getVelocity(); } });
    gsap.ticker.add(() => { const half = row.scrollWidth / 2; tx -= 1.2 + Math.min(Math.abs(vel) / 120, 18); vel *= .9; if (-tx >= half) tx += half; gsap.set(row, { x: tx, skewX: Math.max(-12, Math.min(12, -vel / 300)) }); });

    // manifesto word reveal
    const mf = $('#manifesto');
    const walk = node => { [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) { const frag = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) frag.append(t); else { const s = document.createElement('span'); s.className = 'w'; s.textContent = t; frag.append(s); } }); n.replaceWith(frag); }
      else if (n.nodeType === 1 && n.classList.contains('chip')) n.classList.add('w');
      else if (n.nodeType === 1) walk(n);
    }); };
    walk(mf);
    gsap.to('#manifesto .w', { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: mf, start: 'top 80%', end: 'bottom 45%', scrub: .6 } });
    gsap.from('#manifesto .chip', { scale: 0, stagger: .2, ease: 'back.out(2)', scrollTrigger: { trigger: mf, start: 'top 70%', end: 'bottom 50%', scrub: .6 } });

    // headings
    $$('.h2').forEach(h => { if (h.closest('.hero')) return; gsap.from(h, { y: 60, opacity: 0, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 88%' } }); });
    ScrollTrigger.batch('.rv', { start: 'top 92%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1, stagger: .08, ease: 'power3.out', onComplete() { b.forEach(x => x.classList.remove('rv')); } }) });

    const mm = gsap.matchMedia();
    mm.add('(min-width: 761px)', () => {
      // drops horizontal pin
      const track = $('#dropsTrack');
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.drops', pin: '.drops__pin', start: 'top top', end: () => '+=' + dist(), scrub: .8, invalidateOnRefresh: true, onUpdate: s => { $('#dropsBar').style.width = (s.progress * 100) + '%'; } } });
      gsap.utils.toArray('.drop__img').forEach(im => gsap.fromTo(im, { xPercent: 12 }, { xPercent: -12, ease: 'none', scrollTrigger: { trigger: '.drops', start: 'top top', end: () => '+=' + dist(), scrub: true } }));
      // weight pin
      const w = { v: 0 };
      const wt = gsap.timeline({ scrollTrigger: { trigger: '.weight', pin: '.weight__pin', start: 'top top', end: '+=120%', scrub: .8 } });
      wt.to(w, { v: 250, ease: 'none', onUpdate: () => { $('#gsm').textContent = Math.round(w.v); } }, 0)
        .fromTo('#beam', { rotate: 4 }, { rotate: -9, ease: 'power2.inOut' }, 0)
        .fromTo('#panL, #panR', { rotate: -4 }, { rotate: 9, ease: 'power2.inOut' }, 0)
        .from('#panL .scale__plate img', { y: -300, opacity: 0, ease: 'power3.out', duration: .5 }, 0);
    });
    mm.add('(max-width: 760px)', () => {
      const w = { v: 0 };
      ScrollTrigger.create({ trigger: '.weight', start: 'top 70%', once: true, onEnter: () => {
        gsap.to(w, { v: 250, duration: 1.8, ease: 'power3.out', onUpdate: () => { $('#gsm').textContent = Math.round(w.v); } });
        gsap.fromTo('#beam', { rotate: 4 }, { rotate: -9, duration: 1.8, ease: 'elastic.out(1,.5)' });
        gsap.fromTo('#panL, #panR', { rotate: -4 }, { rotate: 9, duration: 1.8, ease: 'elastic.out(1,.5)' });
      } });
      gsap.set('#dropsTrack', { x: 0 });
    });

    gsap.from('.banner', { yPercent: -110, duration: 1.4, stagger: .15, ease: 'elastic.out(1,.6)', scrollTrigger: { trigger: '.rafters', start: 'top 85%' } });
    gsap.from('.locker', { y: 60, opacity: 0, stagger: .1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '#lockers', start: 'top 85%' } });
    gsap.from('.pol', { y: 100, rotate: 0, opacity: 0, stagger: .08, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '#polaroids', start: 'top 85%' } });
    gsap.from('.ftr__mega', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'power4.out', scrollTrigger: { trigger: '.ftr__mega', start: 'top 95%' } });
    gsap.from('.final__title', { scale: .85, opacity: 0, duration: 1.3, ease: 'power4.out', scrollTrigger: { trigger: '.final', start: 'top 75%' } });
    $$('.stat').forEach((s, i) => gsap.from(s, { y: 40, opacity: 0, duration: 1, delay: i * .08, ease: 'power3.out', scrollTrigger: { trigger: '.stats', start: 'top 88%' } }));

    // magnetic buttons
    if (fine) $$('.btn--gold, .bagbtn').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .18, y: (e.clientY - r.top - r.height / 2) * .25, duration: .4 }); });
      b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }));
    });
    addEventListener('load', () => ScrollTrigger.refresh());
    if (location.hash === '#cro') $('#croBtn').click();
  };

  /* ---------- preloader ---------- */
  const loader = $('#loader'), seen = sessionStorage.getItem('rettro_seen');
  const finish = () => { document.body.classList.remove('is-loading'); loader.remove(); intro(); };
  if (!window.gsap || reduce) { finish(); return; }
  sessionStorage.setItem('rettro_seen', 1);
  const c = { v: 0 }, dur = seen ? .5 : 1.5;
  gsap.timeline({ onComplete: finish })
    .to('.loader__word span', { y: 0, duration: .7, stagger: .05, ease: 'power4.out' }, 0)
    .from('.loader__crest', { scale: .6, opacity: 0, duration: .8, ease: 'back.out(2)' }, 0)
    .to(c, { v: 100, duration: dur, ease: 'power2.inOut', onUpdate: () => { $('#loadNum').textContent = Math.round(c.v); $('#loadBar').style.width = c.v + '%'; } }, 0)
    .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: .9, ease: 'power4.inOut' }, '+=0.1');
})();
