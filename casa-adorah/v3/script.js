/* Casa Adorah · "A Day in Nairobi" — horizontal story, hotspots, quick-buy, side cart */
(() => {
  const STORE = 'https://casaadorah.com';
  const P = (window.CA && window.CA.products) || {};
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const fmt = n => 'KSh ' + Number(n).toLocaleString('en-KE');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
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
  const tick = () => {
    try { clock.textContent = new Intl.DateTimeFormat('en-GB', { hour:'2-digit', minute:'2-digit', timeZone:'Africa/Nairobi' }).format(new Date()); }
    catch (e) { clock.textContent = ''; }
  };
  tick(); setInterval(tick, 20000);

  /* ---------- hand-drawn skyline ---------- */
  function rng(seed) { let s = seed * 9301 + 49297; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
  function drawSkyline(svg) {
    const W = Math.max(300, svg.clientWidth), H = Math.max(60, svg.clientHeight);
    const r = rng(+svg.dataset.seed || 1);
    const base = H - 1.5, pts = [[0, base]];
    let x = 0, kicc = false, guard = 0;
    while (x < W && guard++ < 400) {
      x += 8 + r() * 36; pts.push([x, base]);
      const k = r();
      if (!kicc && x > W * 0.3 && k < 0.35) {                      // KICC: cylinder, ledge, cone
        const w = 44, h = H * 0.62;
        pts.push([x, base - h * .18], [x + 7, base - h * .18], [x + 7, base - h], [x + 4, base - h], [x + w / 2, base - h - H * .17], [x + w - 4, base - h], [x + w - 7, base - h], [x + w - 7, base - h * .18], [x + w, base - h * .18], [x + w, base]);
        x += w; kicc = true;
      } else if (k < 0.2) {                                         // jacaranda: trunk + bumpy crown
        const cx = x + 26, rr = 13 + r() * 10, cy = base - 24 - rr * .55;
        pts.push([cx - 2, base], [cx - 2, base - 22]);
        for (let a = 205; a >= -25; a -= 18) { const rad = a * Math.PI / 180, b = rr * (1 + (r() - .5) * .3); pts.push([cx + Math.cos(rad) * b * 1.35, cy - Math.sin(rad) * b]); }
        pts.push([cx + 2, base - 22], [cx + 2, base]); x = cx + 30;
      } else if (k < 0.3) {                                         // acacia: flat canopy
        const cx = x + 36;
        pts.push([cx, base], [cx - 3, base - 26], [cx - 32, base - 29], [cx - 27, base - 37], [cx + 27, base - 39], [cx + 33, base - 30], [cx + 3, base - 27], [cx + 2, base]);
        x = cx + 36;
      } else {                                                      // towers
        const w = 26 + r() * 64, h = H * (.22 + r() * .55);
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

  /* ---------- sale ticker columns ---------- */
  (function buildSale() {
    const host = $('#saleCols'); if (!host) return;
    const items = [...(window.CA.ticker || []), ...Object.values(P).map(p => [p.type, p.p])];
    for (let c = 0; c < 3; c++) {
      const list = items.filter((_, i) => i % 3 === c);
      const html = list.map((it, i) => `<div class="sale__item${i % 2 ? ' alt' : ''}">${it[0]}<small>${fmt(it[1])}</small></div>`).join('');
      host.insertAdjacentHTML('beforeend', `<div class="sale__col"><div class="sale__run">${html}${html}</div></div>`);
    }
  })();

  /* ---------- bag state ---------- */
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem('ca-v3-bag') || '[]').filter(i => P[i.h]); } catch (e) { bag = []; }
  const save = () => { try { localStorage.setItem('ca-v3-bag', JSON.stringify(bag)); } catch (e) {} };
  const sizesOf = h => (P[h] ? P[h].s : []);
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
      b.type = 'button'; b.role = 'radio'; b.textContent = label;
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
    if (r.right < -40 || r.left > innerWidth + 40) return closeQB();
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
    if (!qbSize) { const s = $('#qbSizes'); s.animate([{ transform:'translateX(0)' }, { transform:'translateX(-6px)' }, { transform:'translateX(6px)' }, { transform:'translateX(0)' }], { duration: 300 }); return; }
    const h = qbFor; closeQB(); addToBag(h, qbSize);
  };
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-p]');
    if (t) { e.preventDefault(); e.stopPropagation(); (qbFor === t.dataset.p && !qb.hidden) ? closeQB() : openQB(t.dataset.p, t); return; }
    const look = e.target.closest('[data-look]');
    if (look) { look.dataset.look.split(',').forEach((h, i, a) => addToBag(h, null, i === a.length - 1)); return; }
    if (!qb.hidden && !e.target.closest('#qb')) closeQB();
  });
  addEventListener('resize', placeQB);

  /* ---------- side cart ---------- */
  const cart = $('#cart'), veil = $('#veil');
  function openCart() { closeQB(); veil.hidden = false; requestAnimationFrame(() => { veil.classList.add('is-in'); cart.classList.add('is-open'); }); cart.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; setTimeout(() => $('#cartClose').focus(), 300); }
  function closeCart() { veil.classList.remove('is-in'); cart.classList.remove('is-open'); cart.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; setTimeout(() => veil.hidden = true, 400); }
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
    else if (up) { const h = up.dataset.up; if (P[h].s.length > 1) { closeCart(); setTimeout(() => openQB(h, up), 50); return; } addToBag(h, null, false); return; }
    else return;
    save(); renderCart();
  });
  cart.addEventListener('change', e => {
    const s = e.target.closest('[data-sz]'); if (!s) return;
    bag[+s.dataset.sz].vid = +s.value; save(); renderCart();
  });
  renderCart();

  let toastT;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('is-in'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-in'), 2200); }

  /* ---------- chapters / day progress ---------- */
  const hdr = $('#hdr'), fill = $('#dayFill'), sun = $('#daySun');
  const DARK = p => p.matches('.time--pm, .sale, .finale');
  function setChapter(panel) {
    $('#cartMoment').textContent = `${panel.dataset.chapter} · ${panel.dataset.label}`;
    hdr.classList.toggle('is-dark', DARK(panel));
  }
  function setProgress(pr) {
    fill.style.width = (pr * 100) + '%'; sun.style.left = (pr * 100) + '%';
    sun.classList.toggle('is-moon', pr > .74);
  }

  /* ---------- motion ---------- */
  if (!window.gsap || !window.ScrollTrigger) { skyPaths.forEach(p => p.style.strokeDashoffset = 0); return; }
  gsap.registerPlugin(ScrollTrigger);
  const panels = $$('#track .panel');

  // intro entrance
  if (!reduce) {
    gsap.from('.intro__title .ln > span', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .12, delay: .15 });
    gsap.from('.intro__photo', { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'expo.inOut' });
    gsap.from('.intro__block', { scaleY: 0, transformOrigin: 'top', duration: 1.2, ease: 'expo.inOut', delay: .1 });
    gsap.from(['.intro__sun', '.intro__circle'], { scale: 0, duration: 1, ease: 'back.out(1.6)', delay: .7, stagger: .1 });
    gsap.from('.intro__copy > *', { y: 24, opacity: 0, duration: .9, ease: 'power3.out', stagger: .08, delay: .6 });
  }
  setChapter(panels[0]);

  const mm = gsap.matchMedia();

  mm.add('(min-width: 901px)', () => {
    const track = $('#track');
    const dist = () => track.scrollWidth - innerWidth;
    const H = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: '#day', pin: true, scrub: reduce ? true : 1, end: () => '+=' + dist(), invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: s => { setProgress(s.progress); placeQB(); },
        onLeave: () => { hdr.classList.add('is-solid'); hdr.classList.remove('is-dark'); }, onEnterBack: () => hdr.classList.remove('is-solid')
      }
    });
    const ca = { containerAnimation: H };

    panels.forEach(panel => ScrollTrigger.create({ trigger: panel, ...ca, start: 'left 55%', end: 'right 55%', onToggle: s => s.isActive && setChapter(panel) }));
    skyPaths.forEach(path => {
      const panel = path.closest('.panel');
      gsap.to(path, { strokeDashoffset: 0, ease: 'none', scrollTrigger: panel === panels[0]
        ? { trigger: '#day', start: 'top top', end: () => '+=' + innerWidth * .8, scrub: true }
        : { trigger: panel, ...ca, start: 'left 85%', end: 'right 70%', scrub: true } });
    });
    if (reduce) return;

    $$('#track [data-px]').forEach(el => {
      const v = parseFloat(el.dataset.px), panel = el.closest('.panel');
      if (panel === panels[0]) {
        gsap.to(el, { x: () => -v * innerWidth / 100, ease: 'none', scrollTrigger: { trigger: '#day', start: 'top top', end: () => '+=' + innerWidth, scrub: true } });
      } else {
        gsap.fromTo(el, { x: () => v * innerWidth / 100 }, { x: () => -v * innerWidth / 100, ease: 'none', scrollTrigger: { trigger: panel, ...ca, start: 'left right', end: 'right left', scrub: true } });
      }
    });
    $$('#track [data-slide]').forEach(el => {
      gsap.fromTo(el, { x: () => innerWidth * .26 }, { x: 0, ease: 'none', scrollTrigger: { trigger: el.closest('.panel'), ...ca, start: 'left right', end: 'left 5%', scrub: true } });
    });
    $$('#track .block').forEach(el => {
      gsap.from(el, { scaleX: 0, transformOrigin: 'left center', ease: 'none', scrollTrigger: { trigger: el.closest('.panel'), ...ca, start: 'left 95%', end: 'left 25%', scrub: true } });
    });
    $$('#track .frame').forEach(el => {
      gsap.from(el, { clipPath: 'inset(0 0 0 100%)', ease: 'none', scrollTrigger: { trigger: el, ...ca, start: 'left 100%', end: 'left 62%', scrub: true } });
    });
    $$('#track [data-rise]').forEach(el => {
      gsap.from(el, { yPercent: 22 + 12 * +el.dataset.rise, ease: 'none', scrollTrigger: { trigger: el.closest('.cat'), ...ca, start: 'left right', end: 'center 55%', scrub: true } });
    });
    $$('#track .cat').forEach(el => {
      gsap.from(el, { clipPath: 'inset(12% 0 12% 0)', ease: 'none', scrollTrigger: { trigger: el, ...ca, start: 'left right', end: 'left 55%', scrub: true } });
    });
  });

  mm.add('(max-width: 900px)', () => {
    panels.forEach(panel => ScrollTrigger.create({ trigger: panel, start: 'top 50%', end: 'bottom 50%', onToggle: s => s.isActive && setChapter(panel) }));
    ScrollTrigger.create({ trigger: '#day', start: 'top top', end: 'bottom bottom', onUpdate: s => setProgress(s.progress), onLeave: () => { hdr.classList.add('is-solid'); hdr.classList.remove('is-dark'); }, onEnterBack: () => hdr.classList.remove('is-solid') });
    skyPaths.forEach(path => gsap.to(path, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: path.closest('.panel'), start: 'top 80%', end: 'bottom 60%', scrub: true } }));
    if (reduce) return;
    $$('#track [data-px]').forEach(el => {
      const v = parseFloat(el.dataset.px);
      gsap.fromTo(el, { y: v * 3 }, { y: -v * 3, ease: 'none', scrollTrigger: { trigger: el.closest('.panel'), start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    $$('#track [data-slide]').forEach(el => gsap.from(el, { xPercent: 45, opacity: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 40%', scrub: true } }));
    $$('#track .block').forEach(el => gsap.from(el, { scaleX: 0, transformOrigin: 'left center', ease: 'none', scrollTrigger: { trigger: el.closest('.stage'), start: 'top 90%', end: 'top 40%', scrub: true } }));
    $$('#track [data-rise]').forEach(el => gsap.from(el, { yPercent: 25, ease: 'none', scrollTrigger: { trigger: el.closest('.cat'), start: 'top bottom', end: 'center center', scrub: true } }));
  });

  // redraw skylines on resize (sizes are measured)
  let rz, lastW = innerWidth;
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (innerWidth === lastW) return; lastW = innerWidth; $$('.skyline').forEach(drawSkyline); ScrollTrigger.refresh(); }, 300); });
  // fonts can shift widths
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
