(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const D = window.DISC;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const isMobile = () => innerWidth <= 1080;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  if (reduced || !hasGsap) root.classList.add('reduced');
  function fmt(n) { return '$' + (Number.isInteger(n) ? n : n.toFixed(2)); }

  /* ================= DATA ================= */
  const F = [
    { short: 'Focus', pre: 'Velvet Chai', tag: 'Think sharper.', time: '07:30', mode: 'Activate · morning', box: 'activate', c: '#906c42', sky: '#5a3d1e', img: '../assets/focus.webp', when: 'Before work, before a meeting. Best 15–20 minutes before you begin.', bot: 'Brahmi · Cinnamon · Cardamom · Ginger' },
    { short: 'Drive', pre: 'Shilajit', tag: 'Push further.', time: '09:00', mode: 'Activate · pre-activity', box: 'activate', c: '#2f4850', sky: '#24414a', img: '../assets/drive.webp', when: '20–30 minutes before training, a long drive or a high-output work block.', bot: 'Shilajit · Tribulus · Ashwagandha' },
    { short: 'Glow', pre: 'Saffron', tag: 'Radiance from within.', time: '10:30', mode: 'Activate · morning', box: 'activate', c: '#925d24', sky: '#6a3c12', img: '../assets/glow.webp', when: 'With or just after breakfast. Daily use builds the effect.', bot: 'Seabuckthorn · Shatavari · Amla' },
    { short: 'Genius', pre: 'Little', tag: 'Brilliant by nature.', time: '15:30', mode: 'Activate · any time', box: 'activate', c: '#2e6878', sky: '#1f4f5c', img: '../assets/genius.webp', when: 'After school or before study. ⅓ disc a day for children 4+.', bot: 'Brahmi · Amla · Tulsi · Cinnamon' },
    { short: 'Reset', pre: 'Warm Wood', tag: 'Close the day.', time: '18:30', mode: 'Restore · end of day', box: 'restore', c: '#7a4f32', sky: '#4d2c18', img: null, when: 'The bridge from doing to resting.', bot: 'Botanicals to be supplied' },
    { short: 'Balance', pre: 'Moon', tag: 'Find your centre.', time: '19:30', mode: 'Restore · daily', box: 'restore', c: '#6f7958', sky: '#3c4430', img: '../assets/balance.webp', when: 'A steady daily ritual.', bot: 'Botanicals to be supplied' },
    { short: 'Paan', pre: 'Digestive', tag: 'The ritual after the meal.', time: '20:30', mode: 'Restore · post-dinner', box: 'restore', c: '#4b663e', sky: '#28391f', img: '../assets/paan.webp', when: 'After dinner — India\'s after-meal ritual, in a disc.', bot: 'Botanicals to be supplied' },
    { short: 'Calm', pre: 'Ashwagandha', tag: 'Breathe, then begin.', time: '22:00', mode: 'Restore · evening', box: 'restore', c: '#916a60', sky: '#3b2420', img: '../assets/calm.webp', when: 'In the evening, as the day lets go.', bot: 'Ashwagandha · more to be supplied' },
  ];
  const PRODUCTS = {
    activate: { name: 'Activate', img: '../assets/focus.webp', sub: 49.5, once: 55, mode: '☀ The morning mode', desc: 'Four discs for the way you move: Focus, Drive, Glow and Genius. 80g per disc, one for each moment of your morning.', items: [['Focus', 'before work'], ['Drive', 'pre-activity'], ['Glow', 'with breakfast'], ['Genius', 'any time']], gallery: ['focus', 'drive', 'glow', 'genius'] },
    restore: { name: 'Restore', img: '../assets/calm.webp', sub: 49.5, once: 55, mode: '☾ The evening mode', desc: 'Four discs for the way you recover: Reset, Balance, Calm and Paan. 80g per disc, one for each moment of your evening.', items: [['Reset', 'end of day'], ['Balance', 'daily'], ['Calm', 'evening'], ['Paan', 'after dinner']], gallery: ['balance', 'calm', 'paan'] },
    pair: { name: 'The pair', img: '../assets/disc.webp', cut: true, once: 110, onceOnly: true },
  };

  /* ================= LOADER ================= */
  const loader = $('[data-loader]');
  let pageReady = false;
  window.addEventListener('load', () => { pageReady = true; });
  setTimeout(() => { pageReady = true; }, 3500);
  function runLoader(done) {
    if (reduced || !hasGsap) { loader.remove(); D.opacity = 1; root.classList.add('is-loaded'); return done(); }
    const o = { v: 0 };
    const count = $('[data-loader-count]'), prog = $('[data-loader-prog]');
    gsap.from('.loader__word', { yPercent: 60, opacity: 0, duration: 1.2, ease: 'expo.out' });
    const tick = () => {
      const target = pageReady ? 100 : 86;
      o.v += (target - o.v) * 0.06 + 0.25;
      if (o.v > 99.5 && pageReady) o.v = 100;
      count.textContent = String(Math.floor(o.v)).padStart(2, '0');
      prog.style.strokeDashoffset = 578 * (1 - o.v / 100);
      if (o.v >= 100) return finish();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    function finish() {
      const tl = gsap.timeline({ onComplete: () => { loader.remove(); } });
      tl.to(['.loader__word', '.loader__count', '.loader__sub', '.loader__ring', '.loader__ripples'], { opacity: 0, duration: .5, ease: 'power2.in' })
        .to('.loader__curtain--t', { yPercent: -100, duration: 1.2, ease: 'expo.inOut' }, .3)
        .to('.loader__curtain--b', { yPercent: 100, duration: 1.2, ease: 'expo.inOut' }, .3)
        .add(() => { root.classList.add('is-loaded'); done(); }, .7);
    }
  }

  /* ================= SMOOTH SCROLL ================= */
  let lenis = null;
  if (!reduced && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.2, smoothWheel: true, wheelMultiplier: .9 });
    if (hasGsap) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
    lenis.stop();
  }
  const scrollToY = y => lenis ? lenis.scrollTo(y, { duration: 1.6 }) : scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
  const scrollToEl = el => lenis ? lenis.scrollTo(el, { offset: -64, duration: 1.6 }) : el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    closeMenu(); closeCart(); closeQV();
    scrollToEl(el);
  });

  /* ================= HEADER / MENU ================= */
  const header = $('.header');
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    header.classList.toggle('is-hidden', y > lastY && y > 600 && !root.classList.contains('menu-open'));
    lastY = y;
  }, { passive: true });
  const burger = $('[data-menu-toggle]');
  function closeMenu() { root.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); if (!root.classList.contains('cart-open')) lenis && lenis.start(); }
  burger.addEventListener('click', () => {
    const open = !root.classList.contains('menu-open');
    root.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    open ? lenis && lenis.stop() : lenis && lenis.start();
  });

  /* ================= CURSOR + MAGNETIC ================= */
  const fine = matchMedia('(pointer:fine)').matches && !reduced && hasGsap;
  if (fine) {
    root.classList.add('has-cursor');
    const cur = $('.cursor'), label = $('[data-cursor-label]');
    const dx = gsap.quickTo('.cursor__dot', 'x', { duration: .08 }), dy = gsap.quickTo('.cursor__dot', 'y', { duration: .08 });
    const rx = gsap.quickTo('.cursor__ring', 'x', { duration: .45, ease: 'power3' }), ry = gsap.quickTo('.cursor__ring', 'y', { duration: .45, ease: 'power3' });
    window.addEventListener('pointermove', e => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); }, { passive: true });
    document.addEventListener('pointerover', e => {
      const l = e.target.closest('[data-cursor]');
      const h = e.target.closest('a,button,label,[data-hover],summary');
      cur.classList.toggle('is-label', !!l);
      cur.classList.toggle('is-hover', !l && !!h);
      if (l) label.textContent = l.dataset.cursor;
    });
    $$('[data-magnetic]').forEach(el => {
      const mx = gsap.quickTo(el, 'x', { duration: .6, ease: 'elastic.out(1,.4)' }), my = gsap.quickTo(el, 'y', { duration: .6, ease: 'elastic.out(1,.4)' });
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .25); my((e.clientY - r.top - r.height / 2) * .35); });
      el.addEventListener('pointerleave', () => { mx(0); my(0); });
    });
  }

  /* ================= SPLITTING ================= */
  function splitChars(el) {
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(word => {
            if (!word) return;
            if (/^\s+$/.test(word)) { frag.appendChild(document.createTextNode(' ')); return; }
            const wd = document.createElement('span'); wd.className = 'wd';
            [...word].forEach(ch => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; wd.appendChild(s); });
            frag.appendChild(wd);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
    return $$('.ch', el);
  }
  function splitWords(el, cls) {
    const out = [];
    const walk = (node, wrapTag) => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(w => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(' ')); return; }
            let inner = document.createTextNode(w);
            if (wrapTag) { const em = document.createElement(wrapTag); em.appendChild(inner); inner = em; }
            if (cls === 'ln') {
              const o = document.createElement('span'); o.className = 'ln'; o.style.display = 'inline-block';
              const i = document.createElement('span'); i.appendChild(inner); o.appendChild(i); frag.appendChild(o); out.push(i);
            } else {
              const s = document.createElement('span'); s.className = cls; s.appendChild(inner); frag.appendChild(s); out.push(s);
            }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) {
          if (n.tagName === 'EM') { const t = n.tagName.toLowerCase(); walk(n, t); n.replaceWith(...n.childNodes); }
          else walk(n, wrapTag);
        }
      });
    };
    walk(el);
    return out;
  }

  /* ================= BOX PLANS + QUICK VIEW ================= */
  $$('.box').forEach(box => {
    const opts = $$('.plan__opt', box);
    opts.forEach(o => o.querySelector('input').addEventListener('change', () => {
      opts.forEach(x => x.classList.toggle('is-on', x.querySelector('input').checked));
      const plan = o.querySelector('input').value;
      $('[data-price]', box).textContent = fmt(PRODUCTS[box.dataset.box][plan]);
      $('[data-compare]', box).style.visibility = plan === 'sub' ? 'visible' : 'hidden';
    }));
    box.addEventListener('touchstart', () => { $$('.box').forEach(b => b.classList.remove('is-active')); box.classList.add('is-active'); }, { passive: true });
    if (fine) {
      const rxq = gsap.quickTo(box, 'rotationY', { duration: .8, ease: 'power3' }), ryq = gsap.quickTo(box, 'rotationX', { duration: .8, ease: 'power3' });
      box.addEventListener('pointermove', e => { const r = box.getBoundingClientRect(); rxq(((e.clientX - r.left) / r.width - .5) * 6); ryq(-((e.clientY - r.top) / r.height - .5) * 6); });
      box.addEventListener('pointerleave', () => { rxq(0); ryq(0); });
    }
  });

  const qv = $('[data-qv]');
  let qvId = 'activate', qvPlan = 'sub';
  function openQV(id) {
    qvId = id; const p = PRODUCTS[id];
    $('[data-qv-title]').textContent = p.name;
    $('[data-qv-mode]').textContent = p.mode;
    $('[data-qv-desc]').textContent = p.desc;
    $('[data-qv-list]').innerHTML = p.items.map(i => `<li>${i[0]}<span>${i[1]}</span></li>`).join('');
    $('[data-qv-main]').src = `../assets/${p.gallery[0]}.webp`;
    $('[data-qv-thumbs]').innerHTML = p.gallery.map((g, i) => `<button class="${i ? '' : 'is-on'}" data-g="${g}" aria-label="Show ${g}"><img src="../assets/${g}.webp" alt=""></button>`).join('');
    qvPlan = document.querySelector(`input[name="plan-${id}"]:checked`)?.value || 'sub';
    $$('[data-qv-plan]').forEach(b => b.classList.toggle('is-on', b.dataset.qvPlan === qvPlan));
    qv.classList.add('is-open'); qv.setAttribute('aria-hidden', 'false'); lenis && lenis.stop();
    setTimeout(() => $('.qv__x').focus(), 60);
  }
  function closeQV() { if (!qv.classList.contains('is-open')) return; qv.classList.remove('is-open'); qv.setAttribute('aria-hidden', 'true'); if (!root.classList.contains('cart-open')) lenis && lenis.start(); }
  $$('[data-quick]').forEach(m => {
    m.addEventListener('click', () => openQV(m.dataset.quick));
    m.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openQV(m.dataset.quick); } });
  });
  qv.addEventListener('click', e => {
    if (e.target.closest('[data-qv-close]')) return closeQV();
    const t = e.target.closest('[data-g]');
    if (t) { $('[data-qv-main]').src = `../assets/${t.dataset.g}.webp`; $$('[data-g]').forEach(b => b.classList.toggle('is-on', b === t)); }
    const pl = e.target.closest('[data-qv-plan]');
    if (pl) { qvPlan = pl.dataset.qvPlan; $$('[data-qv-plan]').forEach(b => b.classList.toggle('is-on', b === pl)); }
    if (e.target.closest('[data-qv-add]')) { closeQV(); addToCart(qvId, qvPlan); }
  });

  /* ================= FINDER ================= */
  const finder = $('[data-finder]');
  (() => {
    const steps = $$('[data-step]', finder), bar = $('[data-finder-bar]', finder), lab = $('[data-finder-step]', finder);
    let i = 0, ans = [], key = 'activate';
    const show = n => { i = n; steps.forEach(s => s.classList.toggle('is-on', +s.dataset.step === n)); bar.style.width = (n / 3 * 100) + '%'; lab.textContent = n < 3 ? `Question ${n + 1} of 3` : 'Your match'; };
    const R = {
      activate: ['Activate', 'Your mornings carry the most weight. Focus before work, Drive before training, Glow with breakfast, Genius any time.', '../assets/focus.webp'],
      restore: ['Restore', 'Your evenings need the care. Reset after work, Balance daily, Paan after dinner, Calm before bed.', '../assets/calm.webp'],
      pair: ['The pair', 'You want the whole day covered: Activate for the morning, Restore for the evening. All eight formulas.', '../assets/glow.webp'],
    };
    finder.addEventListener('click', e => {
      const b = e.target.closest('.finder__opts button');
      if (b) {
        ans[i] = b.dataset.v;
        if (i < 2) return show(i + 1);
        const a = ans.slice(0, 2).filter(v => v === 'a').length, r = ans.slice(0, 2).filter(v => v === 'r').length;
        key = ans[0] === 'b' || ans[2] === 'gift' || a === r ? 'pair' : a > r ? 'activate' : 'restore';
        let txt = R[key][1];
        if (ans[2] === 'family') txt += ' Little Genius (in Activate) is made for children aged 4 and up.';
        if (ans[2] === 'gift') txt += ' Add a personal film to the delivery.';
        $('[data-result-title]', finder).textContent = R[key][0];
        $('[data-result-text]', finder).textContent = txt;
        $('[data-result-img]', finder).src = R[key][2];
        $('[data-result-add] span', finder).textContent = key === 'pair' ? 'Add the pair · $110' : `Add ${R[key][0]} · $49.50`;
        return show(3);
      }
      if (e.target.closest('[data-result-add]')) addToCart(key);
      if (e.target.closest('[data-finder-restart]')) { ans = []; show(0); }
    });
  })();

  /* ================= NEWSLETTER / TOAST ================= */
  const news = $('[data-news]');
  news.addEventListener('submit', e => { e.preventDefault(); $('[data-news-ok]').hidden = false; news.querySelector('input').value = ''; });
  let toastT;
  function toast(msg) { const t = $('[data-toast]'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 3400); }
  $('.gift__play').addEventListener('click', e => { e.stopPropagation(); toast('Concept preview: a sample gift film plays here.'); });
  $('.gift__film').addEventListener('click', () => toast('Concept preview: a sample gift film plays here.'));

  /* ================= CART ================= */
  const cartEl = $('[data-cart]');
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('adva2-cart') || '[]').filter(l => PRODUCTS[l.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('adva2-cart', JSON.stringify(cart)); } catch (e) {} };
  const linePrice = l => (PRODUCTS[l.id].onceOnly ? PRODUCTS[l.id].once : PRODUCTS[l.id][l.plan]) * l.qty;
  function addToCart(id, planOverride) {
    let plan = planOverride || document.querySelector(`input[name="plan-${id}"]:checked`)?.value || 'sub';
    if (PRODUCTS[id].onceOnly) plan = 'once';
    const f = cart.find(l => l.id === id && l.plan === plan);
    f ? f.qty++ : cart.push({ id, plan, qty: 1 });
    save(); render(); openCart();
    $$('.header__count').forEach(c => { c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 450); });
  }
  function openCart() { closeQV(); root.classList.add('cart-open'); cartEl.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); setTimeout(() => $('.cart__x').focus(), 60); }
  function closeCart() { if (!root.classList.contains('cart-open')) return; root.classList.remove('cart-open'); cartEl.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); }
  function upsells() {
    if (!cart.length) return [];
    const ids = cart.map(l => l.id);
    const A = ids.includes('activate') || ids.includes('pair'), R = ids.includes('restore') || ids.includes('pair');
    const out = [];
    if (A && !R) out.push({ id: 'restore', tag: 'Complete your day', title: 'Add Restore', text: 'The evening half: Reset, Balance, Calm, Paan.' });
    if (R && !A) out.push({ id: 'activate', tag: 'Complete your day', title: 'Add Activate', text: 'The morning half: Focus, Drive, Glow, Genius.' });
    const once = cart.find(l => l.plan === 'once' && !PRODUCTS[l.id].onceOnly);
    if (once) out.push({ swap: once.id, tag: 'Save 10%', title: `Subscribe to ${PRODUCTS[once.id].name}`, text: 'Save $5.50 every month. Cancel anytime.' });
    if (!ids.includes('pair')) out.push({ id: 'pair', tag: 'Gift', title: 'Gift the pair', text: 'All eight formulas, with a personal film.' });
    return out.slice(0, 3);
  }
  function render() {
    const count = cart.reduce((s, l) => s + l.qty, 0);
    $$('[data-cart-count]').forEach(c => c.textContent = count);
    cartEl.classList.toggle('is-empty', !cart.length);
    $('[data-cart-items]').innerHTML = cart.map((l, i) => {
      const p = PRODUCTS[l.id];
      const planTxt = p.onceOnly ? 'One-time · both boxes' : l.plan === 'sub' ? 'Monthly · save 10%' : 'One-time purchase';
      const sw = p.onceOnly ? '' : `<button data-swap="${i}">${l.plan === 'sub' ? 'Buy once' : 'Subscribe'}</button>`;
      return `<li class="citem"><img class="citem__img${p.cut ? ' is-cut' : ''}" src="${p.img}" alt="">
        <div><h3>${p.name}</h3><p class="citem__plan">${planTxt}${sw}</p>
        <div class="qty"><button data-dec="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-inc="${i}" aria-label="Increase">+</button></div></div>
        <div class="citem__right"><span class="citem__price">${fmt(linePrice(l))}</span><button class="citem__rm" data-rm="${i}">Remove</button></div></li>`;
    }).join('');
    const ups = upsells();
    $('[data-upsell]').style.display = ups.length ? '' : 'none';
    $('[data-upsell-list]').innerHTML = ups.map(u => { const p = PRODUCTS[u.id || u.swap]; return `<div class="up"><img src="${p.img}" alt=""${p.cut ? ' class="is-cut"' : ''}>
      <div><span class="up__tag">${u.tag}</span><b>${u.title}</b><small>${u.text}</small></div>
      <button class="up__add" ${u.id ? `data-up-add="${u.id}"` : `data-up-swap="${u.swap}"`} aria-label="${u.title}">${u.swap ? '↻' : '+'}</button></div>`; }).join('');
    $('[data-subtotal]').textContent = '$' + cart.reduce((s, l) => s + linePrice(l), 0).toFixed(2);
    const saved = cart.filter(l => l.plan === 'sub' && !PRODUCTS[l.id].onceOnly).reduce((s, l) => s + 5.5 * l.qty, 0);
    const sv = $('[data-savings]'); sv.hidden = !saved; sv.textContent = `You're saving $${saved.toFixed(2)} a month with subscription.`;
    const ids = cart.map(l => l.id);
    const m = ids.includes('activate') || ids.includes('pair'), e = ids.includes('restore') || ids.includes('pair');
    $('.cart__sun').classList.toggle('is-on', m); $('.cart__moon').classList.toggle('is-on', e);
    $('[data-goal-bar]').style.width = (m && e ? 100 : m || e ? 50 : 0) + '%';
    $('[data-goal-text]').innerHTML = m && e ? '<b>Your whole day is covered.</b>' : m ? 'Mornings sorted. <b>Add Restore</b> for evenings.' : e ? 'Evenings sorted. <b>Add Activate</b> for mornings.' : 'Add a box to start your day.';
  }
  cartEl.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    const d = t.dataset;
    if (d.inc) cart[d.inc].qty++;
    else if (d.dec) { cart[d.dec].qty--; if (cart[d.dec].qty < 1) cart.splice(d.dec, 1); }
    else if (d.rm) cart.splice(d.rm, 1);
    else if (d.swap) { const l = cart[d.swap]; l.plan = l.plan === 'sub' ? 'once' : 'sub'; const k = cart.findIndex((x, i) => i !== +d.swap && x.id === l.id && x.plan === l.plan); if (k > -1) { cart[k].qty += l.qty; cart.splice(d.swap, 1); } }
    else if (d.upAdd) return addToCart(d.upAdd, d.upAdd === 'pair' ? 'once' : 'sub');
    else if (d.upSwap) { const l = cart.find(x => x.id === d.upSwap && x.plan === 'once'); if (l) l.plan = 'sub'; const s = cart.filter(x => x.id === d.upSwap && x.plan === 'sub'); if (s.length > 1) { s[0].qty += s[1].qty; cart.splice(cart.indexOf(s[1]), 1); } }
    else return;
    save(); render();
  });
  $$('[data-cart-open]').forEach(b => b.addEventListener('click', openCart));
  $$('[data-cart-close]').forEach(b => b.addEventListener('click', closeCart));
  $$('[data-add]').forEach(b => b.addEventListener('click', () => addToCart(b.dataset.add)));
  $('[data-checkout]').addEventListener('click', () => toast('Concept preview: this opens Shopify checkout in the live build.'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeMenu(); closeQV(); root.classList.remove('notes-on'); } });
  render();

  /* ================= BUY BAR ================= */
  const buybar = $('[data-buybar]'), boxesSec = $('#boxes');
  window.addEventListener('scroll', () => {
    const r = boxesSec.getBoundingClientRect();
    buybar.classList.toggle('is-on', scrollY > innerHeight * .9 && !(r.top < innerHeight * .6 && r.bottom > innerHeight * .3));
  }, { passive: true });

  /* ================= SCIENCE PREVIEW ================= */
  const prev = $('[data-index-preview]');
  if (fine) {
    const px = gsap.quickTo(prev, 'left', { duration: .6, ease: 'power3' }), py = gsap.quickTo(prev, 'top', { duration: .6, ease: 'power3' });
    $$('.index__row').forEach(r => {
      r.addEventListener('pointerenter', () => { prev.querySelector('img').src = r.dataset.preview; prev.classList.add('is-on'); });
      r.addEventListener('pointerleave', () => prev.classList.remove('is-on'));
      r.addEventListener('pointermove', e => { px(e.clientX + 140); py(e.clientY); });
    });
  }

  /* ================= ORIGIN CONTOURS ================= */
  (() => {
    const g = $('[data-contours]'); if (!g) return;
    const cx = 380, cy = 430; let html = '';
    for (let k = 0; k < 11; k++) {
      const base = 26 + k * 24, ph = k * 1.7; let d = '';
      for (let i = 0; i <= 72; i++) {
        const a = i / 72 * Math.PI * 2;
        const r = base * (1 + .12 * Math.sin(a * 3 + ph) + .07 * Math.sin(a * 5 - ph * .6) + .05 * Math.cos(a * 2 + k));
        d += (i ? 'L' : 'M') + (cx + Math.cos(a) * r * 1.1).toFixed(1) + ' ' + (cy + Math.sin(a) * r * .8).toFixed(1);
      }
      html += `<path d="${d}Z" style="opacity:${(1 - k / 12).toFixed(2)}"/>`;
    }
    g.innerHTML = html;
  })();

  /* ================= DESIGN NOTES ================= */
  const NOTES = [
    ['Hero — the product is the star', 'A real-time 3D model of the ADVÀ disc, built to its ripple shape and lit in gold, sits beside the brand line. The main button shows "from $49.50" so price is never a surprise; the second button catches visitors who aren\'t ready yet.'],
    ['Manifesto — why it\'s different', 'Their own line "chocolate, not medicine" lights up word by word as the disc grows behind it. It answers the first objection to functional food (taste) before we ask for the sale.'],
    ['Two boxes — second on the page', 'Only 2 launch products, so they come early. Subscribe is pre-selected with the saving shown (higher lifetime value). Hover fans the 4 packs; click opens a quick view, so nobody has to leave the page to see what\'s inside.'],
    ['The day — pinned scroll story', 'The 8 formulas become one day: a sun moves across the arc from 07:30 to 22:00, the light and the disc\'s rim colour change, and each step has its own "Add" button for the right box. Education and conversion in the same moment.'],
    ['3-tap formula finder', 'For undecided visitors, the biggest drop-off for a new brand. No email gate. It ends in one product and an add-to-bag button.'],
    ['Ritual — the 3D disc breaks', 'A disc is a new format, so we teach it. On scroll the 3D disc snaps a ⅓ piece (one serving, as printed on the pack), lifts it, then melts it as a 4-minute timer runs down.'],
    ['Science — editorial index', 'Light cream section to reset the eye. Each key botanical links to the research already cited on their site; hover previews the pack it\'s in.'],
    ['Origin — the spice route', 'Their strongest differentiator. Topographic lines (echoing the disc\'s ripples) and an animated route from the Cardamom Hills to the coast and on to Rome, straight from their copy.'],
    ['Gift — the box opens', 'The lid lifts on scroll to reveal the personal film. A second purchase path for launch season and Valentine\'s Day.'],
    ['FAQ + promises', 'Handles the last objections: serving size, children, subscription, shipping. No reviews invented; a reviews block slots in after launch.'],
    ['Closer + newsletter', 'One clear final call to action, then email capture in their own "never a sale" voice.'],
  ];
  $('[data-notes-list]').innerHTML = NOTES.map(n => `<li><b>${n[0]}</b>${n[1]}</li>`).join('') +
    '<li><b>Side cart with upsells</b>A sun → moon "complete your day" bar and one-tap upsells (the other box, switch to subscribe, gift the pair). Every upsell is a real ADVÀ product.</li>' +
    '<li><b>Mobile</b>Sticky "Shop" bar appears after the hero and hides over the boxes. All pinned scenes re-lay out for portrait.</li>' +
    '<li><b>Motion</b>Lenis smooth scroll, GSAP scroll reveals, velocity ticker bands, magnetic buttons and a custom cursor — the motion from the reference sites, in a dark luxury tone.</li>';
  $$('[data-note]').forEach(s => { const p = document.createElement('span'); p.className = 'note-pin'; p.textContent = s.dataset.note; s.appendChild(p); });
  $$('[data-notes-toggle]').forEach(b => b.addEventListener('click', () => {
    const on = root.classList.toggle('notes-on');
    $('.notes-toggle').setAttribute('aria-pressed', String(on));
    $('[data-notes-panel]').setAttribute('aria-hidden', String(!on));
  }));
  if (/[?&]notes=1/.test(location.search)) root.classList.add('notes-on');

  /* ================= DAY RAIL + STATE (works without GSAP too) ================= */
  const rail = $('[data-day-rail]');
  rail.innerHTML = F.map((f, i) => `<li style="--c:${f.c}"><button data-i="${i}" data-n="${f.time}"><b>${f.short}</b>${f.time}</button></li>`).join('');
  let dayIdx = -1, dayST = null;
  const dayAdd = $('[data-day-add]');
  function setDay(i, instant) {
    if (i === dayIdx) return;
    const dir = i > dayIdx ? 1 : -1;
    dayIdx = i; const f = F[i];
    const name = $('[data-day-name]');
    const apply = () => {
      name.innerHTML = `<span>${f.pre}</span><em>${f.short}</em>`;
      $('[data-day-tag]').textContent = f.tag;
      $('[data-day-when]').textContent = f.when;
      $('[data-day-bot]').textContent = f.bot;
      $('[data-day-idx]').textContent = String(i + 1).padStart(2, '0');
      $('[data-day-mode]').textContent = f.mode;
      const pk = $('[data-day-pack]');
      if (f.img) { pk.src = f.img; pk.parentElement.style.display = ''; } else pk.parentElement.style.display = 'none';
      $('[data-day-add-txt]').textContent = `Add ${f.box === 'activate' ? 'Activate' : 'Restore'} · $49.50`;
    };
    $$('li', rail).forEach((li, k) => { li.classList.toggle('is-on', k === i); li.classList.toggle('is-past', k < i); });
    root.style.setProperty('--sky', f.sky);
    D.rim = f.c === '#2f4850' || f.c === '#2e6878' ? '#7fb4c4' : f.c === '#6f7958' || f.c === '#4b663e' ? '#b9c98f' : f.c === '#916a60' ? '#e0a99a' : '#e0b46c';
    if (instant || reduced || !hasGsap) return apply();
    gsap.timeline()
      .to([name, '[data-day-tag]'], { yPercent: -40 * dir, opacity: 0, duration: .3, ease: 'power2.in' })
      .to('.day__right', { opacity: 0, x: 20, duration: .3, ease: 'power2.in' }, 0)
      .add(apply)
      .fromTo([name, '[data-day-tag]'], { yPercent: 40 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .7, ease: 'expo.out', stagger: .05 })
      .to('.day__right', { opacity: 1, x: 0, duration: .7, ease: 'expo.out' }, '<');
    gsap.to(D, { turn: '+=' + (0.9 * dir), duration: 1.2, ease: 'expo.out' });
  }
  dayAdd.addEventListener('click', () => addToCart(F[Math.max(0, dayIdx)].box, 'sub'));
  rail.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const i = +b.dataset.i;
    if (dayST) scrollToY(dayST.start + (dayST.end - dayST.start) * ((i + .5) / F.length));
    else setDay(i);
  });
  setDay(0, true);

  /* ================= BAIL OUT FOR REDUCED / NO GSAP ================= */
  if (reduced || !hasGsap) {
    runLoader(() => {});
    $$('[data-reveal]').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
    $$('[data-ritual-step]').forEach(el => el.classList.add('is-on'));
    D.opacity = 0;
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // split now (before measuring)
  $$('[data-split]').forEach(el => splitChars(el));
  const lineWords = $$('[data-split-lines]').map(el => ({ el, words: splitWords(el, 'ln') }));
  const manifestoWords = splitWords($('[data-words]'), 'w');
  gsap.set('.hero__title .ch', { yPercent: 115 });
  gsap.set('[data-hero-in]', { opacity: 0, y: 30 });
  gsap.set('.hero__eyebrow', { opacity: 0 });

  /* ---------- intro ---------- */
  runLoader(() => {
    lenis && lenis.start();
    const tl = gsap.timeline();
    tl.to(D, { opacity: 1, duration: 1.6, ease: 'power2.out' }, 0)
      .fromTo(D, { scale: .35, turn: -2.6, tilt: 1.35 }, { scale: isMobile() ? .78 : 1.05, turn: 0, tilt: .95, duration: 2.2, ease: 'expo.out', immediateRender: false }, 0)
      .to('.hero__eyebrow', { opacity: 1, duration: .8 }, .2)
      .to('.hero__title .ch', { yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: .035 }, .15)
      .to('[data-hero-in]', { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: .1 }, .6);
  });

  gsap.to('.hero__inner', { yPercent: -18, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.ambient__glow', { opacity: .35, ease: 'none', scrollTrigger: { trigger: '.manifesto', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* ---------- manifesto ---------- */
  gsap.to(manifestoWords, { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: '.manifesto', start: 'top 70%', end: 'bottom 75%', scrub: true } });
  gsap.from('.manifesto__chips span', { y: 30, opacity: 0, stagger: .05, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.manifesto__chips', start: 'top 90%' } });

  /* ---------- generic reveals ---------- */
  lineWords.forEach(({ el, words }) => {
    gsap.set(words, { yPercent: 110 });
    gsap.to(words, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: .04, scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  $$('[data-reveal]').forEach(el => gsap.to(el, { opacity: 1, y: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));

  /* ---------- tickers ---------- */
  $$('[data-ticker]').forEach(track => {
    const dir = track.classList.contains('ticker__track--rev') ? 1 : -1;
    let x = 0, boost = 0;
    gsap.ticker.add((t, dt) => {
      x += dir * (0.05 + boost) * dt;
      const h = track.scrollWidth / 2;
      if (x <= -h) x += h; if (x > 0) x -= h;
      track.style.transform = `translate3d(${x}px,0,0)`;
      boost *= .93;
    });
    ScrollTrigger.create({ trigger: track, start: 'top bottom', end: 'bottom top', onUpdate: s => { boost = Math.min(Math.abs(s.getVelocity()) / 3000, 1.4); } });
  });

  /* ---------- the day ---------- */
  const arc = $('[data-arc]'), orb = $('[data-orb]'), arcSvg = $('.day__arc');
  const arcLen = arc.getTotalLength();
  arc.style.strokeDasharray = arcLen; arc.style.strokeDashoffset = arcLen;
  const timeEl = $('[data-day-time]');
  const toMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const placeOrb = p => {
    arc.style.strokeDashoffset = arcLen * (1 - p);
    const pt = arc.getPointAtLength(arcLen * p);
    const r = arcSvg.getBoundingClientRect(), host = $('.day__pin').getBoundingClientRect();
    orb.style.transform = `translate(${r.left - host.left + pt.x / 1000 * r.width}px, ${r.top - host.top + pt.y / 300 * r.height}px)`;
    const mins = toMin('06:30') + (toMin('22:30') - toMin('06:30')) * p;
    timeEl.textContent = String(Math.floor(mins / 60)).padStart(2, '0') + ':' + String(Math.floor(mins % 60 / 15) * 15).padStart(2, '0');
    orb.style.background = p > .55 ? 'radial-gradient(circle,#ffffff,#e9e2d6 45%,rgba(240,231,216,0) 72%)' : '';
  };
  dayST = ScrollTrigger.create({
    trigger: '.day', start: 'top top', end: () => '+=' + innerHeight * 5.5, pin: true, scrub: true, anticipatePin: 1,
    onUpdate: s => { placeOrb(s.progress); setDay(Math.min(F.length - 1, Math.floor(s.progress * F.length))); },
    onToggle: s => { root.classList.toggle('in-day', s.isActive); },
    onRefresh: s => placeOrb(s.progress),
  });
  placeOrb(0);

  /* ---------- ritual ---------- */
  const steps = $$('[data-ritual-step]'), timer = $('[data-ritual-timer]'), ring = $('[data-ritual-ring]');
  steps[0].classList.add('is-on');
  ScrollTrigger.create({
    trigger: '.ritual', start: 'top top', end: () => '+=' + innerHeight * 2.6, pin: true, scrub: true,
    onUpdate: s => {
      const p = s.progress;
      D.breakT = clamp(p / .3); D.liftT = clamp((p - .33) / .3); D.meltT = clamp((p - .66) / .3);
      steps.forEach((st, i) => st.classList.toggle('is-on', p >= i * .33 - .001 || i === 0));
      const sec = Math.round(240 * (1 - D.meltT));
      timer.textContent = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
      ring.style.strokeDashoffset = 351.9 * D.meltT;
    },
    onToggle: s => { root.classList.toggle('in-pin', s.isActive); },
    onLeave: () => { gsap.to(D, { breakT: 0, liftT: 0, meltT: 0, duration: 1.2, delay: .2, ease: 'expo.out' }); },
  });

  /* ---------- disc choreography ---------- */
  const mm = gsap.matchMedia();
  mm.add({ desk: '(min-width: 1081px)', mob: '(max-width: 1080px)' }, ctx => {
    const desk = ctx.conditions.desk;
    D.x = desk ? .46 : 0; D.y = desk ? -.02 : .3; D.scale = desk ? 1.05 : .78;
    const P = {
      hero: { x: desk ? .46 : 0, y: desk ? -.02 : .3, scale: desk ? 1.05 : .78, tilt: .95 },
      mani: { x: 0, y: desk ? -.42 : -.3, scale: desk ? 1.5 : 1.2, tilt: .42 },
      day: { x: 0, y: desk ? .02 : .12, scale: desk ? .72 : .82, tilt: 1.02 },
      rit: { x: desk ? .46 : 0, y: desk ? -.05 : .2, scale: desk ? .85 : .72, tilt: .85 },
      close: { x: 0, y: desk ? .5 : .5, scale: desk ? .5 : .55, tilt: 1.05 },
    };
    const leg = (trigger, start, end, from, to, extra = {}) => gsap.fromTo(D, { ...from }, { ...to, ...extra, ease: 'none', immediateRender: false, scrollTrigger: { trigger, start, end, scrub: 1 } });
    leg('.hero', 'top top', 'bottom top', { ...P.hero, dust: 1, opacity: 1 }, { ...P.mani, dust: .55, opacity: .4 });
    leg('.manifesto', 'bottom bottom', 'bottom top', { roll: -.18 }, { roll: .1 });
    leg('.day', 'top bottom', 'top top', { ...P.mani, opacity: .4 }, { ...P.day, opacity: 1 });
    leg('.ritual', 'top bottom', 'top top', { ...P.day, breakT: 0, liftT: 0, meltT: 0 }, { ...P.rit, breakT: 0, liftT: 0, meltT: 0 });
    leg('.closer', 'top bottom', 'top top', { ...P.rit, breakT: 0, liftT: 0, meltT: 0 }, { ...P.close, breakT: 0, liftT: 0, meltT: 0 });
    // disc spin speeds up with scroll velocity
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => { D.spin = .18 + clamp(Math.abs(s.getVelocity()) / 2500, 0, 2.2); } });
    return () => {};
  });
  /* ---------- science index stagger ---------- */
  gsap.from('.index__row', { y: 40, opacity: 0, duration: 1.1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: '.index', start: 'top 85%' } });

  /* ---------- origin route ---------- */
  const route = $('[data-route]');
  const rl = route.getTotalLength();
  route.style.strokeDasharray = rl; route.style.strokeDashoffset = rl;
  gsap.to(route, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.origin__map', start: 'top 75%', end: 'bottom 55%', scrub: 1 } });
  gsap.from('.route__contours path', { scale: .6, opacity: 0, transformOrigin: '380px 430px', stagger: .06, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.origin__map', start: 'top 80%' } });
  gsap.to('[data-parallax]', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.origin', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* ---------- gift lid ---------- */
  gsap.fromTo('.gift__lid', { rotateX: 0, y: 0 }, { rotateX: -112, y: -30, ease: 'none', scrollTrigger: { trigger: '.gift__stage', start: 'top 75%', end: 'center 45%', scrub: 1 } });

  /* ---------- closer + footer ---------- */
  gsap.set('.closer__title .ch', { yPercent: 115 });
  ScrollTrigger.create({ trigger: '.closer__title', start: 'top 85%', once: true, onEnter: () => gsap.to('.closer__title .ch', { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: .025 }) });
  gsap.from('.footer__giant span', { yPercent: 70, opacity: 0, stagger: .08, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top 80%', end: 'bottom bottom', scrub: true } });

  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
