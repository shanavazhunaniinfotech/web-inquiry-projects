(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  if (reduced || !G) root.classList.add('reduced');
  const fmt = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));

  /* ---------- data ---------- */
  const F = [
    { s: 'Focus', pre: 'Velvet Chai', tag: 'Think sharper.', t: '07:30 · Before work', box: 'activate', c: '#906c42', img: 'focus', bot: ['Brahmi', 'Cinnamon', 'Cardamom', 'Ginger'] },
    { s: 'Drive', pre: 'Shilajit', tag: 'Push further.', t: '09:00 · Pre-activity', box: 'activate', c: '#2f4850', img: 'drive', bot: ['Shilajit', 'Tribulus', 'Ashwagandha'] },
    { s: 'Glow', pre: 'Saffron', tag: 'Radiance from within.', t: '10:30 · With breakfast', box: 'activate', c: '#925d24', img: 'glow', bot: ['Seabuckthorn', 'Shatavari', 'Amla'] },
    { s: 'Genius', pre: 'Little', tag: 'Brilliant by nature.', t: 'Any time · Ages 4+', box: 'activate', c: '#2e6878', img: 'genius', bot: ['Brahmi', 'Amla', 'Tulsi', 'Cinnamon'] },
    { s: 'Reset', pre: 'Warm Wood', tag: 'Close the day.', t: '18:30 · End of day', box: 'restore', c: '#7a4f32', img: null, bot: ['Botanicals to be supplied'] },
    { s: 'Balance', pre: 'Moon', tag: 'Find your centre.', t: 'Daily', box: 'restore', c: '#6f7958', img: 'balance', bot: ['Botanicals to be supplied'] },
    { s: 'Paan', pre: 'Digestive', tag: 'The ritual after the meal.', t: '20:30 · After dinner', box: 'restore', c: '#4b663e', img: 'paan', bot: ['Botanicals to be supplied'] },
    { s: 'Calm', pre: 'Ashwagandha', tag: 'Breathe, then begin.', t: '22:00 · Evening', box: 'restore', c: '#916a60', img: 'calm', bot: ['Ashwagandha', 'more to be supplied'] },
  ];
  const P = {
    activate: { name: 'Activate', img: '../assets/focus.webp', sub: 49.5, once: 55 },
    restore: { name: 'Restore', img: '../assets/calm.webp', sub: 49.5, once: 55 },
    pair: { name: 'The pair', img: '../assets/disc.webp', cut: true, once: 110, onceOnly: true },
  };

  /* ---------- accordion build ---------- */
  const acc = $('[data-acc]');
  acc.innerHTML = F.map((f, i) => `
    <article class="fx${i === 0 ? ' is-open' : ''}" style="--c:${f.c}" tabindex="0" data-i="${i}" aria-label="${f.pre} ${f.s}">
      ${f.img ? `<img class="fx__img" src="../assets/${f.img}.webp" alt="" loading="lazy">` : `<img class="fx__img" src="../assets/disc.webp" alt="" loading="lazy" style="object-fit:contain;transform:scale(.8)">`}
      <div class="fx__shade"></div>
      <span class="fx__n">0${i + 1}</span>
      <p class="fx__v">${f.s}<small>${f.box === 'activate' ? '☀' : '☾'}</small></p>
      <div class="fx__body">
        <p class="fx__time">${f.t} · ${f.box === 'activate' ? 'Activate' : 'Restore'}</p>
        <h3><span>${f.pre}</span>${f.s}</h3>
        <p class="fx__tag">${f.tag}</p>
        <div class="fx__bot">${f.bot.map(b => `<span>${b}</span>`).join('')}</div>
        <button class="fx__add" data-add="${f.box}">Add ${f.box === 'activate' ? 'Activate' : 'Restore'} · $49.50 →</button>
      </div>
    </article>`).join('');
  const open = el => $$('.fx', acc).forEach(x => x.classList.toggle('is-open', x === el));
  $$('.fx', acc).forEach(el => {
    if (matchMedia('(hover:hover)').matches) el.addEventListener('mouseenter', () => open(el));
    el.addEventListener('click', e => { if (!e.target.closest('[data-add]')) open(el); });
    el.addEventListener('focus', () => open(el));
  });

  /* ---------- intro ---------- */
  const finishIntro = cb => {
    if (reduced || !G) { root.classList.add('done'); return cb(); }
    const tl = gsap.timeline({ onComplete: () => root.classList.add('done') });
    tl.from('.intro__word span', { yPercent: 100, opacity: 0, stagger: .07, duration: 1, ease: 'expo.out' })
      .to('[data-intro-bar]', { width: '100%', duration: 1.1, ease: 'power2.inOut' }, 0)
      .to('.intro__word span', { yPercent: -100, opacity: 0, stagger: .05, duration: .7, ease: 'expo.in' }, 1.15)
      .to('.intro', { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, 1.5)
      .add(cb, 1.75);
  };

  /* ---------- lenis ---------- */
  let lenis = null;
  if (!reduced && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (G) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  const go = el => lenis ? lenis.scrollTo(el, { offset: -84, duration: 1.5 }) : el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const el = a.getAttribute('href').length > 1 && document.querySelector(a.getAttribute('href')); if (!el) return;
    e.preventDefault(); closeMenu(); closeCart(); go(el);
  });

  /* ---------- nav ---------- */
  const nav = $('.nav'); let ly = 0;
  addEventListener('scroll', () => { const y = scrollY; nav.classList.toggle('is-hidden', y > ly && y > 500 && !root.classList.contains('menu-open')); ly = y; }, { passive: true });
  const burger = $('[data-menu-toggle]');
  function closeMenu() { root.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); if (!root.classList.contains('cart-open')) lenis && lenis.start(); }
  burger.addEventListener('click', () => { const o = !root.classList.contains('menu-open'); root.classList.toggle('menu-open', o); burger.setAttribute('aria-expanded', String(o)); o ? lenis && lenis.stop() : lenis && lenis.start(); });
  const secs = ['shop', 'formulas', 'ritual', 'origin', 'gift'].map(id => document.getElementById(id));
  addEventListener('scroll', () => {
    let cur = null; secs.forEach(s => { const r = s.getBoundingClientRect(); if (r.top < innerHeight * .4 && r.bottom > innerHeight * .4) cur = s.id; });
    $$('.nav__pill a').forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + cur));
  }, { passive: true });

  /* ---------- plans ---------- */
  $$('[data-prod]').forEach(card => {
    const id = card.dataset.prod;
    $$('.seg label', card).forEach(l => l.querySelector('input').addEventListener('change', () => {
      $$('.seg label', card).forEach(x => x.classList.toggle('is-on', x.querySelector('input').checked));
      const plan = l.querySelector('input').value;
      $('[data-price]', card).textContent = fmt(P[id][plan]);
      $('[data-compare]', card).style.display = plan === 'sub' ? '' : 'none';
      $('[data-pricenote]', card).textContent = plan === 'sub' ? '/ month · save 10%' : 'one-time';
    }));
  });

  /* ---------- shop switch + sticky stage ---------- */
  const media = $('[data-split-media]'), pill = $('[data-switch-pill]'), cap = $('[data-split-cap]');
  const setBox = id => {
    $$('[data-stage]').forEach(s => s.classList.toggle('is-on', s.dataset.stage === id));
    media.classList.toggle('is-night', id === 'restore');
    cap.textContent = (id === 'activate' ? 'Activate' : 'Restore') + ' · 4 × 80g discs';
    $$('.switch button').forEach(b => b.classList.toggle('is-on', b.dataset.jump === id));
    const on = $('.switch button.is-on');
    pill.style.width = on.offsetWidth + 'px'; pill.style.transform = `translateX(${on.offsetLeft - 5}px)`;
  };
  $$('.switch button').forEach(b => b.addEventListener('click', () => { setBox(b.dataset.jump); go($('#p-' + b.dataset.jump)); }));
  addEventListener('resize', () => setBox($('.switch button.is-on').dataset.jump));
  setBox('activate');
  const prodObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setBox(e.target.dataset.prod); }), { rootMargin: '-45% 0px -45% 0px' });
  $$('[data-prod]').forEach(p => prodObs.observe(p));

  /* ---------- finder ---------- */
  (() => {
    const box = $('[data-finder]'), steps = $$('.fstep', box), dots = $$('[data-finder-dots] i');
    let i = 0, ans = [], key = 'activate';
    const show = n => { i = n; steps.forEach(s => s.classList.toggle('is-on', +s.dataset.step === n)); dots.forEach((d, k) => d.classList.toggle('is-on', k <= Math.min(n, 2))); };
    const R = {
      activate: ['Activate', 'Your mornings carry the weight. Focus, Drive, Glow and Genius.', 'focus'],
      restore: ['Restore', 'Your evenings need the care. Reset, Balance, Paan and Calm.', 'calm'],
      pair: ['The pair', 'The whole day, all eight formulas: Activate and Restore together.', 'glow'],
    };
    box.addEventListener('click', e => {
      const b = e.target.closest('.fstep__opts button');
      if (b) {
        ans[i] = b.dataset.v; if (i < 2) return show(i + 1);
        const a = ans.slice(0, 2).filter(v => v === 'a').length, r = ans.slice(0, 2).filter(v => v === 'r').length;
        key = ans[0] === 'b' || ans[2] === 'gift' || a === r ? 'pair' : a > r ? 'activate' : 'restore';
        let t = R[key][1];
        if (ans[2] === 'family') t += ' Little Genius (in Activate) is made for children 4+.';
        if (ans[2] === 'gift') t += ' Add a personal film to the delivery.';
        $('[data-res-title]').textContent = R[key][0]; $('[data-res-text]').textContent = t;
        $('[data-res-img]').src = `../assets/${R[key][2]}.webp`;
        $('[data-res-add]').textContent = key === 'pair' ? 'Add the pair · $110' : `Add ${R[key][0]} · $49.50`;
        return show(3);
      }
      if (e.target.closest('[data-res-add]')) add(key);
      if (e.target.closest('[data-res-again]')) { ans = []; show(0); }
    });
  })();

  /* ---------- cart ---------- */
  const cartEl = $('[data-cart]');
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('adva3-cart') || '[]').filter(l => P[l.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('adva3-cart', JSON.stringify(cart)); } catch (e) {} };
  const lp = l => (P[l.id].onceOnly ? P[l.id].once : P[l.id][l.plan]) * l.qty;
  function add(id, plan) {
    plan = plan || document.querySelector(`input[name="plan-${id}"]:checked`)?.value || 'sub';
    if (P[id].onceOnly) plan = 'once';
    const f = cart.find(l => l.id === id && l.plan === plan); f ? f.qty++ : cart.push({ id, plan, qty: 1 });
    save(); render(); openCart();
    const bag = $('.nav__bag'); bag.classList.add('bump'); setTimeout(() => bag.classList.remove('bump'), 450);
  }
  function openCart() { root.classList.add('cart-open'); cartEl.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); setTimeout(() => $('.cart__x').focus(), 60); }
  function closeCart() { if (!root.classList.contains('cart-open')) return; root.classList.remove('cart-open'); cartEl.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); }
  function ups() {
    if (!cart.length) return [];
    const ids = cart.map(l => l.id), A = ids.includes('activate') || ids.includes('pair'), R = ids.includes('restore') || ids.includes('pair'), o = [];
    if (A && !R) o.push({ id: 'restore', tag: 'Complete your day', t: 'Restore', d: 'The evening half: Reset, Balance, Calm, Paan.', btn: 'Add · $49.50/mo' });
    if (R && !A) o.push({ id: 'activate', tag: 'Complete your day', t: 'Activate', d: 'The morning half: Focus, Drive, Glow, Genius.', btn: 'Add · $49.50/mo' });
    const once = cart.find(l => l.plan === 'once' && !P[l.id].onceOnly);
    if (once) o.push({ swap: once.id, tag: 'Save 10%', t: `Subscribe to ${P[once.id].name}`, d: 'Save $5.50 every month. Cancel anytime.', btn: 'Switch & save' });
    if (!ids.includes('pair')) o.push({ id: 'pair', tag: 'Gift', t: 'Gift the pair', d: 'All eight formulas, with a personal film.', btn: 'Add · $110' });
    return o.slice(0, 3);
  }
  function render() {
    const n = cart.reduce((s, l) => s + l.qty, 0);
    $$('[data-cart-count]').forEach(c => c.textContent = n);
    cartEl.classList.toggle('is-empty', !cart.length);
    $('[data-cart-items]').innerHTML = cart.map((l, i) => {
      const p = P[l.id];
      const pl = p.onceOnly ? 'One-time · both boxes' : l.plan === 'sub' ? 'Monthly · save 10%' : 'One-time';
      const sw = p.onceOnly ? '' : `<button data-swap="${i}">${l.plan === 'sub' ? 'Buy once' : 'Subscribe'}</button>`;
      return `<li class="ci"><img src="${p.img}" alt=""${p.cut ? ' class="cut"' : ''}><div><h3>${p.name}</h3><p class="ci__plan">${pl}${sw}</p>
        <div class="qty"><button data-dec="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-inc="${i}" aria-label="Increase">+</button></div></div>
        <div class="ci__r"><span class="ci__p">${fmt(lp(l))}</span><button class="ci__rm" data-rm="${i}">Remove</button></div></li>`;
    }).join('');
    const u = ups();
    $('[data-upsell]').style.display = u.length ? '' : 'none';
    $('[data-upsell-list]').innerHTML = u.map(x => { const p = P[x.id || x.swap]; return `<div class="up"><div class="up__top"><img src="${p.img}" alt=""${p.cut ? ' class="cut"' : ''}><div><span class="up__tag">${x.tag}</span><b>${x.t}</b></div></div><small>${x.d}</small><button ${x.id ? `data-up-add="${x.id}"` : `data-up-swap="${x.swap}"`}>${x.btn}</button></div>`; }).join('');
    $('[data-subtotal]').textContent = '$' + cart.reduce((s, l) => s + lp(l), 0).toFixed(2);
    const sv = cart.filter(l => l.plan === 'sub' && !P[l.id].onceOnly).reduce((s, l) => s + 5.5 * l.qty, 0);
    const se = $('[data-savings]'); se.hidden = !sv; se.textContent = `You're saving $${sv.toFixed(2)} a month.`;
    const ids = cart.map(l => l.id), m = ids.includes('activate') || ids.includes('pair'), ev = ids.includes('restore') || ids.includes('pair');
    $('[data-m="am"]').classList.toggle('is-on', m); $('[data-m="pm"]').classList.toggle('is-on', ev);
    $('[data-goal-bar]').style.width = (m && ev ? 100 : m || ev ? 50 : 0) + '%';
    $('[data-goal-text]').innerHTML = m && ev ? '<b>Your whole day is covered.</b> Morning to night.' : m ? 'Mornings sorted. <b>Add Restore</b> for your evenings.' : ev ? 'Evenings sorted. <b>Add Activate</b> for your mornings.' : 'Add a box to start your day.';
  }
  cartEl.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
    if (d.inc) cart[d.inc].qty++;
    else if (d.dec) { cart[d.dec].qty--; if (cart[d.dec].qty < 1) cart.splice(d.dec, 1); }
    else if (d.rm) cart.splice(d.rm, 1);
    else if (d.swap) { const l = cart[d.swap]; l.plan = l.plan === 'sub' ? 'once' : 'sub'; const k = cart.findIndex((x, i) => i !== +d.swap && x.id === l.id && x.plan === l.plan); if (k > -1) { cart[k].qty += l.qty; cart.splice(d.swap, 1); } }
    else if (d.upAdd) return add(d.upAdd, d.upAdd === 'pair' ? 'once' : 'sub');
    else if (d.upSwap) { const l = cart.find(x => x.id === d.upSwap && x.plan === 'once'); if (l) l.plan = 'sub'; const s = cart.filter(x => x.id === d.upSwap && x.plan === 'sub'); if (s.length > 1) { s[0].qty += s[1].qty; cart.splice(cart.indexOf(s[1]), 1); } }
    else return;
    save(); render();
  });
  document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) { e.stopPropagation(); add(b.dataset.add); } });
  $$('[data-cart-open]').forEach(b => b.addEventListener('click', openCart));
  $$('[data-cart-close]').forEach(b => b.addEventListener('click', closeCart));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeMenu(); root.classList.remove('notes-on'); } });
  let tt; const toast = m => { const t = $('[data-toast]'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 3200); };
  $('[data-checkout]').addEventListener('click', () => toast('Concept preview: this opens Shopify checkout in the live build.'));
  render();

  /* ---------- buybar + newsletter ---------- */
  const bb = $('[data-buybar]'), shop = $('#shop');
  addEventListener('scroll', () => { const r = shop.getBoundingClientRect(); bb.classList.toggle('is-on', scrollY > innerHeight * .8 && !(r.top < innerHeight && r.bottom > 0)); }, { passive: true });
  $('[data-news]').addEventListener('submit', e => { e.preventDefault(); $('[data-news-ok]').hidden = false; e.target.querySelector('input').value = ''; });

  /* ---------- notes ---------- */
  const NOTES = [
    ['Hero — all eight in one view', 'The 8 packs spin in a 3D ring under the headline "Eight moments. One chocolate that works." A visitor sees the whole range in the first second, and the main button carries the price.'],
    ['Why ADVÀ — bento grid', 'The four reasons to believe (chocolate first, 8 formulas, one origin, ⅓ disc serving) in tiles you can scan in 5 seconds. Modern, clean, easy to edit in Shopify sections.'],
    ['Shop — sticky split screen', 'Reads like a product page. The pack stage stays fixed while Activate, then Restore, scroll past. Subscribe is pre-selected. A morning/evening switch jumps between boxes. This is also the preview of how the PDP would look.'],
    ['Formulas — expanding columns', 'Eight colour columns, one per formula, using the real pack colours. Hover opens one with its time, botanicals and an Add button for the right box.'],
    ['Finder — 3 taps', 'A cream panel to change the rhythm of the page. No email gate; ends in one product.'],
    ['Ritual — stacking cards', 'Break, Place, Melt stack on top of each other as you scroll, teaching the new format in three beats.'],
    ['Origin — circle reveal', 'The Kerala photo opens from a small circle as you scroll, with three hard facts beside it.'],
    ['Science — research links', 'Large editorial links to the studies cited on their current site.'],
    ['Gift — film on a phone', 'Shows the gift idea visually: the box plus a personal film.'],
    ['FAQ', 'Answers the last objections. No invented reviews; a reviews block can slot in after launch.'],
    ['Closer — giant marquee button', 'The whole band is one "Shop the boxes" link, then the newsletter in their "never a sale" voice.'],
  ];
  $('[data-notes-list]').innerHTML = NOTES.map(n => `<li><b>${n[0]}</b>${n[1]}</li>`).join('') + '<li><b>Side cart with upsells</b>Cream drawer with a morning→evening meter and swipeable upsell cards (other box, switch to subscribe, gift the pair).</li>';
  $$('[data-note]').forEach(s => { const p = document.createElement('span'); p.className = 'pin'; p.textContent = s.dataset.note; s.appendChild(p); });
  $$('[data-notes-toggle]').forEach(b => b.addEventListener('click', () => { const on = root.classList.toggle('notes-on'); $('.notes-btn').setAttribute('aria-pressed', String(on)); $('[data-notes]').setAttribute('aria-hidden', String(!on)); }));
  if (/[?&]notes=1/.test(location.search)) root.classList.add('notes-on');

  /* ---------- orbit (runs even without GSAP) ---------- */
  const ring = $('[data-ring]');
  let ang = 0, vel = 0, drag = false, lastX = 0, boost = 0;
  const orbit = $('[data-orbit]'); const cards = $$('.orbit__card', ring);
  orbit.addEventListener('pointerdown', e => { drag = true; lastX = e.clientX; orbit.setPointerCapture(e.pointerId); });
  orbit.addEventListener('pointermove', e => { if (!drag) return; vel = (e.clientX - lastX) * .25; lastX = e.clientX; });
  addEventListener('pointerup', () => { drag = false; });
  orbit.style.touchAction = 'pan-y';
  let lastT = performance.now();
  const spin = t => {
    const dt = Math.min(50, t - lastT); lastT = t;
    if (!reduced) ang += (drag ? vel : .012 * dt + vel + boost);
    vel *= .92; boost *= .9;
    ring.style.transform = `rotateX(-8deg) rotateY(${ang}deg)`;
    cards.forEach((el, i) => { const k = Math.cos((ang + i * 45) * Math.PI / 180); el.style.filter = `brightness(${(.35 + .65 * (k + 1) / 2).toFixed(3)})`; });
    requestAnimationFrame(spin);
  };
  requestAnimationFrame(spin);

  /* ---------- motion ---------- */
  if (reduced || !G) { finishIntro(() => {}); return; }
  gsap.registerPlugin(ScrollTrigger);

  // split headings into words
  $$('[data-lines]').forEach(el => {
    const walk = (node, em) => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return; if (/^\s+$/.test(w)) return frag.appendChild(document.createTextNode(' '));
          const o = document.createElement('span'); o.className = 'ln'; const i = document.createElement('span');
          if (em) { const e = document.createElement('em'); e.textContent = w; i.appendChild(e); } else i.textContent = w;
          o.appendChild(i); frag.appendChild(o);
        });
        n.replaceWith(frag);
      } else if (n.tagName === 'EM') { walk(n, true); n.replaceWith(...n.childNodes); }
    });
    walk(el, false);
    const words = $$('.ln>span', el);
    gsap.set(words, { yPercent: 115 });
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(words, { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: .04 }) });
  });

  gsap.set('.hero__line>span', { yPercent: 110 });
  gsap.set(['.hero__top', '.hero__bottom'], { opacity: 0, y: 20 });
  gsap.set('.orbit', { opacity: 0, scale: .7 });
  finishIntro(() => {
    gsap.to('.hero__line>span', { yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: .12 });
    gsap.to('.orbit', { opacity: 1, scale: 1, duration: 1.8, ease: 'expo.out', delay: .2 });
    boost = 8;
    gsap.to(['.hero__top', '.hero__bottom'], { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', delay: .5, stagger: .1 });
  });

  // hero parallax + orbit lift on scroll
  gsap.to('.orbit', { yPercent: -22, scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__title', { yPercent: -30, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => { boost = Math.min(Math.abs(s.getVelocity()) / 220, 9) * Math.sign(s.getVelocity() || 1); } });

  // band marquee
  $$('[data-band], [data-closer]').forEach((tr, k) => {
    let x = 0, b = 0; const dir = k ? -1 : -1;
    gsap.ticker.add((t, dt) => { x += dir * (.05 + b) * dt; const h = tr.scrollWidth / 2; if (x <= -h) x += h; tr.style.transform = `translate3d(${x}px,0,0)`; b *= .93; });
    ScrollTrigger.create({ trigger: tr, start: 'top bottom', end: 'bottom top', onUpdate: s => { b = Math.min(Math.abs(s.getVelocity()) / 3000, 1.2); } });
  });

  // bento rise + count
  ScrollTrigger.batch('[data-rise]', { start: 'top 90%', onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: .09 }) });
  const cnt = $('[data-count]');
  ScrollTrigger.create({ trigger: cnt, start: 'top 85%', once: true, onEnter: () => { const o = { v: 0 }; gsap.to(o, { v: 8, duration: 1.6, ease: 'power2.out', onUpdate: () => cnt.textContent = Math.round(o.v) }); } });

  // accordion intro
  gsap.from('.fx', { y: 80, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.acc', start: 'top 85%' } });

  // ritual stacking: shrink previous cards
  $$('.scard').forEach((c, i, all) => {
    if (i === all.length - 1) return;
    gsap.to(c, { scale: .92 + i * .02, filter: 'brightness(.85)', ease: 'none', scrollTrigger: { trigger: all[i + 1], start: 'top 85%', end: 'top 20%', scrub: true } });
  });
  gsap.fromTo('.scard__art--break .piece', { x: 0, y: 0, rotate: 0 }, { x: 30, y: -26, rotate: 12, ease: 'none', scrollTrigger: { trigger: '.scard__art--break', start: 'top 80%', end: 'top 40%', scrub: true } });
  gsap.fromTo('.melt-ring', { strokeDashoffset: 339.3 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.scard__art--melt', start: 'top 85%', end: 'top 30%', scrub: true } });

  // origin circle reveal
  gsap.fromTo('[data-reveal-circle]', { clipPath: 'circle(18% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', ease: 'none', scrollTrigger: { trigger: '.origin', start: 'top 80%', end: 'center 50%', scrub: true } });
  gsap.fromTo('[data-reveal-circle] img', { scale: 1.35 }, { scale: 1.05, ease: 'none', scrollTrigger: { trigger: '.origin', start: 'top 80%', end: 'bottom top', scrub: true } });

  // gift phone float
  gsap.fromTo('.phone', { y: 80, rotate: 14 }, { y: -20, rotate: 4, ease: 'none', scrollTrigger: { trigger: '.gift', start: 'top bottom', end: 'bottom top', scrub: true } });

  // refs + faq
  gsap.from('.refs li', { y: 40, opacity: 0, stagger: .08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.refs', start: 'top 85%' } });
  gsap.from('.faq__list details', { y: 30, opacity: 0, stagger: .07, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.faq__list', start: 'top 85%' } });
  gsap.from('.foot__logo', { yPercent: 60, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.foot', start: 'top 85%' } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
