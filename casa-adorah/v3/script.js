/* Casa Adorah · "A Day in Nairobi" — vertical story, motion, hotspots, quick-buy, side cart */
(() => {
  const STORE = 'https://casaadorah.com';
  const P = (window.CA && window.CA.products) || {};
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const fmt = n => 'KSh ' + Number(n).toLocaleString('en-KE');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const TINT = { 'trouser-suits':'#F1D5C7', suits:'#F1D5C7', dresses:'#E4D8F1', palazzo:'#F6D3B8', outerwear:'#EFE1C7', bags:'#DCE3D0', essentials:'#DCE3D0' };
  const DESC = {
    'trouser-suit-4':'Emerald, gold chain detail', 'dress-153':'Tangerine swirl print, midi', 'dress-161':'Black lace, mermaid hem',
    'dress-151':'Rose, layered maxi', 'dress-159':'Merlot, peplum maxi', 'dress-155':'Midnight, tiered with sequin bands',
    'trouser-suit-8':'Monochrome swirl jacket', 'suits-men-2':'Navy three-piece', 'palazzo-set-4':'Onyx kimono jacket set',
    'palazzo-set-6':'Emerald brocade, plus size', 'palazzo-set-7':'Merlot leaf print', 'blazers-1':'Teal, shawl collar',
    'blazers':'Fuchsia, shawl collar', 'sling-bag-2':'Caramel quilted, woven strap', 'men-socks':'Printed, everyday', 'ponchos-4':'Wine knit, collar detail'
  };

  /* ---------- Nairobi clock ---------- */
  const clock = $('#nboClock');
  const tick = () => { try { clock.textContent = new Intl.DateTimeFormat('en-GB', { hour:'2-digit', minute:'2-digit', timeZone:'Africa/Nairobi' }).format(new Date()); } catch (e) { clock.textContent = ''; } };
  tick(); setInterval(tick, 20000);

  /* ---------- hand-drawn skyline ---------- */
  function rng(seed) { let s = seed * 9301 + 49297; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
  function drawSkyline(svg) {
    const W = Math.max(300, svg.clientWidth), H = Math.max(60, svg.clientHeight);
    const r = rng(+svg.dataset.seed || 1);
    const base = H - 1.5, pts = [[0, base]];
    let x = 0, kicc = false, guard = 0;
    while (x < W && guard++ < 500) {
      x += 8 + r() * 36; pts.push([x, base]);
      const k = r();
      if (!kicc && x > W * 0.3 && k < 0.35) {
        const w = 44, h = H * 0.62;
        pts.push([x, base - h * .18], [x + 7, base - h * .18], [x + 7, base - h], [x + 4, base - h], [x + w / 2, base - h - H * .17], [x + w - 4, base - h], [x + w - 7, base - h], [x + w - 7, base - h * .18], [x + w, base - h * .18], [x + w, base]);
        x += w; kicc = true;
      } else if (k < 0.2) {
        const cx = x + 26, rr = 13 + r() * 10, cy = base - 24 - rr * .55;
        pts.push([cx - 2, base], [cx - 2, base - 22]);
        for (let a = 205; a >= -25; a -= 18) { const rad = a * Math.PI / 180, b = rr * (1 + (r() - .5) * .3); pts.push([cx + Math.cos(rad) * b * 1.35, cy - Math.sin(rad) * b]); }
        pts.push([cx + 2, base - 22], [cx + 2, base]); x = cx + 30;
      } else if (k < 0.3) {
        const cx = x + 36;
        pts.push([cx, base], [cx - 3, base - 26], [cx - 32, base - 29], [cx - 27, base - 37], [cx + 27, base - 39], [cx + 33, base - 30], [cx + 3, base - 27], [cx + 2, base]);
        x = cx + 36;
      } else {
        const w = 26 + r() * 64, h = Math.min(H * (.22 + r() * .55), 150);
        pts.push([x, base - h]);
        if (r() < .3) pts.push([x + w * .28, base - h], [x + w * .28, base - h - H * .08], [x + w * .72, base - h - H * .08], [x + w * .72, base - h]);
        if (r() < .25) pts.push([x + w * .5, base - h], [x + w * .5, base - h - H * .13], [x + w * .52, base - h]);
        pts.push([x + w, base - h], [x + w, base]); x += w;
      }
    }
    pts.push([W + 4, base]);
    const j = () => (r() - .5) * 1.6;
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      d += ` Q${((x0 + x1) / 2 + j()).toFixed(1)},${((y0 + y1) / 2 + j()).toFixed(1)} ${(x1 + j() * .5).toFixed(1)},${(y1 + j() * .5).toFixed(1)}`;
    }
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    let path = svg.querySelector('path');
    if (!path) {
      path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('pathLength', '1');
      path.style.strokeDasharray = '1'; path.style.strokeDashoffset = reduce ? '0' : '1';
      svg.appendChild(path);
    }
    path.setAttribute('d', d);
    return path;
  }
  const skyPaths = $$('.skyline').map(drawSkyline);

  /* ---------- split headings into words ---------- */
  function splitWords(el) {
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const o = document.createElement('span'); o.className = 'wd';
            const i = document.createElement('span'); i.className = 'wi'; i.textContent = part;
            o.appendChild(i); frag.appendChild(o);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    el.setAttribute('aria-label', el.textContent.trim());
    walk(el);
  }
  $$('.split').forEach(splitWords);

  /* text roll on nav + buttons */
  $$('.hnav a').forEach(a => { const t = a.textContent; a.innerHTML = `<span class="roll"><span>${t}</span><span aria-hidden="true">${t}</span></span>`; });
  $$('.btn > span:first-child').forEach(s => { const t = s.textContent; s.innerHTML = `<span class="roll"><span>${t}</span><span aria-hidden="true">${t}</span></span>`; });

  /* ---------- sale marquee items ---------- */
  (function buildSale() {
    const host = $('#saleItems'); if (!host) return;
    const html = Object.values(P).map(p => `<button class="si" data-p="${p.h}"><span class="si__img" style="background:${TINT[p.c] || '#F5ECDF'}"><img src="${p.img}" alt="" loading="lazy"></span><span class="si__t">${p.type}</span><span class="si__p">${fmt(p.p)}</span></button>`).join('');
    host.innerHTML = html + html;
  })();

  /* ---------- stars ---------- */
  (function stars() {
    const s = $('.stars'); if (!s) return;
    const r = rng(42); let h = '';
    for (let i = 0; i < 70; i++) h += `<i style="left:${(r() * 100).toFixed(2)}%;top:${(r() * 60).toFixed(2)}%;animation-delay:${(r() * 3).toFixed(2)}s;opacity:${(.3 + r() * .7).toFixed(2)};transform:scale(${(.6 + r() * 1.2).toFixed(2)})"></i>`;
    s.innerHTML = h;
  })();

  /* hotspot tooltips */
  $$('.hot').forEach(h => { const p = P[h.dataset.p]; if (p) h.insertAdjacentHTML('beforeend', `<span class="hot__tip">${p.type}<b>${fmt(p.p)}</b></span>`); });

  /* ---------- bag state ---------- */
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem('ca-v3-bag') || '[]').filter(i => P[i.h]); } catch (e) { bag = []; }
  const save = () => { try { localStorage.setItem('ca-v3-bag', JSON.stringify(bag)); } catch (e) {} };
  function addToBag(h, vid, open = true) {
    const p = P[h]; if (!p) return;
    vid = vid || (p.s[0] && p.s[0][1]);
    const ex = bag.find(i => i.vid === vid);
    ex ? ex.qty++ : bag.push({ h, vid, qty: 1 });
    save(); renderCart();
    const b = $('#bagBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
    if (open) openCart(); else toast(`${p.type} added to your bag`);
  }

  /* ---------- quick-buy card ---------- */
  const qb = $('#qb');
  let qbFor = null, qbSize = null, qbBtn = null;
  function openQB(h, btn) {
    const p = P[h]; if (!p) return;
    qbFor = h; qbBtn = btn;
    $$('.hot.is-open').forEach(b => b.classList.remove('is-open'));
    if (btn && btn.classList.contains('hot')) btn.classList.add('is-open');
    $('#qbImg').src = p.img; $('#qbImg').alt = p.type + ', ' + (DESC[h] || '');
    $('.qb__img').style.background = TINT[p.c] || '#F1D5C7';
    $('#qbPair').textContent = (btn && btn.dataset.pair) || (p.g === 'm' ? 'Menswear' : 'Shop the look');
    $('#qbTitle').textContent = p.type;
    $('#qbDesc').textContent = DESC[h] || '';
    $('#qbPrice').textContent = fmt(p.p);
    const sz = $('#qbSizes'); sz.innerHTML = '';
    qbSize = p.s.length === 1 ? p.s[0][1] : null;
    p.s.forEach(([label, vid]) => {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = label;
      b.setAttribute('aria-checked', String(vid === qbSize));
      b.onclick = () => { qbSize = vid; $$('button', sz).forEach(x => x.setAttribute('aria-checked', String(x === b))); updAdd(); };
      sz.appendChild(b);
    });
    $('#qbLink').href = `${STORE}/products/${h}`;
    updAdd();
    qb.hidden = false; placeQB(); requestAnimationFrame(() => qb.classList.add('is-in'));
  }
  function updAdd() { const a = $('#qbAdd'); a.textContent = qbSize ? 'Add to bag' : 'Choose a size'; a.style.opacity = qbSize ? 1 : .55; }
  function placeQB() {
    if (qb.hidden || !qbBtn) return;
    const r = qbBtn.getBoundingClientRect(), w = qb.offsetWidth, h = qb.offsetHeight;
    if (innerWidth <= 900) { qb.style.left = '12px'; qb.style.top = (innerHeight - h - 12) + 'px'; return; }
    if (r.bottom < 40 || r.top > innerHeight - 40) return closeQB();
    let left = r.right + 16; if (left + w > innerWidth - 12) left = r.left - w - 16;
    left = Math.max(12, Math.min(left, innerWidth - w - 12));
    const top = Math.max(76, Math.min(r.top + r.height / 2 - h / 2, innerHeight - h - 12));
    qb.style.left = left + 'px'; qb.style.top = top + 'px';
  }
  function closeQB() {
    if (qb.hidden) return;
    qb.classList.remove('is-in'); $$('.hot.is-open').forEach(b => b.classList.remove('is-open'));
    setTimeout(() => { if (!qb.classList.contains('is-in')) qb.hidden = true; }, 300);
    qbFor = null;
  }
  $('#qbClose').onclick = closeQB;
  $('#qbAdd').onclick = () => {
    if (!qbSize) { $('#qbSizes').animate([{ transform:'translateX(0)' }, { transform:'translateX(-6px)' }, { transform:'translateX(6px)' }, { transform:'translateX(0)' }], { duration: 300 }); return; }
    const h = qbFor; closeQB(); addToBag(h, qbSize);
  };
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-p]');
    if (t && !t.closest('#cart')) { e.preventDefault(); e.stopPropagation(); (qbFor === t.dataset.p && !qb.hidden) ? closeQB() : openQB(t.dataset.p, t); return; }
    const look = e.target.closest('[data-look]');
    if (look) { look.dataset.look.split(',').forEach((h, i, a) => addToBag(h, null, i === a.length - 1)); return; }
    if (!qb.hidden && !e.target.closest('#qb')) closeQB();
  });
  addEventListener('resize', placeQB);
  addEventListener('scroll', placeQB, { passive: true });

  /* ---------- side cart ---------- */
  const cart = $('#cart'), veil = $('#veil');
  let lenis = null;
  function openCart() { closeQB(); veil.hidden = false; requestAnimationFrame(() => { veil.classList.add('is-in'); cart.classList.add('is-open'); }); cart.setAttribute('aria-hidden', 'false'); lenis ? lenis.stop() : (document.body.style.overflow = 'hidden'); setTimeout(() => $('#cartClose').focus(), 300); }
  function closeCart() { veil.classList.remove('is-in'); cart.classList.remove('is-open'); cart.setAttribute('aria-hidden', 'true'); lenis ? lenis.start() : (document.body.style.overflow = ''); setTimeout(() => veil.hidden = true, 400); }
  $('#bagBtn').onclick = openCart; $('#cartClose').onclick = closeCart; veil.onclick = closeCart;
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeQB(); closeCart(); } });

  const UPS = ['sling-bag-2', 'ponchos-4', 'blazers-1', 'men-socks', 'dress-151', 'suits-men-2'];
  function renderCart() {
    const n = bag.reduce((a, i) => a + i.qty, 0);
    $('#bagCount').textContent = n; $('#cartN').textContent = n; $('#cartWord').textContent = n === 1 ? 'piece' : 'pieces';
    $('#cartEmpty').hidden = n > 0;
    $('#cartItems').innerHTML = bag.map((i, idx) => {
      const p = P[i.h], sz = p.s.find(s => s[1] === i.vid), multi = p.s.length > 1;
      const sizeUI = multi
        ? `<p>Size <select data-sz="${idx}" aria-label="Size">${p.s.map(s => `<option value="${s[1]}"${s[1] === i.vid ? ' selected' : ''}>${s[0]}</option>`).join('')}</select></p>`
        : `<p>${sz ? sz[0] : ''}</p>`;
      return `<li class="ci"><div class="ci__img" style="background:${TINT[p.c] || '#F1D5C7'}"><img src="${p.img}" alt=""></div>
        <div><h5>${p.type}</h5><p>${DESC[i.h] || ''}</p>${sizeUI}
          <div class="ci__qty"><button data-q="${idx}" data-d="-1" aria-label="Less">−</button><span>${i.qty}</span><button data-q="${idx}" data-d="1" aria-label="More">+</button></div></div>
        <div class="ci__r"><strong>${fmt(p.p * i.qty)}</strong><button class="ci__rm" data-rm="${idx}">Remove</button></div></li>`;
    }).join('');
    $('#cartSub').textContent = fmt(bag.reduce((a, i) => a + P[i.h].p * i.qty, 0));
    const go = $('#cartGo');
    go.href = n ? `${STORE}/cart/${bag.map(i => `${i.vid}:${i.qty}`).join(',')}` : `${STORE}/cart`;
    go.classList.toggle('is-disabled', !n);
    const inBag = new Set(bag.map(i => i.h));
    $('#ups').innerHTML = UPS.filter(h => P[h] && !inBag.has(h)).slice(0, 5).map(h => {
      const p = P[h];
      return `<div class="up"><div class="up__img" style="background:${TINT[p.c] || '#EFE1C7'}"><img src="${p.img}" alt="${p.type}" loading="lazy"></div>
        <div class="up__b"><p>${p.type}</p><small>${fmt(p.p)}${p.s.length > 1 ? '' : ' · ' + p.s[0][0]}</small>
        <button class="up__add" data-up="${h}">${p.s.length > 1 ? 'Choose size' : '+ Add'}</button></div></div>`;
    }).join('');
  }
  cart.addEventListener('click', e => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-up]');
    if (q) { const i = bag[+q.dataset.q]; i.qty += +q.dataset.d; if (i.qty < 1) bag.splice(+q.dataset.q, 1); }
    else if (rm) bag.splice(+rm.dataset.rm, 1);
    else if (up) { const h = up.dataset.up; if (P[h].s.length > 1) { closeCart(); setTimeout(() => openQB(h, $('[data-p="' + h + '"]')), 450); return; } addToBag(h, null, false); return; }
    else return;
    save(); renderCart();
  });
  cart.addEventListener('change', e => { const s = e.target.closest('[data-sz]'); if (!s) return; bag[+s.dataset.sz].vid = +s.value; save(); renderCart(); });
  renderCart();

  let toastT;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('is-in'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-in'), 2200); }

  /* ---------- chapters / day progress ---------- */
  const hdr = $('#hdr'), fill = $('#dayFill'), sun = $('#daySun');
  const isDark = s => s.matches('.chapter--pm, .sale, .finale');
  function setChapter(sec) {
    const t = `${sec.dataset.chapter} · ${sec.dataset.label}`;
    $('#cartMoment').textContent = t; $('#dayNow').textContent = t;
    hdr.classList.toggle('is-dark', isDark(sec));
  }
  function setProgress(pr) { fill.style.width = (pr * 100) + '%'; sun.style.left = (pr * 100) + '%'; sun.classList.toggle('is-moon', pr > .66); }

  /* ---------- motion ---------- */
  const loader = $('#loader');
  if (!window.gsap || !window.ScrollTrigger) { skyPaths.forEach(p => p.style.strokeDashoffset = 0); loader && loader.remove(); return; }
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const t = $(a.getAttribute('href')); if (!t) return;
    e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: 0, duration: 1.6 }) : t.scrollIntoView({ behavior: 'smooth' });
  }));

  // header: progress, hide on scroll down, solid after hero
  let lastY = 0;
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: s => {
      setProgress(s.progress);
      const y = s.scroll();
      hdr.classList.toggle('is-solid', y > innerHeight * .6);
      if (!cart.classList.contains('is-open')) hdr.classList.toggle('is-hidden', y > 400 && y > lastY + 2 && qb.hidden);
      if (y < lastY - 2) hdr.classList.remove('is-hidden');
      lastY = y;
    }
  });
  $$('.sec[data-chapter]').forEach(sec => ScrollTrigger.create({ trigger: sec, start: 'top 50%', end: 'bottom 50%', onToggle: s => s.isActive && setChapter(sec) }));
  setChapter($('.hero'));

  // ---- loader → hero intro
  const intro = gsap.timeline({ paused: true });
  intro
    .from('.hero__title .ln > span', { yPercent: 115, rotate: 3, duration: 1.3, ease: 'expo.out', stagger: .12 })
    .from('.hero__block', { scaleY: 0, transformOrigin: 'top', duration: 1.3, ease: 'expo.inOut' }, 0)
    .from('.hero__photoIn', { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'expo.inOut' }, .1)
    .from('.hero__photoIn img', { scale: 1.3, transformOrigin: '50% 0%', duration: 1.8, ease: 'expo.out' }, .1)
    .from('.hero__sun', { y: 160, scale: .6, autoAlpha: 0, duration: 1.4, ease: 'expo.out' }, .4)
    .from('.hero__circle', { scale: 0, duration: 1, ease: 'back.out(1.7)' }, .7)
    .from('.hero__stamp', { x: 80, autoAlpha: 0, duration: 1.2, ease: 'expo.out' }, .6)
    .from('.hero__tag', { y: 20, autoAlpha: 0, duration: .8, ease: 'power3.out' }, 1)
    .from('.hero .reveal', { y: 30, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: .1 }, .5)
    .from('.hero__chapters li', { y: 24, autoAlpha: 0, duration: .8, ease: 'power3.out', stagger: .08 }, .8)
    .from(['.hdr > *', '.scrollcue'], { y: -20, autoAlpha: 0, duration: .8, ease: 'power3.out', stagger: .05 }, .6)
    .to(skyPaths[0], { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut' }, .3);

  if (loader && !reduce) {
    lenis && lenis.stop();
    loader.style.animation = 'none';
    const c = { v: 0 };
    gsap.timeline({ onComplete: () => { loader.remove(); lenis && lenis.start(); } })
      .from('.loader__in > *', { y: 20, autoAlpha: 0, stagger: .08, duration: .6, ease: 'power3.out' })
      .to(c, { v: 390, duration: 1.3, ease: 'power2.inOut', onUpdate: () => { const m = Math.round(c.v); $('#ldClock').textContent = String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); } }, .1)
      .to('.loader__in', { y: -30, autoAlpha: 0, duration: .5, ease: 'power2.in' }, '+=.15')
      .to('.loader__panel--a', { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '-=.1')
      .to('.loader__panel--b', { yPercent: 100, duration: 1, ease: 'expo.inOut' }, '<')
      .add(() => intro.play(), '-=.75');
  } else { loader && loader.remove(); intro.progress(1); }

  if (reduce) { skyPaths.forEach(p => p.style.strokeDashoffset = 0); return; }

  // ---- generic reveals
  $$('.reveal').forEach(el => { if (el.closest('.hero')) return; gsap.from(el, { y: 34, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }); });
  $$('.split').forEach(h => gsap.from($$('.wi', h), { yPercent: 115, rotate: 5, duration: 1.1, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 86%' } }));
  $$('.look').forEach(l => gsap.from($$('li', l), { x: -30, autoAlpha: 0, duration: .9, ease: 'power3.out', stagger: .1, scrollTrigger: { trigger: l, start: 'top 88%' } }));

  // ---- hero scroll
  const heroST = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.hero__title .ln:first-child > span', { xPercent: -12, ease: 'none', scrollTrigger: heroST });
  gsap.to('.hero__title .ln--2 > span', { xPercent: 10, ease: 'none', scrollTrigger: heroST });
  gsap.to('.hero__photo', { y: -60, ease: 'none', scrollTrigger: heroST });
  gsap.to('.hero__block', { y: 80, ease: 'none', scrollTrigger: heroST });
  gsap.to('.hero__sun', { y: -140, ease: 'none', scrollTrigger: heroST });
  gsap.to('.hero__circle', { y: 120, rotate: 40, ease: 'none', scrollTrigger: heroST });

  // ---- chapters
  $$('.chapter').forEach(ch => {
    const q = s => $$(s, ch);
    const enter = gsap.timeline({ scrollTrigger: { trigger: ch, start: 'top 85%', end: 'top 10%', scrub: 1 } });
    enter
      .from(q('.block.a'), { scaleX: 0, transformOrigin: ch.matches('.chapter--noon') ? 'right center' : 'left center', ease: 'none' }, 0)
      .from(q('.block.b'), { scaleY: 0, transformOrigin: 'bottom center', ease: 'none' }, .15)
      .from(q('.model__in'), { xPercent: ch.matches('.chapter--noon') ? -55 : 55, autoAlpha: 0, ease: 'power2.out' }, .1)
      .from(q('.stamp'), { yPercent: 45, autoAlpha: 0, ease: 'none' }, 0)
      .from(q('.frame'), { y: 160, rotate: (i) => i ? 14 : -14, autoAlpha: 0, ease: 'power2.out', stagger: .12 }, .25)
      ;
    if (q('.sunball, .moon').length) enter.from(q('.sunball, .moon'), { y: 220, scale: .5, ease: 'none' }, .2);
    const par = { trigger: ch, start: 'top bottom', end: 'bottom top', scrub: true };
    gsap.to(q('.stamp'), { y: -70, ease: 'none', scrollTrigger: par });
    gsap.to(q('.block.b'), { y: -40, ease: 'none', scrollTrigger: par });
    gsap.to(q('.f1'), { y: -90, ease: 'none', scrollTrigger: par });
    gsap.to(q('.f2'), { y: -150, ease: 'none', scrollTrigger: par });
    q('.skyline path').forEach(p => gsap.to(p, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: ch, start: 'top 60%', end: 'center 35%', scrub: true } }));
    q('.hot').forEach((h, i) => gsap.from(h, { scale: 0, duration: .8, ease: 'back.out(2.2)', delay: i * .15, scrollTrigger: { trigger: ch, start: 'top 25%' } }));
  });
  gsap.from('.stars i', { autoAlpha: 0, stagger: { each: .015, from: 'random' }, scrollTrigger: { trigger: '.chapter--pm', start: 'top 70%' } });

  // ---- statement
  const stST = { trigger: '.statement', start: 'top bottom', end: 'bottom top', scrub: true };
  gsap.fromTo('.big .w1', { xPercent: -30 }, { xPercent: 8, ease: 'none', scrollTrigger: stST });
  gsap.fromTo('.big .w2', { xPercent: 60 }, { xPercent: -10, ease: 'none', scrollTrigger: stST });
  gsap.fromTo('.big .w3', { xPercent: 30 }, { xPercent: -8, ease: 'none', scrollTrigger: stST });
  gsap.fromTo('.statement .tex', { backgroundPosition: '50% 0%' }, { backgroundPosition: '50% 100%', ease: 'none', scrollTrigger: stST });
  gsap.to('.badge svg', { rotate: 360, ease: 'none', scrollTrigger: stST });
  gsap.fromTo('.sf1', { y: 160, rotate: 14 }, { y: -120, rotate: -4, ease: 'none', scrollTrigger: stST });
  gsap.fromTo('.sf2', { y: 120, rotate: -24 }, { y: -160, rotate: 6, ease: 'none', scrollTrigger: stST });

  // ---- category cards
  $$('.cats').forEach(g => gsap.from($$('.cat', g), { y: 120, autoAlpha: 0, clipPath: 'inset(20% 0% 0% 0%)', duration: 1.3, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: g, start: 'top 85%' } }));
  $$('.cat__fig').forEach(f => gsap.fromTo(f, { y: 50 }, { y: -30, ease: 'none', scrollTrigger: { trigger: f.closest('.cat'), start: 'top bottom', end: 'bottom top', scrub: true } }));

  // ---- marquees (velocity reactive)
  let vel = 0;
  if (lenis) lenis.on('scroll', e => { vel = e.velocity || 0; });
  $$('.marquee').forEach(m => {
    const run = $('.marquee__run', m), dir = +m.dataset.dir || -1;
    let x = 0, hover = 0;
    m.addEventListener('mouseenter', () => hover = 1); m.addEventListener('mouseleave', () => hover = 0);
    gsap.ticker.add((t, dt) => {
      const half = run.scrollWidth / 2; if (!half) return;
      const speed = (hover ? .25 : 1) * (0.06 + Math.min(Math.abs(vel), 60) * .02);
      x += dir * speed * dt * (vel < 0 ? -1 : 1);
      if (x <= -half) x += half; if (x > 0) x -= half;
      gsap.set(run, { x, skewX: gsap.utils.clamp(-8, 8, -vel * .25) });
    });
  });

  // ---- finale + promise
  gsap.fromTo('.finale__stamp', { xPercent: 20 }, { xPercent: -15, ease: 'none', scrollTrigger: { trigger: '.finale', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.services li', { x: 40, autoAlpha: 0, stagger: .1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.services', start: 'top 85%' } });
  $$('.skyline--finale path').forEach(p => gsap.to(p, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.finale', start: 'top 50%', end: 'bottom bottom', scrub: true } }));
  gsap.from('.pillar', { y: 60, autoAlpha: 0, stagger: .1, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.pillars', start: 'top 85%' } });
  const tb = $$('.tex-band span');
  gsap.fromTo(tb[0], { xPercent: -25 }, { xPercent: 5, ease: 'none', scrollTrigger: { trigger: '.tex-band', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo(tb[1], { xPercent: 25 }, { xPercent: -5, ease: 'none', scrollTrigger: { trigger: '.tex-band', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* ---------- pointer effects (desktop) ---------- */
  if (fine) {
    // depth parallax on stages
    $$('[data-tilt]').forEach(st => {
      st.addEventListener('mousemove', e => {
        const r = st.getBoundingClientRect();
        gsap.to(st, { '--mx': ((e.clientX - r.left) / r.width - .5) * 30, '--my': ((e.clientY - r.top) / r.height - .5) * 22, duration: .9, ease: 'power3.out', overwrite: 'auto' });
      });
      st.addEventListener('mouseleave', () => gsap.to(st, { '--mx': 0, '--my': 0, duration: 1.2, ease: 'elastic.out(1,.6)', overwrite: 'auto' }));
    });
    // 3D tilt cards
    $$('.cat').forEach(c => {
      c.addEventListener('mousemove', e => {
        const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        gsap.to(c, { rotationY: px * 8, rotationX: -py * 8, transformPerspective: 1000, duration: .6, ease: 'power3.out' });
      });
      c.addEventListener('mouseleave', () => gsap.to(c, { rotationY: 0, rotationX: 0, duration: 1, ease: 'elastic.out(1,.5)' }));
    });
    // magnetic buttons
    $$('.magnet, .bagbtn').forEach(b => {
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .3, y: (e.clientY - r.top - r.height / 2) * .4, duration: .5, ease: 'power3.out' });
      });
      b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .9, ease: 'elastic.out(1,.4)' }));
    });
    // cursor
    const cur = $('#cursor'), txt = $('#cursorTxt');
    const cx = gsap.quickTo(cur, 'x', { duration: .45, ease: 'power3' }), cy = gsap.quickTo(cur, 'y', { duration: .45, ease: 'power3' });
    const dot = $('.cursor__dot');
    let shown = false;
    addEventListener('mousemove', e => {
      if (!shown) { shown = true; gsap.set(cur, { x: e.clientX, y: e.clientY }); gsap.to(cur, { opacity: 1, duration: .3 }); }
      cx(e.clientX); cy(e.clientY);
      gsap.set(dot, { x: 0, y: 0 });
      const t = e.target;
      const lab = t.closest('[data-cursor]'), link = t.closest('a, button, select');
      const label = link ? '' : (lab ? lab.dataset.cursor : '');
      cur.classList.toggle('is-label', !!label); txt.textContent = label;
      cur.classList.toggle('is-link', !!link);
      cur.classList.toggle('is-dark', !!t.closest('.chapter--pm, .sale, .finale, .foot'));
    });
    addEventListener('mousedown', () => cur.classList.add('is-down'));
    addEventListener('mouseup', () => cur.classList.remove('is-down'));
    document.documentElement.addEventListener('mouseleave', () => gsap.to(cur, { opacity: 0, duration: .2 }));
    document.documentElement.addEventListener('mouseenter', () => shown && gsap.to(cur, { opacity: 1, duration: .2 }));
  }

  // redraw skylines on width change
  let rz, lastW = innerWidth;
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (innerWidth === lastW) return; lastW = innerWidth; $$('.skyline').forEach(drawSkyline); ScrollTrigger.refresh(); }, 300); });
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
