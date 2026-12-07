/* Alpha Xposed: homepage concept interactions */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);

  /* ---------- catalog (real products + prices from the live store) ---------- */
  const P = {
    'alpha-preworkout': { t: 'Alpha Lion Superhuman Pre', b: 'Alpha Lion', p: 42.99, img: 'p-alpha-preworkout.webp', fl: 4, sw: ['#f2b233', '#e94b55', '#5fbf4a', '#2f6fe0'], badge: 'Best seller' },
    'crucible': { t: 'Frontline Crucible Extreme Pre', b: 'Frontline Formulations', p: 54.99, img: 'p-frontline-formulations-crucible.webp', fl: 2, sw: ['#f6a623', '#e2453c'], badge: 'High stim' },
    'edge': { t: 'Edge of Insanity High Stim Pre', b: 'Psycho Pharma', p: 48.99, img: 'p-psycho-pharma-edge.webp', fl: 7, sw: ['#2fbf4a', '#e2453c', '#7b4ae2', '#f2b233'] },
    'pre-burn': { t: 'Alpha Lion Superhuman Burn', b: 'Alpha Lion', p: 52.99, img: 'p-pre-burn.webp', fl: 4, sw: ['#4caf50', '#e94b55', '#f2b233'], badge: '2-in-1' },
    'alpha-lion-protein': { t: 'Superhuman Whey Isolate Protein', b: 'Alpha Lion', p: 51.99, img: 'p-alpha-lion-protein.webp', fl: 7, sw: ['#f2c46b', '#8a5a3c', '#f4e3c4', '#e94b55'], badge: 'Best seller' },
    'isoject': { t: 'Evogen IsoJect Whey Isolate', b: 'Evogen', p: 64.95, img: 'p-evogen-isoject.webp', fl: 15, sw: ['#f4e3c4', '#8a5a3c', '#f2c46b', '#e94b55'] },
    'panda-fuel': { t: 'Panda Whey Premium Protein', b: 'Panda Supps', p: 60.95, img: 'p-panda-supplements-fuel.webp', fl: 6, sw: ['#f4e3c4', '#8a5a3c', '#f2c46b'] },
    'alpha-iso': { t: 'Alpha Supps ISO Protein 2 lb', b: 'Alpha Supps', p: 59.99, img: 'p-supps-protein-2lb.webp', fl: 6, sw: ['#f4e3c4', '#8a5a3c', '#e9a7c0'], badge: 'New' },
    'creatine-gummies': { t: 'Frontline Creatine Gummies', b: 'Frontline Formulations', p: 39.99, img: 'p-creatine-gummies.webp', fl: 3, sw: ['#3b8ff0', '#f59a52', '#e9454f'], badge: 'Best seller' },
    'evogen-creatine': { t: 'Evogen Creatine Monohydrate', b: 'Evogen', p: 28.99, img: 'p-evogen-creatine.webp', fl: 1, sw: ['#e6e6ee'] },
    'muscle-potion': { t: 'GEC Muscle Potion', b: 'GEC', p: 43.95, img: 'p-muscle-potion.webp', fl: 1, sw: ['#9fe3de'] },
    'glycerol': { t: 'Alpha Supps Glycerol Liquid', b: 'Alpha Supps', p: 34.99, img: 'p-alpha-supps-glycerol.webp', fl: 3, sw: ['#f59a52', '#2fbf8a', '#e9454f'], badge: 'Stim-free' },
    'cuts': { t: 'Alpha Supps Cuts Fat Burner', b: 'Alpha Supps', p: 54.99, img: 'p-alpha-supps-cuts.webp', fl: 3, sw: ['#5fbf4a', '#e94b55', '#f2b233'], badge: 'Best seller' },
    'shreddit': { t: 'Frontline Shreddit Capsules', b: 'Frontline Formulations', p: 32.99, img: 'p-frontline-formulations-shreddit.webp', fl: 1, sw: ['#e2453c'] },
    'burn-max': { t: 'Panda Supps Burn Max', b: 'Panda Supps', p: 58.99, img: 'p-panda-supplements-burn-max.webp', fl: 4, sw: ['#e94b55', '#f2b233', '#7b4ae2'] },
    'l-carnitine': { t: 'Alpha Supps L-Carnitine 3000', b: 'Alpha Supps', p: 34.99, img: 'p-alpha-supps-l-carnitine.webp', fl: 5, sw: ['#e94b55', '#3b8ff0', '#2fbf8a', '#f2b233'] },
    'alpha-lion-pump': { t: 'Alpha Lion Superhuman Pump', b: 'Alpha Lion', p: 48.99, img: 'flavor-pump-3.webp' },
    'amino-flood': { t: 'Frontline Amino Flood', b: 'Frontline Formulations', p: 39.99, img: 'p-frontline-formulations-amino-flood.webp' },
    'evogen-hydration': { t: 'Evogen Hydration', b: 'Evogen', p: 38.95, img: 'p-evogen-hydration.webp' },
    'glutamine': { t: 'Frontline Glutamine', b: 'Frontline Formulations', p: 22.99, img: 'p-frontline-glutamine.webp' },
    'shaker': { t: 'Psycho Pharma Shaker', b: 'Psycho Pharma', p: 11.99, img: 'p-shaker.webp' },
    'weight-loss-stack': { t: 'Frontline Weight Loss Stack', b: 'Stack', p: 120, img: 'p-weight-loss-stack.webp' },
    'hybrid-mass': { t: 'Hybrid Mass Bulking Stack', b: 'Stack', p: 99, img: 'p-hybrid-mass-bulking-stack.webp' },
    'student-stack': { t: 'Student Stack', b: 'Stack', p: 79.99, img: 'p-student-stack.webp' }
  };
  const TABS = {
    pre: ['alpha-preworkout', 'crucible', 'edge', 'pre-burn'],
    protein: ['alpha-lion-protein', 'isoject', 'panda-fuel', 'alpha-iso'],
    creatine: ['creatine-gummies', 'glycerol', 'evogen-creatine', 'muscle-potion'],
    burn: ['cuts', 'shreddit', 'burn-max', 'l-carnitine']
  };

  /* ---------- best sellers ---------- */
  const grid = $('#productGrid');
  function renderTab(key) {
    grid.innerHTML = TABS[key].map((id, i) => {
      const x = P[id];
      return `<article class="card" style="animation-delay:${i * 70}ms">
        <div class="card__media">
          ${x.badge ? `<span class="badge ${x.badge === 'Best seller' ? 'badge--lime' : ''}">${x.badge}</span>` : ''}
          <img src="images/${x.img}" alt="${x.t}" loading="lazy">
          <button class="card__quick" data-add="${id}"><svg><use href="#i-bag"/></svg>Quick add</button>
        </div>
        <div class="card__body">
          <span class="card__brand">${x.b}</span>
          <h3 class="card__title">${x.t}</h3>
          <div class="card__meta"><span class="swatches">${x.sw.map(c => `<i style="background:${c}"></i>`).join('')}</span>${x.fl} ${x.fl > 1 ? 'flavors' : 'option'}</div>
          <div class="card__foot"><span class="price">${money(x.p)}</span><button class="add-sm" data-add="${id}" aria-label="Add ${x.t} to cart"><svg><use href="#i-plus"/></svg></button></div>
        </div>
      </article>`;
    }).join('');
  }
  function setTab(key) {
    $$('[data-tab]').forEach(b => b.classList.toggle('is-on', b.dataset.tab === key));
    renderTab(key);
  }
  $$('[data-tab]').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));
  $$('[data-tab-jump]').forEach(a => a.addEventListener('click', () => setTab(a.dataset.tabJump)));
  setTab('pre');

  /* ---------- shop by flavor ---------- */
  const FLAV = {
    aminos: {
      note: 'Frontline Formulations Amino Flood · 30 servings · $39.99', id: 'amino-flood', price: 39.99, tag: 'Amino Flood',
      items: [
        ['Pina Colada', 'flavor-af-1.webp', 'linear-gradient(160deg,#F5C84B,#E0962A)'],
        ['Hawaiian Punch', 'flavor-af-2.webp', 'linear-gradient(160deg,#FF6B81,#D7264A)'],
        ['Peach Mango', 'flavor-af-3.webp', 'linear-gradient(160deg,#FFB347,#F0772B)'],
        ['Florida Sunshine', 'flavor-af-4.webp', 'linear-gradient(160deg,#FFA24A,#E85D1F)'],
        ['Blue Cherry Slushie', 'flavor-af-5.webp', 'linear-gradient(160deg,#4BA3FF,#2747C8)'],
        ['Cherry Limeade', 'flavor-af-6.webp', 'linear-gradient(160deg,#F2556A,#9E1B3A)']
      ]
    },
    pump: {
      note: 'Alpha Lion Superhuman Pump · stim-free · $48.99', id: 'alpha-lion-pump', price: 48.99, tag: 'Superhuman Pump',
      items: [
        ['Mango Veiniac', 'flavor-pump-0.webp', 'linear-gradient(160deg,#FFB347,#E0662A)'],
        ['Blue Steel', 'flavor-pump-1.webp', 'linear-gradient(160deg,#7C6CF2,#3A2DA8)'],
        ['Hulk Juice', 'flavor-pump-2.webp', 'linear-gradient(160deg,#8EE05A,#2E9E3A)'],
        ['Peach Pumps', 'flavor-pump-3.webp', 'linear-gradient(160deg,#FF9F7A,#E5574B)']
      ]
    }
  };
  function renderFlav(key) {
    const f = FLAV[key];
    $$('[data-flav]').forEach(b => b.classList.toggle('is-on', b.dataset.flav === key));
    $('#flavorNote').textContent = f.note;
    $('#flavorRail').innerHTML = f.items.map(([name, img, bg], i) => `
      <article class="flav" style="background:${bg};animation-delay:${i * 60}ms">
        <span class="flav__tag">${f.tag}</span>
        <div class="flav__img"><img src="images/${img}" alt="${f.tag} ${name}"></div>
        <h3>${name}</h3>
        <div class="flav__foot"><span class="price">${money(f.price)}</span><button class="flav__add" data-add="${f.id}" data-variant="${name}"><svg><use href="#i-plus"/></svg>Add</button></div>
      </article>`).join('');
    $('#flavorRail').scrollLeft = 0;
  }
  $$('[data-flav]').forEach(b => b.addEventListener('click', () => renderFlav(b.dataset.flav)));
  renderFlav('aminos');

  /* scroll arrows */
  $$('[data-scroll]').forEach(b => b.addEventListener('click', () => {
    const el = document.getElementById(b.dataset.scroll);
    el.scrollBy({ left: +b.dataset.dir * el.clientWidth * 0.8, behavior: 'smooth' });
  }));

  /* glycerol flavor pick */
  $$('.flav-pick button').forEach(b => b.addEventListener('click', () => {
    $$('.flav-pick button').forEach(x => x.classList.toggle('is-on', x === b));
    $('.feature [data-add]').dataset.variant = b.textContent;
  }));

  /* ---------- hero slider ---------- */
  const slides = $$('.slide'), dots = $$('.hdot');
  let cur = 0, timer;
  const DUR = 6500;
  function go(i) {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('is-on', k === cur));
    dots.forEach((d, k) => {
      d.classList.remove('is-on');
      if (k === cur) { void d.offsetWidth; d.classList.add('is-on'); }
    });
    clearTimeout(timer);
    timer = setTimeout(() => go(cur + 1), DUR);
  }
  dots.forEach(d => d.addEventListener('click', () => go(+d.dataset.go)));
  document.documentElement.style.setProperty('--dur', DUR + 'ms');
  go(0);

  /* announcement rotation */
  const msgs = $$('.announce__msgs p');
  let ai = 0;
  const ann = d => { msgs[ai].classList.remove('is-on'); ai = (ai + d + msgs.length) % msgs.length; msgs[ai].classList.add('is-on'); };
  $$('[data-ann]').forEach(b => b.addEventListener('click', () => ann(+b.dataset.ann)));
  setInterval(() => ann(1), 4500);

  /* ---------- drawers ---------- */
  const overlay = $('#overlay'), cartEl = $('#cart'), mnav = $('#mnav');
  const open = el => { el.classList.add('is-on'); el.setAttribute('aria-hidden', 'false'); overlay.classList.add('is-on'); document.body.style.overflow = 'hidden'; };
  const closeAll = () => { [cartEl, mnav].forEach(el => { el.classList.remove('is-on'); el.setAttribute('aria-hidden', 'true'); }); overlay.classList.remove('is-on'); document.body.style.overflow = ''; };
  $$('[data-open-cart]').forEach(b => b.addEventListener('click', () => open(cartEl)));
  $('#burger').addEventListener('click', () => open(mnav));
  overlay.addEventListener('click', closeAll);
  document.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeAll(); });
  $$('#mnav a').forEach(a => a.addEventListener('click', closeAll));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeAll(); closeQuiz(); }
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); $('.search input')?.focus(); }
  });

  /* ---------- cart ---------- */
  const FREE = 89, GIFT = 150;
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('ax-cart') || '[]'); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('ax-cart', JSON.stringify(cart)); } catch (e) {} };

  function add(id, variant, silent) {
    if (!P[id]) return;
    const key = id + '|' + (variant || '');
    const line = cart.find(l => l.key === key);
    line ? line.q++ : cart.push({ key, id, v: variant || '', q: 1 });
    save(); renderCart();
    $$('.bag-count').forEach(c => { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); });
    if (!silent) open(cartEl);
  }
  function renderCart() {
    const count = cart.reduce((a, l) => a + l.q, 0);
    const sub = cart.reduce((a, l) => a + l.q * P[l.id].p, 0);
    $$('[data-count]').forEach(c => c.textContent = count);
    $('#subtotal').textContent = money(sub);
    $('#cartEmpty').style.display = cart.length ? 'none' : 'block';
    $('#cartItems').innerHTML = cart.map(l => {
      const x = P[l.id];
      return `<div class="citem">
        <div class="citem__img"><img src="images/${x.img}" alt=""></div>
        <div><strong>${x.t}</strong><small>${l.v || x.b}</small>
          <div class="qty"><button data-q="-1" data-k="${l.key}" aria-label="Decrease"><svg><use href="#i-minus"/></svg></button><span>${l.q}</span><button data-q="1" data-k="${l.key}" aria-label="Increase"><svg><use href="#i-plus"/></svg></button></div>
        </div>
        <div class="citem__right"><b>${money(x.p * l.q)}</b><button class="citem__rm" data-rm="${l.key}">Remove</button></div>
      </div>`;
    }).join('');
    // free-shipping progress
    const pct = Math.min(100, (sub / GIFT) * 100);
    $('#shipBar').style.width = pct + '%';
    const msg = $('#shipMsg');
    if (sub === 0) msg.innerHTML = `You're <b>${money(FREE)}</b> away from <b>free shipping</b>`;
    else if (sub < FREE) msg.innerHTML = `Add <b>${money(FREE - sub)}</b> more for <b>free shipping</b>`;
    else if (sub < GIFT) msg.innerHTML = `Free shipping unlocked! Add <b>${money(GIFT - sub)}</b> for a <b>free shaker</b>`;
    else msg.innerHTML = `You've unlocked <b>free shipping + a free shaker</b> 🎉`;
    const st = $$('.ship__steps span');
    st[0].classList.toggle('done', sub >= FREE); st[1].classList.toggle('done', sub >= GIFT);
    // upsells: suggest items not already in the cart
    const inCart = new Set(cart.map(l => l.id));
    const pool = ['creatine-gummies', 'glycerol', 'shaker', 'amino-flood', 'evogen-hydration', 'glutamine', 'l-carnitine'].filter(id => !inCart.has(id)).slice(0, 3);
    $('#upsells').innerHTML = pool.map(id => `<div class="uitem"><img src="images/${P[id].img}" alt=""><div><strong>${P[id].t}</strong><small>${money(P[id].p)}</small></div><button data-add="${id}" data-silent="1">+ Add</button></div>`).join('');
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); add(a.dataset.add, a.dataset.variant, !!a.dataset.silent); if (a.dataset.silent) toast(P[a.dataset.add].t + ' added'); return; }
    const q = e.target.closest('[data-q]');
    if (q) { const l = cart.find(x => x.key === q.dataset.k); l.q += +q.dataset.q; if (l.q < 1) cart = cart.filter(x => x !== l); save(); renderCart(); return; }
    const rm = e.target.closest('[data-rm]');
    if (rm) { cart = cart.filter(x => x.key !== rm.dataset.rm); save(); renderCart(); }
  });
  renderCart();

  let tt;
  function toast(text) { const t = $('#toast'); $('span', t).textContent = text; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2000); }

  /* ---------- quiz ---------- */
  const quiz = $('#quiz');
  let ans = {}, rec = [];
  const REC = {
    muscle: { low: ['alpha-lion-protein', 'creatine-gummies', 'alpha-lion-pump'], high: ['alpha-lion-protein', 'creatine-gummies', 'alpha-preworkout'] },
    fat: { low: ['l-carnitine', 'shreddit', 'glycerol'], high: ['cuts', 'pre-burn', 'l-carnitine'] },
    energy: { low: ['alpha-lion-pump', 'glycerol', 'evogen-hydration'], high: ['crucible', 'glycerol', 'amino-flood'] },
    recover: { low: ['amino-flood', 'glutamine', 'evogen-hydration'], high: ['amino-flood', 'isoject', 'glutamine'] }
  };
  const TITLES = { muscle: 'Your muscle-building stack', fat: 'Your fat-loss stack', energy: 'Your performance stack', recover: 'Your recovery stack' };
  const step = n => $$('.quiz__step').forEach(s => s.classList.toggle('is-on', +s.dataset.q === n));
  function openQuiz() { ans = {}; step(0); quiz.classList.add('is-on'); quiz.setAttribute('aria-hidden', 'false'); }
  function closeQuiz() { quiz.classList.remove('is-on'); quiz.setAttribute('aria-hidden', 'true'); }
  $$('[data-open-quiz]').forEach(b => b.addEventListener('click', openQuiz));
  $('[data-close-quiz]').addEventListener('click', closeQuiz);
  quiz.addEventListener('click', e => { if (e.target === quiz) closeQuiz(); });
  $$('[data-a]').forEach(b => b.addEventListener('click', () => { ans.a = b.dataset.a; step(1); }));
  $$('[data-b]').forEach(b => b.addEventListener('click', () => {
    rec = REC[ans.a][b.dataset.b];
    const total = rec.reduce((s, id) => s + P[id].p, 0);
    $('#quizTitle').textContent = TITLES[ans.a];
    $('#quizRes').innerHTML = rec.map(id => `<div class="uitem"><img src="images/${P[id].img}" alt=""><div><strong>${P[id].t}</strong><small>${money(P[id].p)}</small></div><span></span></div>`).join('') +
      `<p class="muted">Stack total <b style="color:var(--ink)">${money(total)}</b> · save 10% at checkout when you bundle 3</p>`;
    step(2);
  }));
  $('#quizAddAll').addEventListener('click', () => { rec.forEach(id => add(id, '', true)); closeQuiz(); open(cartEl); });

  /* ---------- newsletter ---------- */
  $('#newsForm').addEventListener('submit', e => { e.preventDefault(); $('.news__ok').hidden = false; e.target.reset(); });

  /* ---------- reveal + counters ---------- */
  $$('.sec-head, .goal, .cat, .stack, .review, .story__media, .story__copy, .feature__media, .feature__copy, .faq__list details, .steps li').forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = (i % 6) * 70 + 'ms'; });
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in'); io.unobserve(en.target);
  }), { threshold: .12 });
  $$('.rv').forEach(el => io.observe(el));
  const co = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, to = +el.dataset.countTo, t0 = performance.now();
    const tick = t => { const k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); co.unobserve(el);
  }), { threshold: .6 });
  $$('[data-count-to]').forEach(el => co.observe(el));
})();
