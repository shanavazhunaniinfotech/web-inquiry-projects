/* Alpha Xposed: homepage concept interactions (v2) */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);

  /* ---------- catalog: real names, prices & flavors from the live store ---------- */
  const P = {
    'alpha-preworkout': { t: 'Superhuman Pre-Workout', b: 'Alpha Lion', p: 42.99, img: 'p-alpha-preworkout.webp', fl: ['Hulk Juice', 'Miami Vice', 'Grapezilla', 'Unicorn Juice'], tags: ['Pump + energy', '21 servings'], perks: ['Explosive energy & laser focus', 'Skin-splitting pumps', 'Fan-favorite flavors'] },
    'crucible': { t: 'Crucible Extreme Pre', b: 'Frontline Formulations', p: 54.99, img: 'p-frontline-formulations-crucible.webp', fl: ['Peach Rings', 'Blue Cherry'], tags: ['High stim', 'Veteran owned'], badge: 'High stim' },
    'edge': { t: 'Edge of Insanity Pre', b: 'Psycho Pharma', p: 48.99, img: 'p-psycho-pharma-edge.webp', fl: ['Pina Colada', 'Spiked Punch', 'Jungle Juice', 'Blue Lemonade'], tags: ['Extreme stim', '7 flavors'] },
    'delirium': { t: 'Operation Delirium Pre', b: 'Frontline Formulations', p: 48.99, img: 'p-operation-delirium.webp', fl: ['Hawaiian Punch', 'Strawberry Banana', 'White Gummy Bear'], tags: ['Focus', 'Energy'], badge: 'New' },
    'alpha-lion-pump': { t: 'Superhuman Pump', b: 'Alpha Lion', p: 48.99, img: 'flavor-pump-3.webp', fl: ['Mango Veiniac', 'Blue Steel', 'Peach Pumps', 'Hulk Juice'], tags: ['Stim-free', 'Pump'], badge: 'Stim-free' },
    'alpha-lion-protein': { t: 'Superhuman Whey Isolate', b: 'Alpha Lion', p: 51.99, img: 'p-alpha-lion-protein.webp', fl: ['Cinnamon Swole Cereal', 'Orange Gainsicle', 'PB and Gains', 'Coco Buffs'], tags: ['Whey isolate', '7 flavors'], perks: ['100% whey isolate', 'Dessert-level flavors', 'Mixes smooth, no clumps'] },
    'isoject': { t: 'IsoJect Whey Isolate', b: 'Evogen', p: 64.95, img: 'p-evogen-isoject.webp', fl: ['Vanilla Bean', 'Salted Caramel', 'Chocolate Donut'], tags: ['25g protein', '15 flavors'], badge: 'Top rated' },
    'shake-time': { t: 'Real Protein Shake Time', b: '5% Nutrition', p: 50.99, img: 'p-shake-time.webp', fl: ['Peanut Butter', 'Cookies and Cream', 'Birthday Cake'], tags: ['Whole food', 'Meal shake'] },
    'buck-feed': { t: 'Buck Feed Whey Protein', b: 'Bucked Up', p: 54.99, img: 'p-buck-feed.webp', fl: ['Cakepop', 'Horchata', 'Swole Whip'], tags: ['Hormone free', 'Grass-fed'] },
    'panda-fuel': { t: 'Panda Whey Premium', b: 'Panda Supps', p: 60.95, img: 'p-panda-supplements-fuel.webp', fl: ['Horchata', 'Vanilla', "Campfire S'mores"], tags: ['Premium whey', '6 flavors'] },
    'creatine-gummies': { t: 'Creatine Gummies', b: 'Frontline Formulations', p: 39.99, img: 'p-creatine-gummies.webp', fl: ['Sour Strawberry', 'Sour Peach', 'Blue Razz'], tags: ['On-the-go', '30 servings'], perks: ['Creatine in a tasty gummy', 'No mixing, no shaker', 'Strength, power & recovery'] },
    'glycerol': { t: 'Glycerol Liquid', b: 'Alpha Supps', p: 34.99, img: 'p-alpha-supps-glycerol.webp', fl: ['Baja Twist', 'Peach Rings', 'Watermelon'], tags: ['Stim-free', 'Max pumps'], badge: 'Stim-free' },
    'alpha-lion-creatine': { t: 'Creatine Monohydrate', b: 'Alpha Lion', p: 25.99, img: 'p-alpha-lion-creatine.webp', fl: ['Unflavored'], tags: ['Pure creatine', 'Mixes clean'] },
    'evogen-creatine': { t: 'Essential Creatine', b: 'Evogen', p: 28.99, img: 'p-evogen-creatine.webp', fl: ['60 servings', '30 servings'], tags: ['NSF certified', 'Unflavored'] },
    'beta-alanine': { t: 'Beta Alanine', b: 'Frontline Formulations', p: 22.99, img: 'p-beta-alanine.webp', fl: ['Unflavored'], tags: ['Endurance', 'Stim-free'] },
    'cuts': { t: 'Cuts Fat Burner', b: 'Alpha Supps', p: 54.99, img: 'p-alpha-supps-cuts.webp', fl: ['Green Apple', 'Watermelon Lemonade', 'Pomegranate Raspberry'], tags: ['Thermogenic', 'Energy'], perks: ['Thermogenic fat-burning formula', 'Clean energy, no crash', 'Supports appetite control'] },
    'shreddit': { t: 'Shreddit Capsules', b: 'Frontline Formulations', p: 32.99, img: 'p-frontline-formulations-shreddit.webp', fl: ['Capsules'], tags: ['Fat loss', 'Capsules'] },
    'burn-max': { t: 'Burn Max', b: 'Panda Supps', p: 58.99, img: 'p-panda-supplements-burn-max.webp', fl: ['Peach Berry Lollipop', 'Pink Lemonade', 'Dragonfruit Watermelon'], tags: ['Max strength', 'Thermo'], badge: 'Hot' },
    'l-carnitine': { t: 'L-Carnitine 3000', b: 'Alpha Supps', p: 34.99, img: 'p-alpha-supps-l-carnitine.webp', fl: ['Bombsicle', 'Watermelon Candy', 'Blue Shark Gummy'], tags: ['Liquid', 'Stim-free'] },
    'sweat': { t: 'Sweat Non-Stim Burner', b: 'Alpha Supps', p: 54.99, img: 'p-alpha-supps-sweat.webp', fl: ['Peach Rings', 'Green Apple', 'Pomegranate'], tags: ['Non-stim', 'Thermo'] },
    'burn2o': { t: 'Burn2O Non-Stim', b: 'Alpha Lion', p: 42.99, img: 'p-alpha-lion-burn2o.webp', fl: ['Grapezilla', 'Shred Berry', 'Fiery Punch'], tags: ['Non-stim', 'Liquid'] },
    'pre-burn': { t: 'Superhuman Burn', b: 'Alpha Lion', p: 52.99, img: 'p-pre-burn.webp', fl: ['Hulk Juice', 'Blazeberry', 'Cherry Popper'], tags: ['2-in-1 pre', 'Fat burn'] },
    'amino-flood': { t: 'Amino Flood', b: 'Frontline Formulations', p: 39.99, img: 'p-frontline-formulations-amino-flood.webp' },
    'evogen-hydration': { t: 'Evogen Hydration', b: 'Evogen', p: 38.95, img: 'p-evogen-hydration.webp' },
    'panda-aminos': { t: 'Panda Aminos', b: 'Panda Supps', p: 38.99, img: 'p-panda-aminos.webp' },
    'glutamine': { t: 'Glutamine', b: 'Frontline Formulations', p: 22.99, img: 'p-frontline-glutamine.webp' },
    'collagen': { t: 'Multi Collagen Peptides', b: 'Panda Supps', p: 33.99, img: 'p-panda-collagen.webp' },
    'shaker': { t: 'Psycho Pharma Shaker', b: 'Psycho Pharma', p: 11.99, img: 'p-shaker.webp' },
    'weight-loss-stack': { t: 'Frontline Weight Loss Stack', b: 'Stack', p: 120, img: 'p-weight-loss-stack.webp' },
    'student-stack': { t: 'Student Stack', b: 'Stack', p: 79.99, img: 'p-student-stack.webp' }
  };
  const TABS = {
    pre: { feat: 'alpha-preworkout', rank: '#1 Pre-Workout', items: ['crucible', 'edge', 'delirium', 'alpha-lion-pump'] },
    protein: { feat: 'alpha-lion-protein', rank: '#1 Protein', items: ['isoject', 'shake-time', 'buck-feed', 'panda-fuel'] },
    creatine: { feat: 'creatine-gummies', rank: '#1 Creatine', items: ['glycerol', 'alpha-lion-creatine', 'evogen-creatine', 'beta-alanine'] },
    burn: { feat: 'cuts', rank: '#1 Fat Burner', items: ['shreddit', 'burn-max', 'l-carnitine', 'burn2o'] }
  };
  const chosen = {}; // selected flavor per product

  const flvHtml = (id, max = 2) => {
    const x = P[id]; if (!x.fl || x.fl.length < 2) return '';
    const cur = chosen[id] || x.fl[0];
    const shown = x.fl.slice(0, max); if (!shown.includes(cur)) shown[max - 1] = cur;
    return `<div class="flv">${shown.map(f => `<button class="${f === cur ? 'is-on' : ''}" data-flv-of="${id}">${f}</button>`).join('')}${x.fl.length > max ? `<button data-flv-of="${id}" data-more="1" data-max="${max}">+${x.fl.length - max}</button>` : ''}</div>`;
  };

  /* ---------- best sellers ---------- */
  const feat = $('#bsFeat'), rail = $('#bsRail');
  function renderTab(key) {
    const T = TABS[key], f = P[T.feat];
    feat.innerHTML = `
      <div class="bs__feat-top"><span class="pill pill--lime">${T.rank}</span><button class="card__fav" aria-label="Save"><svg><use href="#i-heart"/></svg></button></div>
      <div class="bs__feat-img"><img src="images/${f.img}" alt="${f.b} ${f.t}"></div>
      <div><div class="brand">${f.b}</div><h3>${f.t}</h3></div>
      <ul>${f.perks.map(p => `<li><svg><use href="#i-check"/></svg>${p}</li>`).join('')}</ul>
      ${flvHtml(T.feat, 4)}
      <div class="bs__feat-buy"><span class="price">${money(f.p)}</span><button class="btn btn--lime" data-add="${T.feat}">Add to cart <svg><use href="#i-arrow"/></svg></button></div>`;
    feat.style.animation = 'none'; void feat.offsetWidth; feat.style.animation = '';
    rail.innerHTML = T.items.map((id, i) => {
      const x = P[id];
      return `<article class="card" style="animation-delay:${i * 80}ms">
        <div class="card__media">
          ${x.badge ? `<span class="pill ${x.badge === 'New' ? 'pill--lime' : 'pill--dark'} card__badge">${x.badge}</span>` : ''}
          <button class="card__fav" aria-label="Save"><svg><use href="#i-heart"/></svg></button>
          <img src="images/${x.img}" alt="${x.b} ${x.t}" loading="lazy">
        </div>
        <div class="card__body">
          <span class="card__brand">${x.b}</span>
          <h3 class="card__title">${x.t}</h3>
          <div class="card__tags">${x.tags.map(t => `<span>${t}</span>`).join('')}</div>
          ${flvHtml(id)}
          <div class="card__foot"><span class="price">${money(x.p)}</span><button class="card__add" data-add="${id}"><svg><use href="#i-bag"/></svg>Add</button></div>
        </div>
      </article>`;
    }).join('');
    rail.scrollLeft = 0; prog();
  }
  function setTab(key) { $$('[data-tab]').forEach(b => b.classList.toggle('is-on', b.dataset.tab === key)); renderTab(key); }
  $$('[data-tab]').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));
  $$('[data-tab-jump]').forEach(a => a.addEventListener('click', () => setTab(a.dataset.tabJump)));
  const prog = () => {
    const bar = $('#bsProg'), max = rail.scrollWidth - rail.clientWidth, vis = rail.clientWidth / rail.scrollWidth;
    bar.style.width = Math.max(vis * 100, 12) + '%';
    bar.style.transform = `translateX(${max > 0 ? (rail.scrollLeft / max) * (100 / Math.max(vis, .12) - 100) : 0}%)`;
  };
  rail.addEventListener('scroll', prog, { passive: true });
  window.addEventListener('resize', prog);
  setTab('pre');

  /* flavor chips in cards + favourites */
  document.addEventListener('click', e => {
    const fb = e.target.closest('[data-flv-of]');
    if (fb) {
      const id = fb.dataset.flvOf, x = P[id];
      if (fb.dataset.more) { const i = x.fl.indexOf(chosen[id] || x.fl[0]); chosen[id] = x.fl[(i + 1) % x.fl.length]; }
      else chosen[id] = fb.textContent;
      const box = fb.parentElement; box.outerHTML = flvHtml(id, box.closest('.bs__feat') ? 4 : 2);
      return;
    }
    const fav = e.target.closest('.card__fav');
    if (fav) { fav.classList.toggle('is-on'); toast(fav.classList.contains('is-on') ? 'Saved to wishlist' : 'Removed from wishlist'); }
  });

  /* ---------- flavor stage ---------- */
  const FLAV = {
    aminos: { id: 'amino-flood', brand: 'Frontline Formulations', title: 'Amino Flood', price: 39.99,
      desc: 'BCAAs, EAAs and hydration in one scoop to help you recover faster and train harder, in flavors you will actually crave.',
      facts: ['BCAA + EAA', 'Hydration', '30 servings', 'Veteran owned'],
      items: [['Pina Colada', 'flavor-af-1.webp'], ['Hawaiian Punch', 'flavor-af-2.webp'], ['Peach Mango', 'flavor-af-3.webp'], ['Florida Sunshine', 'flavor-af-4.webp'], ['Blue Cherry Slushie', 'flavor-af-5.webp'], ['Cherry Limeade', 'flavor-af-6.webp']] },
    pump: { id: 'alpha-lion-pump', brand: 'Alpha Lion', title: 'Superhuman Pump', price: 48.99,
      desc: 'A stim-free pump formula for full, vascular muscles and endurance, perfect on its own or stacked with your favorite pre.',
      facts: ['Stim-free', 'Nitric oxide', 'Pump & endurance'],
      items: [['Mango Veiniac', 'flavor-pump-0.webp'], ['Blue Steel', 'flavor-pump-1.webp'], ['Hulk Juice', 'flavor-pump-2.webp'], ['Peach Pumps', 'flavor-pump-3.webp']] },
    carn: { id: 'l-carnitine', brand: 'Alpha Supps', title: 'L-Carnitine 3000', price: 34.99,
      desc: 'A liquid L-carnitine shot that helps your body use fat for energy. Stim-free and easy to take before training.',
      facts: ['3000 mg', 'Stim-free', 'Liquid shot'],
      items: [['Bombsicle', 'p-alpha-supps-l-carnitine.webp']] }
  };
  let curFlav = 'aminos';
  const stageImg = $('#stageImg');
  function pickFlavor(i) {
    const f = FLAV[curFlav], [name, img] = f.items[i];
    $$('.sw').forEach((s, k) => s.classList.toggle('is-on', k === i));
    $('#stageFlavor').textContent = name; $('#stageWord').textContent = name;
    $('#stageAdd').dataset.variant = name;
    stageImg.classList.add('swap');
    setTimeout(() => { stageImg.src = 'images/' + img; stageImg.alt = `${f.title} ${name}`; stageImg.onload = () => stageImg.classList.remove('swap'); if (stageImg.complete) stageImg.classList.remove('swap'); }, 220);
  }
  function renderFlav(key) {
    curFlav = key; const f = FLAV[key];
    if (key === 'carn') f.items = [['Bombsicle', 'p-alpha-supps-l-carnitine.webp'], ['Watermelon Candy', 'p-alpha-supps-l-carnitine.webp'], ['Blue Shark Gummy', 'p-alpha-supps-l-carnitine.webp'], ['Cherry Lime Slush', 'p-alpha-supps-l-carnitine.webp'], ['Sour Gummy Worms', 'p-alpha-supps-l-carnitine.webp']];
    $$('[data-flav]').forEach(b => b.classList.toggle('is-on', b.dataset.flav === key));
    $('#stageBrand').textContent = f.brand; $('#stageTitle').textContent = f.title; $('#stageDesc').textContent = f.desc;
    $('#stageFacts').innerHTML = f.facts.map(x => `<li><svg><use href="#i-check"/></svg>${x}</li>`).join('');
    $('#stagePrice').textContent = money(f.price); $('#stageAdd').dataset.add = f.id;
    $('#stagePicker').innerHTML = f.items.map(([n, img], i) => `<button class="sw" role="radio" data-sw="${i}"><img src="images/${img}" alt="">${n}</button>`).join('');
    pickFlavor(0);
  }
  $$('[data-flav]').forEach(b => b.addEventListener('click', () => renderFlav(b.dataset.flav)));
  $('#stagePicker').addEventListener('click', e => { const s = e.target.closest('[data-sw]'); if (s) pickFlavor(+s.dataset.sw); });
  renderFlav('aminos');

  /* scroll arrows */
  $$('[data-scroll]').forEach(b => b.addEventListener('click', () => {
    const el = document.getElementById(b.dataset.scroll);
    el.scrollBy({ left: +b.dataset.dir * el.clientWidth * 0.7, behavior: 'smooth' });
  }));

  /* ---------- stack builder ---------- */
  const POOL = ['alpha-lion-protein', 'creatine-gummies', 'alpha-preworkout', 'glycerol', 'amino-flood', 'cuts', 'l-carnitine', 'evogen-hydration', 'shaker'];
  let picks = [];
  const bGrid = $('#builderGrid');
  bGrid.innerHTML = POOL.map(id => `<button class="pick" data-pick="${id}"><span class="pick__chk"><svg><use href="#i-check"/></svg></span><span class="pick__img"><img src="images/${P[id].img}" alt="" loading="lazy"></span><strong>${P[id].t}</strong><small>${money(P[id].p)}</small></button>`).join('');
  function renderBuilder() {
    $$('.pick').forEach(p => p.classList.toggle('is-on', picks.includes(p.dataset.pick)));
    const slots = [0, 1, 2].map(i => {
      const id = picks[i];
      return id ? `<div class="slot is-full"><span class="slot__img"><img src="images/${P[id].img}" alt=""></span><div><b>${P[id].t}</b><small>${money(P[id].p)}</small></div><button class="slot__rm" data-unpick="${id}" aria-label="Remove"><svg><use href="#i-close"/></svg></button></div>`
        : `<div class="slot"><span class="slot__img"><svg><use href="#i-plus"/></svg></span>Pick product ${i + 1}</div>`;
    }).join('') + (picks.length > 3 ? `<p class="builder__msg" style="margin:0">+ ${picks.length - 3} more item${picks.length > 4 ? 's' : ''}</p>` : '');
    $('#builderSlots').innerHTML = slots;
    const total = picks.reduce((s, id) => s + P[id].p, 0), ok = picks.length >= 3;
    $('#builderBar').style.width = Math.min(100, picks.length / 3 * 100) + '%';
    $('#builderMsg').innerHTML = ok ? `<b>10% off unlocked!</b> You save ${money(total * .1)}` : `Add <b>${3 - picks.length} more</b> to unlock 10% off`;
    $('#builderWas').textContent = ok ? money(total) : '';
    $('#builderNow').textContent = money(ok ? total * .9 : total);
    $('#builderAdd').disabled = !picks.length;
  }
  bGrid.addEventListener('click', e => { const p = e.target.closest('[data-pick]'); if (!p) return; const id = p.dataset.pick; picks = picks.includes(id) ? picks.filter(x => x !== id) : [...picks, id]; renderBuilder(); });
  $('#builderSlots').addEventListener('click', e => { const r = e.target.closest('[data-unpick]'); if (r) { picks = picks.filter(x => x !== r.dataset.unpick); renderBuilder(); } });
  $('#builderAdd').addEventListener('click', () => { picks.forEach(id => add(id, chosen[id], true)); picks = []; renderBuilder(); open(cartEl); });
  renderBuilder();

  /* ---------- hero slider ---------- */
  const slides = $$('.slide'), dots = $$('.hdot');
  let cur = 0, timer; const DUR = 7000;
  document.documentElement.style.setProperty('--dur', DUR + 'ms');
  function go(i) {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('is-on', k === cur));
    dots.forEach((d, k) => { d.classList.remove('is-on'); if (k === cur) { void d.offsetWidth; d.classList.add('is-on'); } });
    clearTimeout(timer); timer = setTimeout(() => go(cur + 1), DUR);
  }
  dots.forEach(d => d.addEventListener('click', () => go(+d.dataset.go)));
  go(0);

  /* announcement */
  const msgs = $$('.announce__msgs p'); let ai = 0;
  const ann = d => { msgs[ai].classList.remove('is-on'); ai = (ai + d + msgs.length) % msgs.length; msgs[ai].classList.add('is-on'); };
  $$('[data-ann]').forEach(b => b.addEventListener('click', () => ann(+b.dataset.ann)));
  setInterval(() => ann(1), 4500);

  /* ---------- reviews carousel ---------- */
  const track = $('#revTrack'); let ri = 0;
  function rev(d) {
    const cards = $$('.review', track), step = cards[0].offsetWidth + 20;
    const vis = Math.max(1, Math.floor(track.parentElement.clientWidth / step));
    const max = Math.max(0, cards.length - vis);
    ri = ri + d > max ? 0 : ri + d < 0 ? max : ri + d;
    track.style.transform = `translateX(${-ri * step}px)`;
  }
  $$('[data-rev]').forEach(b => b.addEventListener('click', () => rev(+b.dataset.rev)));

  /* ---------- FAQ filter ---------- */
  $$('[data-faq]').forEach(c => c.addEventListener('click', () => {
    $$('[data-faq]').forEach(x => x.classList.toggle('is-on', x === c));
    $$('#faqList details').forEach(d => d.hidden = !(c.dataset.faq === 'all' || d.dataset.cat === c.dataset.faq));
  }));

  /* ---------- big footer name ---------- */
  const bn = $('#bigname');
  bn.innerHTML = 'ALPHA XPOSED'.split('').map(ch => ch === ' ' ? '<span class="sp"></span>' : `<span>${ch}</span>`).join('');
  $$('span', bn).forEach(s => s.addEventListener('mouseenter', () => { s.classList.add('lit'); setTimeout(() => s.classList.remove('lit'), 900); }));
  new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    $$('span:not(.sp)', bn).forEach((s, i) => setTimeout(() => { s.classList.add('lit-w'); setTimeout(() => s.classList.remove('lit-w'), 380); }, i * 70));
  }), { threshold: .5 }).observe(bn);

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
  try { cart = JSON.parse(localStorage.getItem('ax-cart2') || '[]').filter(l => P[l.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('ax-cart2', JSON.stringify(cart)); } catch (e) {} };
  function add(id, variant, silent) {
    if (!P[id]) return;
    variant = variant || chosen[id] || (P[id].fl ? P[id].fl[0] : '');
    const key = id + '|' + variant, line = cart.find(l => l.key === key);
    line ? line.q++ : cart.push({ key, id, v: variant, q: 1 });
    save(); renderCart();
    $$('.bag-count').forEach(c => { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); });
    if (!silent) open(cartEl);
  }
  function renderCart() {
    const count = cart.reduce((a, l) => a + l.q, 0);
    const gross = cart.reduce((a, l) => a + l.q * P[l.id].p, 0);
    const disc = count >= 3 ? gross * .1 : 0, sub = gross - disc;
    $$('[data-count]').forEach(c => c.textContent = count);
    $('#subtotal').textContent = money(sub);
    $('#bundleLine').hidden = !disc; $('#bundleAmt').textContent = '-' + money(disc);
    $('#cartTiny').textContent = disc ? 'Bundle discount applied. Taxes calculated at checkout.' : `Add ${Math.max(0, 3 - count)} more item${3 - count === 1 ? '' : 's'} to save 10%. Taxes at checkout.`;
    $('#cartEmpty').style.display = cart.length ? 'none' : 'block';
    $('#cartItems').innerHTML = cart.map(l => {
      const x = P[l.id];
      return `<div class="citem"><div class="citem__img"><img src="images/${x.img}" alt=""></div>
        <div><strong>${x.b === 'Stack' ? '' : x.b + ' '}${x.t}</strong><small>${l.v || 'Default'}</small>
          <div class="qty"><button data-qty="-1" data-k="${l.key}" aria-label="Decrease"><svg><use href="#i-minus"/></svg></button><span>${l.q}</span><button data-qty="1" data-k="${l.key}" aria-label="Increase"><svg><use href="#i-plus"/></svg></button></div></div>
        <div class="citem__right"><b>${money(x.p * l.q)}</b><button class="citem__rm" data-rm="${l.key}">Remove</button></div></div>`;
    }).join('');
    $('#shipBar').style.width = Math.min(100, sub / GIFT * 100) + '%';
    const msg = $('#shipMsg');
    if (sub === 0) msg.innerHTML = `You're <b>${money(FREE)}</b> away from <b>free shipping</b>`;
    else if (sub < FREE) msg.innerHTML = `Add <b>${money(FREE - sub)}</b> more for <b>free shipping</b>`;
    else if (sub < GIFT) msg.innerHTML = `Free shipping unlocked! Add <b>${money(GIFT - sub)}</b> for a <b>free shaker</b>`;
    else msg.innerHTML = `You've unlocked <b>free shipping + a free shaker</b> 🎉`;
    const st = $$('.ship__steps span'); st[0].classList.toggle('done', sub >= FREE); st[1].classList.toggle('done', sub >= GIFT);
    const inCart = new Set(cart.map(l => l.id));
    const pool = ['creatine-gummies', 'glycerol', 'amino-flood', 'shaker', 'evogen-hydration', 'glutamine', 'l-carnitine'].filter(id => !inCart.has(id)).slice(0, 3);
    $('#upsells').innerHTML = pool.map(id => `<div class="uitem"><img src="images/${P[id].img}" alt=""><div><strong>${P[id].t}</strong><small>${money(P[id].p)}</small></div><button data-add="${id}" data-silent="1">+ Add</button></div>`).join('');
  }
  document.addEventListener('click', e => {
    const m = e.target.closest('[data-add-many]');
    if (m) { m.dataset.addMany.split(',').forEach(id => add(id, '', true)); open(cartEl); return; }
    const a = e.target.closest('[data-add]');
    if (a && !a.disabled) { e.preventDefault(); add(a.dataset.add, a.dataset.variant, !!a.dataset.silent); if (a.dataset.silent) toast(P[a.dataset.add].t + ' added'); return; }
    const q = e.target.closest("[data-qty]");
    if (q) { const l = cart.find(x => x.key === q.dataset.k); l.q += +q.dataset.qty; if (l.q < 1) cart = cart.filter(x => x !== l); save(); renderCart(); return; }
    const rm = e.target.closest('[data-rm]');
    if (rm) { cart = cart.filter(x => x.key !== rm.dataset.rm); save(); renderCart(); }
  });
  renderCart();

  let tt;
  function toast(text) { const t = $('#toast'); $('span', t).textContent = text; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2000); }

  /* ---------- quiz ---------- */
  const quiz = $('#quiz'); let ans = {}, rec = [];
  const REC = {
    muscle: { low: ['alpha-lion-protein', 'creatine-gummies', 'alpha-lion-pump'], high: ['alpha-lion-protein', 'creatine-gummies', 'alpha-preworkout'] },
    fat: { low: ['l-carnitine', 'sweat', 'glycerol'], high: ['cuts', 'pre-burn', 'l-carnitine'] },
    energy: { low: ['alpha-lion-pump', 'glycerol', 'evogen-hydration'], high: ['crucible', 'glycerol', 'amino-flood'] },
    recover: { low: ['amino-flood', 'glutamine', 'evogen-hydration'], high: ['amino-flood', 'isoject', 'glutamine'] }
  };
  const TITLES = { muscle: 'Your muscle stack', fat: 'Your fat-loss stack', energy: 'Your performance stack', recover: 'Your recovery stack' };
  const step = n => $$('.quiz__step').forEach(s => s.classList.toggle('is-on', +s.dataset.q === n));
  function openQuiz() { ans = {}; step(0); quiz.classList.add('is-on'); quiz.setAttribute('aria-hidden', 'false'); }
  function closeQuiz() { quiz.classList.remove('is-on'); quiz.setAttribute('aria-hidden', 'true'); }
  document.addEventListener('click', e => { if (e.target.closest('[data-open-quiz]')) openQuiz(); });
  $('[data-close-quiz]').addEventListener('click', closeQuiz);
  quiz.addEventListener('click', e => { if (e.target === quiz) closeQuiz(); });
  $$('[data-a]').forEach(b => b.addEventListener('click', () => { ans.a = b.dataset.a; step(1); }));
  $$('[data-b]').forEach(b => b.addEventListener('click', () => {
    rec = REC[ans.a][b.dataset.b];
    const total = rec.reduce((s, id) => s + P[id].p, 0);
    $('#quizTitle').textContent = TITLES[ans.a];
    $('#quizRes').innerHTML = rec.map(id => `<div class="uitem"><img src="images/${P[id].img}" alt=""><div><strong>${P[id].b} ${P[id].t}</strong><small>${money(P[id].p)}</small></div><span></span></div>`).join('') +
      `<p class="muted">Stack total <s>${money(total)}</s> <b style="color:var(--ink)">${money(total * .9)}</b> with 10% bundle savings</p>`;
    step(2);
  }));
  $('#quizAddAll').addEventListener('click', () => { rec.forEach(id => add(id, '', true)); closeQuiz(); open(cartEl); });

  /* newsletter */
  $('#newsForm').addEventListener('submit', e => { e.preventDefault(); $('.news__ok').hidden = false; e.target.reset(); });

  /* ---------- reveal + counters ---------- */
  $$('.sec-head, .goal, .finder, .cat, .stage, .builder__main, .builder__side, .rstack, .story__media, .story__copy, .coach__copy, .coach__visual, .reviews__intro, .faq__main, .help').forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 80 + 'ms'; });
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .1 });
  $$('.rv').forEach(el => io.observe(el));
  const coach = $('#coaching');
  new IntersectionObserver(es => es.forEach(en => en.isIntersecting && coach.classList.add('in-view')), { threshold: .3 }).observe(coach);
  const co = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, to = +el.dataset.countTo, t0 = performance.now();
    const tick = t => { const k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); co.unobserve(el);
  }), { threshold: .6 });
  $$('[data-count-to]').forEach(el => co.observe(el));
})();
