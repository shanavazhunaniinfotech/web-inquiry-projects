(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  if (reduced || !G) root.classList.add('reduced');
  const money = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));

  // only the two launch products exist
  const P = {
    activate: { name: 'Activate', img: '../assets/focus.webp', sub: 49.5, once: 55 },
    restore: { name: 'Restore', img: '../assets/calm.webp', sub: 49.5, once: 55 },
  };

  /* smooth scroll */
  let lenis = null;
  if (!reduced && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (G) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }

  /* gallery */
  const main = $('[data-main]'), zoom = $('[data-zoom]'), idx = $('[data-idx]');
  const thumbs = $$('.gallery__thumbs button');
  const show = (b, i) => {
    thumbs.forEach(t => t.classList.toggle('is-on', t === b));
    main.classList.add('is-swap');
    setTimeout(() => { main.src = b.dataset.src; main.alt = b.dataset.alt; main.classList.remove('is-swap'); }, 260);
    idx.textContent = String(i + 1).padStart(2, '0');
  };
  thumbs.forEach((b, i) => b.addEventListener('click', () => show(b, i)));
  zoom.addEventListener('click', () => zoom.classList.toggle('is-zoom'));
  zoom.addEventListener('pointermove', e => { const r = zoom.getBoundingClientRect(); main.style.setProperty('--ox', ((e.clientX - r.left) / r.width * 100) + '%'); main.style.setProperty('--oy', ((e.clientY - r.top) / r.height * 100) + '%'); });
  zoom.addEventListener('pointerleave', () => zoom.classList.remove('is-zoom'));

  /* moments chips */
  const M = [
    ['Focus', 'Think sharper. Brahmi, cinnamon, cardamom, ginger. Best 15–20 minutes before you begin.', 0],
    ['Drive', 'Push further. Shilajit, tribulus, ashwagandha. 20–30 minutes before training or a long work block.', 1],
    ['Glow', 'Radiance from within. Seabuckthorn, shatavari, amla. With or just after breakfast.', 2],
    ['Genius', 'Brilliant by nature. Brahmi, amla, tulsi, cinnamon. ⅓ disc a day for children 4+.', 3],
  ];
  $$('.moment').forEach(b => b.addEventListener('click', () => {
    $$('.moment').forEach(x => x.classList.toggle('is-on', x === b));
    const m = M[+b.dataset.m];
    $('[data-minfo]').innerHTML = `<b>${m[0]}</b> · ${m[1]}`;
    show(thumbs[m[2]], m[2]);
  }));

  /* plan + qty */
  let plan = 'sub', qty = 1;
  const upd = () => {
    $('[data-total]').textContent = money(P.activate[plan] * qty);
    $('[data-stick-plan]').textContent = plan === 'sub' ? 'Subscribe · $49.50 / month' : 'One-time · $55';
  };
  $$('.plan input').forEach(i => i.addEventListener('change', () => { plan = i.value; $$('.plan').forEach(l => l.classList.toggle('is-on', l.querySelector('input').checked)); upd(); }));
  $$('[data-q]').forEach(b => b.addEventListener('click', () => { qty = Math.max(1, Math.min(9, qty + +b.dataset.q)); $('[data-qty]').textContent = qty; upd(); }));

  /* tabs */
  $$('[data-tab]').forEach(b => b.addEventListener('click', () => {
    $$('[data-tab]').forEach(x => x.classList.toggle('is-on', x === b));
    $$('[data-pane]').forEach(p => p.classList.toggle('is-on', p.dataset.pane === b.dataset.tab));
  }));

  /* cart */
  const cartEl = $('[data-cart]');
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('adva-pdp-cart') || '[]').filter(l => P[l.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('adva-pdp-cart', JSON.stringify(cart)); } catch (e) {} };
  const add = (id, pl, q = 1) => {
    const f = cart.find(l => l.id === id && l.plan === pl); f ? f.qty += q : cart.push({ id, plan: pl, qty: q });
    save(); render(); openCart();
    const c = $('.header__cart'); c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 450);
  };
  function openCart() { root.classList.add('cart-open'); cartEl.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); setTimeout(() => $('.cart__x').focus(), 60); }
  function closeCart() { root.classList.remove('cart-open'); cartEl.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); }
  function render() {
    const n = cart.reduce((s, l) => s + l.qty, 0);
    $$('[data-cart-count]').forEach(c => c.textContent = n);
    cartEl.classList.toggle('is-empty', !cart.length);
    $('[data-items]').innerHTML = cart.map((l, i) => {
      const p = P[l.id];
      return `<li class="ci"><img src="${p.img}" alt=""><div><h3>${p.name}</h3><p class="ci__plan">${l.plan === 'sub' ? 'Monthly · save 10%' : 'One-time'}<button data-swap="${i}">${l.plan === 'sub' ? 'Buy once' : 'Subscribe'}</button></p>
      <div class="qty"><button data-dec="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-inc="${i}" aria-label="Increase">+</button></div></div>
      <div class="ci__r"><span class="ci__p">${money(p[l.plan] * l.qty)}</span><button class="ci__rm" data-rm="${i}">Remove</button></div></li>`;
    }).join('');
    const ids = cart.map(l => l.id), A = ids.includes('activate'), R = ids.includes('restore');
    const ups = [];
    if (A && !R) ups.push({ id: 'restore', tag: 'Complete your day', t: 'Add Restore', d: 'The evening box: Reset, Balance, Calm, Paan.' });
    if (R && !A) ups.push({ id: 'activate', tag: 'Complete your day', t: 'Add Activate', d: 'The morning box: Focus, Drive, Glow, Genius.' });
    const once = cart.find(l => l.plan === 'once');
    if (once) ups.push({ swap: once.id, tag: 'Save 10%', t: `Subscribe to ${P[once.id].name}`, d: 'Save $5.50 every month. Cancel anytime.' });
    $('[data-ups-wrap]').style.display = ups.length ? '' : 'none';
    $('[data-ups]').innerHTML = ups.map(u => `<div class="up"><img src="${P[u.id || u.swap].img}" alt=""><div><span class="up__tag">${u.tag}</span><b>${u.t}</b><small>${u.d}</small></div><button ${u.id ? `data-up-add="${u.id}"` : `data-up-swap="${u.swap}"`} aria-label="${u.t}">${u.swap ? '↻' : '+'}</button></div>`).join('');
    $('[data-sub]').textContent = '$' + cart.reduce((s, l) => s + P[l.id][l.plan] * l.qty, 0).toFixed(2);
    const sv = cart.filter(l => l.plan === 'sub').reduce((s, l) => s + 5.5 * l.qty, 0);
    const se = $('[data-save]'); se.hidden = !sv; se.textContent = `You're saving $${sv.toFixed(2)} a month with subscription.`;
    $('[data-cg="am"]').classList.toggle('is-on', A); $('[data-cg="pm"]').classList.toggle('is-on', R);
    $('[data-bar]').style.width = (A && R ? 100 : A || R ? 50 : 0) + '%';
    $('[data-goal]').innerHTML = A && R ? '<b>Your whole day is covered.</b>' : A ? 'Mornings sorted. <b>Add Restore</b> for evenings.' : R ? 'Evenings sorted. <b>Add Activate</b> for mornings.' : 'Add a box to start your day.';
  }
  cartEl.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
    if (d.inc) cart[d.inc].qty++;
    else if (d.dec) { cart[d.dec].qty--; if (cart[d.dec].qty < 1) cart.splice(d.dec, 1); }
    else if (d.rm) cart.splice(d.rm, 1);
    else if (d.swap) { const l = cart[d.swap]; l.plan = l.plan === 'sub' ? 'once' : 'sub'; const k = cart.findIndex((x, i) => i !== +d.swap && x.id === l.id && x.plan === l.plan); if (k > -1) { cart[k].qty += l.qty; cart.splice(d.swap, 1); } }
    else if (d.upAdd) return add(d.upAdd, 'sub');
    else if (d.upSwap) { const l = cart.find(x => x.id === d.upSwap && x.plan === 'once'); if (l) l.plan = 'sub'; const s = cart.filter(x => x.id === d.upSwap && x.plan === 'sub'); if (s.length > 1) { s[0].qty += s[1].qty; cart.splice(cart.indexOf(s[1]), 1); } }
    else return;
    save(); render();
  });
  $$('[data-add-main]').forEach(b => b.addEventListener('click', () => add('activate', plan, qty)));
  $('[data-add-sub]').addEventListener('click', () => add('activate', 'sub'));
  $('[data-add-restore]').addEventListener('click', () => add('restore', 'sub'));
  $$('[data-cart-open]').forEach(b => b.addEventListener('click', openCart));
  $$('[data-cart-close]').forEach(b => b.addEventListener('click', closeCart));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
  let tt; const toast = m => { const t = $('[data-toast]'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 3200); };
  $('[data-checkout]').addEventListener('click', () => toast('Concept preview: this opens Shopify checkout in the live build.'));
  $('[data-express]').addEventListener('click', () => toast('Concept preview: Shop Pay express checkout opens here.'));
  render();

  /* sticky bar: show when main button is off screen */
  const stick = $('[data-stick]'), mainBtn = $('.buyrow [data-add-main]');
  new IntersectionObserver(([e]) => { const on = !e.isIntersecting && e.boundingClientRect.top < 0; stick.classList.toggle('is-on', on); stick.setAttribute('aria-hidden', String(!on)); }).observe(mainBtn);
  upd();

  if (reduced || !G) { $$('[data-step]').forEach(s => s.classList.add('is-on')); return; }
  gsap.registerPlugin(ScrollTrigger);

  // intro
  gsap.from('.panel > *', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .05, delay: .1 });
  gsap.from('.gallery__main img', { y: 60, rotate: -6, scale: .9, opacity: 0, duration: 1.6, ease: 'expo.out' });

  // headings
  $$('[data-lines]').forEach(el => {
    const walk = (node, em) => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return; if (/^\s+$/.test(w)) return f.appendChild(document.createTextNode(' '));
          const o = document.createElement('span'); o.className = 'ln'; const i = document.createElement('span');
          if (em) { const x = document.createElement('em'); x.textContent = w; i.appendChild(x); } else i.textContent = w;
          o.appendChild(i); f.appendChild(o);
        });
        n.replaceWith(f);
      } else if (n.tagName === 'EM') { walk(n, true); n.replaceWith(...n.childNodes); }
    });
    walk(el, false);
    const ws = $$('.ln>span', el); gsap.set(ws, { yPercent: 115 });
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(ws, { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: .04 }) });
  });
  ScrollTrigger.batch('[data-rise]', { start: 'top 90%', onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: .1 }) });

  // ticker
  const tr = $('[data-ticker]'); let x = 0, boost = 0;
  gsap.ticker.add((t, dt) => { x -= (.05 + boost) * dt; const h = tr.scrollWidth / 2; if (x <= -h) x += h; tr.style.transform = `translate3d(${x}px,0,0)`; boost *= .93; });
  ScrollTrigger.create({ trigger: tr, start: 'top bottom', end: 'bottom top', onUpdate: s => { boost = Math.min(Math.abs(s.getVelocity()) / 3000, 1.2); } });

  // ritual: break → place → melt
  const steps = $$('[data-step]'), timer = $('[data-timer]'), ring = $('[data-ring]');
  steps[0].classList.add('is-on');
  gsap.timeline({ scrollTrigger: { trigger: '.ritual', start: 'top 65%', end: 'bottom 60%', scrub: 1,
    onUpdate: s => {
      steps.forEach((st, i) => st.classList.toggle('is-on', s.progress >= i * .33 || i === 0));
      const melt = Math.max(0, (s.progress - .66) / .34);
      const sec = Math.round(240 * (1 - melt)); timer.textContent = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
      ring.style.strokeDashoffset = 339.3 * melt;
    } } })
    .to('[data-piece]', { x: 40, y: -40, rotate: 12, duration: 1 })
    .to('[data-piece]', { x: 70, y: -110, rotate: 24, scale: .85, duration: 1 })
    .to('[data-piece]', { opacity: 0, scale: .4, filter: 'blur(8px)', duration: 1 });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
