(() => {
  'use strict';
  const P = window.GEMMA_PRODUCTS || [];
  const U = window.GEMMA_UPSELLS || [];
  const ALL = P.concat(U);
  const byId = id => ALL.find(p => p.id === id);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => '$' + Math.round(n).toLocaleString('en-US');
  const save = p => p.retail && p.retail > p.price ? Math.round((1 - p.price / p.retail) * 100) : 0;
  const monthly = p => money(Math.ceil(p.price / 12));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FREE_SHIP = 1000;

  /* ---------- design notes ---------- */
  const notesBtn = $('#notesToggle');
  const setNotes = on => {
    document.body.classList.toggle('notes', on);
    notesBtn.setAttribute('aria-pressed', on);
    if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 50);
  };
  notesBtn.addEventListener('click', () => setNotes(!document.body.classList.contains('notes')));
  if (/[?&#]notes(=1)?\b/.test(location.search + location.hash)) setNotes(true);

  /* ---------- announcement rotator ---------- */
  const track = $('#announceTrack');
  let ai = 0;
  setInterval(() => { ai = (ai + 1) % track.children.length; track.style.transform = `translateY(-${ai * 40}px)`; }, 4200);

  /* ---------- shipping cut-off countdown (2pm ET, Mon–Fri) ---------- */
  function etNow() {
    const s = new Date().toLocaleString('en-US', { timeZone: 'America/New_York' });
    return new Date(s);
  }
  function tickCutoff() {
    const n = etNow(), d = n.getDay();
    const cut = new Date(n); cut.setHours(14, 0, 0, 0);
    const el = $('#cutoff'), mini = $('#cutoffMini');
    if (d >= 1 && d <= 5 && n < cut) {
      const ms = cut - n, h = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4);
      const t = (h ? h + 'h ' : '') + m + 'm';
      el.innerHTML = `Order in the next <b>${t}</b> for <b>same-day</b> Express shipping`;
      mini.textContent = `order in the next ${t} for Express`;
    } else {
      const next = d === 5 && n >= cut || d === 6 ? 'Monday' : d === 0 ? 'Monday' : 'tomorrow';
      el.innerHTML = `Order now and it ships <b>${next}</b> morning, fully insured`;
      mini.textContent = `orders now ship ${next}`;
    }
  }
  tickCutoff(); setInterval(tickCutoff, 30000);

  /* ---------- header shadow ---------- */
  const hdr = $('#hdr');
  addEventListener('scroll', () => {
    hdr.classList.toggle('scrolled', scrollY > 10);
    $('#mbar').classList.toggle('on', scrollY > 700);
  }, { passive: true });

  /* ---------- mobile menu ---------- */
  const burger = $('.burger');
  burger.setAttribute('aria-expanded', 'false');
  burger.addEventListener('click', () => {
    const on = hdr.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', on);
  });
  $$('.nav a').forEach(a => a.addEventListener('click', () => { hdr.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); }));

  /* ---------- product card ---------- */
  const wish = new Set(JSON.parse(localStorage.getItem('mg_wish') || '[]'));
  function card(p) {
    const s = save(p);
    return `<article class="card" data-id="${p.id}">
      <div class="card-media">
        <div class="card-flags">${s >= 10 ? `<span class="flag save">Save ${s}%</span>` : ''}<span class="flag one">Only 1 available</span></div>
        <button class="wish ${wish.has(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Save ${esc(p.brand)} ${esc(p.name)} to wishlist" aria-pressed="${wish.has(p.id)}"><svg width="18" height="18"><use href="#i-heart"/></svg></button>
        <a href="${p.url}" target="_blank" rel="noopener" aria-label="${esc(p.brand)} ${esc(p.name)}">
          <img class="main ${p.img2 ? '' : 'no-alt'}" src="${p.img}" alt="${esc(p.brand)} ${esc(p.name)}" loading="lazy" width="700" height="700">
          ${p.img2 ? `<img class="alt" src="${p.img2}" alt="" loading="lazy" width="700" height="700">` : ''}
        </a>
        <div class="qa"><button class="btn btn-dark" data-add="${p.id}" aria-label="Quick add ${esc(p.name)}"><svg width="16" height="16"><use href="#i-plus"/></svg><span class="t">Quick add</span></button></div>
      </div>
      <div class="card-body">
        <div class="card-brand">${esc(p.brand)}${p.cond ? `<span>${esc(p.cond)}</span>` : ''}</div>
        <a href="${p.url}" target="_blank" rel="noopener" class="card-name">${esc(p.name)}</a>
        <div class="card-price"><b>${money(p.price)}</b>${p.retail ? `<s>Est. retail ${money(p.retail)}</s>` : ''}</div>
        <div class="card-bnpl">or <b>${monthly(p)}/mo</b> with Affirm</div>
      </div>
    </article>`;
  }

  /* ---------- hero card ---------- */
  const heroP = P[0];
  $('#heroCard').innerHTML = `<img src="${heroP.img}" alt="">
    <div><small>Just in · ${esc(heroP.brand)}</small><h3>${esc(heroP.name)}</h3>
    <div class="pr">${money(heroP.price)} <s>${money(heroP.retail)}</s></div><div class="save">You save ${money(heroP.retail - heroP.price)} (${save(heroP)}%) vs retail</div></div>
    <button class="btn btn-dark" data-add="${heroP.id}">Add to bag · ${esc(heroP.cond)} condition</button>`;

  /* ---------- arrivals rail ---------- */
  const rail = $('#rail');
  const filters = {
    all: () => true, bags: p => p.cat === 'bags', jewelry: p => p.cat === 'jewelry', u2000: p => p.price < 2000
  };
  function renderRail(f = 'all') {
    rail.innerHTML = P.filter(filters[f]).map(card).join('');
    rail.scrollLeft = 0; updRail();
  }
  $$('#arrTabs .tab').forEach(t => t.addEventListener('click', () => {
    $$('#arrTabs .tab').forEach(x => { x.classList.toggle('on', x === t); x.setAttribute('aria-selected', x === t); });
    renderRail(t.dataset.f);
  }));
  function updRail() {
    const max = rail.scrollWidth - rail.clientWidth;
    const vis = rail.clientWidth / rail.scrollWidth;
    const bar = $('#railBar');
    bar.style.width = Math.max(vis * 100, 8) + '%';
    bar.style.transform = `translateX(${max > 0 ? (rail.scrollLeft / max) * ((1 / Math.max(vis, .08)) - 1) * 100 : 0}%)`;
    $('#railPrev').disabled = rail.scrollLeft < 5;
    $('#railNext').disabled = rail.scrollLeft > max - 5;
  }
  rail.addEventListener('scroll', updRail, { passive: true });
  addEventListener('resize', updRail);
  const step = () => (rail.querySelector('.card')?.offsetWidth || 300) + 20;
  $('#railPrev').addEventListener('click', () => rail.scrollBy({ left: -step() * 2, behavior: 'smooth' }));
  $('#railNext').addEventListener('click', () => rail.scrollBy({ left: step() * 2, behavior: 'smooth' }));
  // drag to scroll (mouse)
  let dx = 0, sl = 0, down = false, moved = false;
  rail.addEventListener('mousedown', e => { down = true; moved = false; dx = e.pageX; sl = rail.scrollLeft; });
  addEventListener('mouseup', () => { down = false; setTimeout(() => rail.classList.remove('drag'), 0); });
  rail.addEventListener('mousemove', e => {
    if (!down) return;
    const d = e.pageX - dx;
    if (Math.abs(d) > 5) { moved = true; rail.classList.add('drag'); }
    if (moved) { e.preventDefault(); rail.scrollLeft = sl - d; }
  });
  renderRail();

  /* ---------- price tiers thumbs ---------- */
  $$('.tier').forEach(t => {
    const min = +t.dataset.min, max = +t.dataset.max;
    const items = ALL.filter(p => p.price >= min && p.price < max).slice(0, 4);
    $('.tier-thumbs', t).innerHTML = items.map(p => `<img src="${p.img}" alt="" loading="lazy">`).join('');
  });

  /* ---------- gift finder ---------- */
  const budget = $('#budget'); let gcat = 'all';
  function renderGifts() {
    const b = +budget.value;
    const pct = (b - budget.min) / (budget.max - budget.min) * 100;
    budget.style.setProperty('--p', pct + '%');
    $('#budgetVal').textContent = b >= 10000 ? '$10,000+' : money(b);
    const list = ALL.filter(p => (b >= 10000 || p.price <= b) && (gcat === 'all' || p.cat === gcat))
      .sort((a, c) => c.price - a.price);
    $('#giftCount').innerHTML = list.length ? `<b>${list.length} pieces</b> within budget · showing the best ${Math.min(6, list.length)}` : '';
    $('#giftGrid').innerHTML = list.length ? list.slice(0, 6).map(card).join('') :
      `<div class="gift-empty">Nothing in this exact range right now. Try raising your budget, or give a <a href="#" style="text-decoration:underline">myGemma gift card</a>.</div>`;
  }
  budget.addEventListener('input', renderGifts);
  $$('#giftSeg button').forEach(b => b.addEventListener('click', () => {
    $$('#giftSeg button').forEach(x => x.classList.toggle('on', x === b)); gcat = b.dataset.c; renderGifts();
  }));
  renderGifts();

  /* ---------- sell calculator ---------- */
  const sr = $('#sellRange');
  const ctaText = { direct: 'Get a free quote', consign: 'Start consigning', trade: 'Start a trade-in' };
  function renderSell() {
    const v = +sr.value;
    sr.style.setProperty('--p', ((v - sr.min) / (sr.max - sr.min) * 100) + '%');
    $('#sellBase').textContent = money(v);
    const vals = { direct: v, consign: v * 1.25, trade: v * 1.10 };
    $$('#sellOpts .sopt').forEach(o => { $('[data-v]', o).textContent = money(vals[o.dataset.k]); });
  }
  $$('#sellOpts .sopt').forEach(o => o.addEventListener('click', () => {
    $$('#sellOpts .sopt').forEach(x => { x.classList.toggle('on', x === o); x.setAttribute('aria-checked', x === o); });
    $('#sellCta').firstChild.textContent = ctaText[o.dataset.k] + ' ';
  }));
  sr.addEventListener('input', renderSell); renderSell();

  /* ---------- auth steps ---------- */
  const steps = $$('#authSteps .astep');
  let si = 0, sTimer;
  const setStep = i => { si = i; steps.forEach((s, k) => s.classList.toggle('on', k === i)); };
  steps.forEach((s, i) => s.addEventListener('click', () => { setStep(i); clearInterval(sTimer); }));
  const authObs = new IntersectionObserver(es => es.forEach(e => {
    clearInterval(sTimer);
    if (e.isIntersecting) sTimer = setInterval(() => setStep((si + 1) % steps.length), 3600);
  }), { threshold: .4 });
  authObs.observe($('#auth'));

  /* ---------- reviews (sample copy — replace with Trustpilot widget) ---------- */
  const RV = [
    ['Exactly as described', 'My Lady Dior arrived the same week, beautifully packed, and the condition was exactly what the photos showed. The certificate was a lovely touch.', 'Buyer', 'Lady Dior'],
    ['Smoothest selling experience', 'Sent photos on Monday, had a quote the next day, and was paid as soon as they received my bag. No haggling, no fees.', 'Seller', 'Chanel Flap'],
    ['Better than buying new', 'Saved over a thousand dollars on my Love bracelet and it looks brand new. The team answered every question by phone.', 'Buyer', 'Cartier Love'],
    ['The showroom is worth the visit', 'Booked a private appointment on Madison Ave and tried four pieces. Zero pressure and very knowledgeable staff.', 'Buyer', 'Van Cleef Alhambra'],
    ['Consignment sold fast', 'Consigned my Birkin and it sold within a few weeks for more than the buyout offer. Clear updates the whole way.', 'Seller', 'Hermès Birkin'],
    ['Trusted them with a big purchase', 'I was nervous buying a Kelly online, but the authentication details and the return policy made it easy. Will be back.', 'Buyer', 'Hermès Kelly']
  ];
  const stars = '<span class="tp-stars">' + '<i><svg><use href="#i-star"/></svg></i>'.repeat(5) + '</span>';
  const rvHtml = RV.map(r => `<article class="rv">${stars}<h4>${r[0]}</h4><p>${r[1]}</p><div class="rv-foot"><span><b>Verified ${r[2]}</b></span><span>${r[3]}</span></div></article>`).join('');
  $('#rvTrack').innerHTML = rvHtml + rvHtml.replace(/<article class="rv"/g, '<article class="rv" aria-hidden="true"');
  // duplicate press logos for a seamless loop
  const pt = $('#pressTrack'); pt.innerHTML += pt.innerHTML.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"');

  /* ---------- FAQ ---------- */
  $$('#faq .qa-item').forEach(it => $('.qa-q', it).addEventListener('click', () => {
    const open = !it.classList.contains('open');
    $$('#faq .qa-item').forEach(x => { x.classList.remove('open'); $('.qa-q', x).setAttribute('aria-expanded', 'false'); });
    if (open) { it.classList.add('open'); $('.qa-q', it).setAttribute('aria-expanded', 'true'); }
  }));

  /* ---------- toast ---------- */
  let tT;
  function toast(msg) {
    const t = $('#toast'); $('span', t).textContent = msg; t.classList.add('on');
    clearTimeout(tT); tT = setTimeout(() => t.classList.remove('on'), 2400);
  }

  /* ---------- wishlist ---------- */
  function updWish() {
    const c = $('#wishCount'); c.textContent = wish.size; c.classList.toggle('on', wish.size > 0);
    localStorage.setItem('mg_wish', JSON.stringify([...wish]));
  }
  updWish();

  /* ---------- cart ---------- */
  let cart = JSON.parse(localStorage.getItem('mg_cart') || '[]').filter(byId);
  let giftWrap = localStorage.getItem('mg_gift') === '1';
  const drawer = $('#drawer'), scrim = $('#scrim');
  let lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    drawer.classList.add('on'); scrim.classList.add('on'); drawer.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden'; window.__lenis && window.__lenis.stop();
    setTimeout(() => $('#closeCart').focus(), 300);
  }
  function closeCart() {
    drawer.classList.remove('on'); scrim.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = ''; window.__lenis && window.__lenis.start();
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  $('#openCart').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeExit(); closeSearch(); } });

  function add(id) {
    const p = byId(id); if (!p) return;
    if (cart.includes(id)) { toast('Already in your bag. Each piece is one of a kind'); openCart(); return; }
    cart.push(id); saveCart(); renderCart();
    const c = $('#cartCount'); c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');
    openCart();
  }
  function remove(id) { cart = cart.filter(x => x !== id); saveCart(); renderCart(); }
  function saveCart() { localStorage.setItem('mg_cart', JSON.stringify(cart)); }

  function upsellsFor() {
    // Context rule: a bag in the bag → suggest jewelry to finish the look; jewelry only → suggest stacking pieces.
    const inCart = cart.map(byId);
    const hasBag = inCart.some(p => p.cat === 'bags');
    let pool = U.concat(P.filter(p => p.cat === 'jewelry' && p.price < 2000));
    pool = pool.filter(p => !cart.includes(p.id));
    if (!hasBag && inCart.length) pool.sort((a, b) => (b.type === 'Bracelets') - (a.type === 'Bracelets'));
    return { list: pool.slice(0, 6), title: hasBag ? 'Finish the look' : inCart.length ? 'Stack it with' : 'Popular gifts under $1,000' };
  }

  function renderCart() {
    const items = cart.map(byId);
    const sub = items.reduce((s, p) => s + p.price, 0);
    const count = items.length;
    const cc = $('#cartCount'); cc.textContent = count; cc.classList.toggle('on', count > 0);
    $('#drCount').textContent = count + (count === 1 ? ' item' : ' items');
    // free shipping progress
    const left = FREE_SHIP - sub, ship = $('#drShip');
    ship.classList.toggle('done', left <= 0);
    $('#shipBar').style.width = Math.min(100, sub / FREE_SHIP * 100) + '%';
    $('#shipMsg').innerHTML = !count ? `<svg width="16" height="16"><use href="#i-truck"/></svg>Free same-day shipping on orders over <b>${money(FREE_SHIP)}</b>`
      : left > 0 ? `<svg width="16" height="16"><use href="#i-truck"/></svg>You're <b>${money(left)}</b> away from free same-day shipping`
      : `<svg width="16" height="16" style="color:var(--green)"><use href="#i-check"/></svg><b>Free same-day shipping unlocked.</b> Order by 2pm ET`;
    $('#perk1').classList.toggle('on', count > 0);
    $('#perk2').classList.toggle('on', left <= 0 && count > 0);

    const body = $('#drBody');
    const ups = upsellsFor();
    const upsHtml = `<div class="ups"><div class="ups-head"><h4>${ups.title}</h4><small>Authenticated · ships together</small></div>
      <div class="ups-rail">${ups.list.map(p => `<div class="up"><img src="${p.img}" alt="${esc(p.brand)} ${esc(p.name)}" loading="lazy"><b>${esc(p.brand)}</b><span>${esc(p.name)}</span><div class="p"><strong>${money(p.price)}</strong><button data-add="${p.id}" aria-label="Add ${esc(p.name)}"><svg width="14" height="14"><use href="#i-plus"/></svg></button></div></div>`).join('')}</div></div>`;

    if (!count) {
      body.innerHTML = `<div class="dr-empty"><svg width="40" height="40"><use href="#i-bag"/></svg><p class="serif">Your bag is empty</p><p>Every piece is one of a kind. When it's gone, it's gone.</p>
        <div class="chips"><a class="chip" href="#arrivals" data-close>New arrivals</a><a class="chip" href="#gifts" data-close>Gift finder</a><a class="chip" href="#price" data-close>Under $500</a></div></div>${upsHtml}`;
      $('#drFoot').style.display = 'none';
    } else {
      body.innerHTML = items.map(p => `<div class="cline"><img src="${p.img}" alt="">
        <div><b>${esc(p.brand)}</b><p class="nm">${esc(p.name)}</p>
        <div class="meta">${p.cond ? `<span>${esc(p.cond)}</span>` : ''}<span>Certificate incl.</span>${save(p) >= 10 ? `<span style="background:#e7f2ec;color:var(--green)">Save ${money(p.retail - p.price)}</span>` : ''}</div>
        <div class="row"><strong>${money(p.price)}</strong><button class="rm" data-rm="${p.id}">Remove</button></div></div></div>`).join('') +
        `<label class="dr-addon"><input type="checkbox" id="giftWrap" ${giftWrap ? 'checked' : ''}><div><b>Make it a gift</b><span>Signature box, ribbon &amp; handwritten note</span></div><strong>Free</strong></label>` + upsHtml;
      $('#drFoot').style.display = '';
      $('#giftWrap').addEventListener('change', e => { giftWrap = e.target.checked; localStorage.setItem('mg_gift', giftWrap ? '1' : '0'); if (giftWrap) toast('Gift wrap added. We\'ll be in touch for your note'); });
    }
    $('#drTotal').textContent = money(sub);
    const savedTotal = items.reduce((s, p) => s + (p.retail && p.retail > p.price ? p.retail - p.price : 0), 0);
    $('#drBnpl').innerHTML = `Or <b>${money(Math.ceil(sub / 12))}/mo</b> for 12 months with Affirm${savedTotal ? ` · you're saving <b style="color:var(--green)">${money(savedTotal)}</b> vs retail` : ''}`;
  }
  renderCart();
  $('#checkoutBtn').addEventListener('click', () => toast('Concept only. Checkout connects to Shopify in the live build'));
  $('.shop-pay').addEventListener('click', () => toast('Concept only. Shop Pay connects in the live build'));

  // global delegation: add / remove / wish / close links
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); add(+a.dataset.add); if (a.closest('.up')) toast('Added to your bag'); return; }
    const r = e.target.closest('[data-rm]');
    if (r) { remove(+r.dataset.rm); return; }
    const w = e.target.closest('[data-wish]');
    if (w) {
      e.preventDefault();
      const id = +w.dataset.wish;
      wish.has(id) ? wish.delete(id) : wish.add(id);
      $$(`[data-wish="${id}"]`).forEach(x => { x.classList.toggle('on', wish.has(id)); x.setAttribute('aria-pressed', wish.has(id)); });
      updWish(); toast(wish.has(id) ? 'Saved. We\'ll tell you if the price drops' : 'Removed from wishlist');
      return;
    }
    if (e.target.closest('[data-close]')) closeCart();
  });

  /* ---------- search ---------- */
  const search = $('#search'), q = $('#q'), res = $('#spRes');
  let act = -1;
  function srow(p) {
    return `<a class="sp-row" href="${p.url}" target="_blank" rel="noopener"><img src="${p.img}" alt=""><div><b>${esc(p.brand)}</b><span>${esc(p.name)}</span></div><i>${money(p.price)}</i></a>`;
  }
  function runSearch() {
    const v = q.value.trim().toLowerCase(); act = -1;
    $('#spDefault').style.display = v ? 'none' : '';
    if (!v) { res.innerHTML = P.slice(0, 4).map(srow).join(''); return; }
    const words = v.split(/\s+/);
    const hits = ALL.filter(p => words.every(w => (p.brand + ' ' + p.name + ' ' + p.type).toLowerCase().includes(w)));
    res.innerHTML = hits.length ? `<p class="sp-label">${hits.length} result${hits.length > 1 ? 's' : ''}</p>` + hits.slice(0, 6).map(srow).join('')
      : `<p class="sp-empty">No exact match in this preview. The live site searches all 1,900+ pieces. Try "Love", "Birkin" or "Tiffany".</p>`;
  }
  function openSearch() { search.classList.add('open'); runSearch(); }
  function closeSearch() { search.classList.remove('open'); }
  q.addEventListener('focus', openSearch);
  q.addEventListener('input', runSearch);
  q.addEventListener('keydown', e => {
    const rows = $$('.sp-row', res); if (!rows.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); act = (act + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length;
      rows.forEach((r, i) => r.classList.toggle('act', i === act));
    } else if (e.key === 'Enter' && act >= 0) { e.preventDefault(); rows[act].click(); }
  });
  document.addEventListener('click', e => { if (!search.contains(e.target)) closeSearch(); });
  addEventListener('keydown', e => {
    if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); }
  });
  $$('[data-q]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation();
    q.value = b.dataset.q;
    if (b.closest('.hero')) { window.scrollTo({ top: 0, behavior: 'smooth' }); }
    q.focus(); openSearch();
  }));

  /* ---------- newsletter + exit intent ---------- */
  $('#newsForm').addEventListener('submit', e => { e.preventDefault(); $('#news').classList.add('done'); localStorage.setItem('mg_sub', '1'); });
  const modal = $('#exitModal');
  function closeExit() { modal.classList.remove('on'); }
  let exitShown = sessionStorage.getItem('mg_exit') || localStorage.getItem('mg_sub');
  document.addEventListener('mouseout', e => {
    if (exitShown || e.relatedTarget || e.clientY > 10 || drawer.classList.contains('on')) return;
    if (scrollY < 600) return; // only after real engagement
    exitShown = 1; sessionStorage.setItem('mg_exit', '1'); modal.classList.add('on');
  });
  $('#exitX').addEventListener('click', closeExit);
  $('#exitNo').addEventListener('click', closeExit);
  modal.addEventListener('click', e => { if (e.target === modal) closeExit(); });
  $('#exitForm').addEventListener('submit', e => { e.preventDefault(); localStorage.setItem('mg_sub', '1'); closeExit(); toast('Your code is on its way to your inbox'); });

  /* ---------- motion (GSAP + Lenis), progressive ---------- */
  function motion() {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis && matchMedia('(pointer:fine)').matches) {
      const lenis = new Lenis({ lerp: .11 });
      window.__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
        const id = a.getAttribute('href'); if (id.length < 2) return;
        const t = $(id); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: -130 });
      }));
    }
    // hero intro
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.from('.hero h1 .line>span', { yPercent: 110, duration: 1.1, stagger: .12 })
      .from('.hero .eyebrow, .hero-sub, .hero-ctas, .hero-proof, .hero-quick', { y: 18, opacity: 0, duration: .8, stagger: .08 }, '-=.7')
      .from('.hero-media>img', { scale: 1.2, duration: 1.6, ease: 'power3.out' }, 0)
      .from('.hero-card', { y: 40, opacity: 0, duration: .9 }, '-=1')
      .from('.hero-cert, .hero-tag', { y: 20, opacity: 0, duration: .7, stagger: .1 }, '-=.7');
    gsap.to('.hero-media>img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    // section reveals
    $$('.sec-head, .pillars, .club, .faq-grid, .rv-head, .sell-grid>div:first-child, .gift-panel').forEach(el => {
      gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
    });
    [['.cats', '.cat'], ['.tiers', '.tier'], ['.bento', '.bx'], ['.ways', '.way']].forEach(([g, c]) => {
      gsap.from(g + ' ' + c, { y: 50, opacity: 0, duration: .9, ease: 'power3.out', stagger: .08, scrollTrigger: { trigger: g, start: 'top 85%' } });
    });
    gsap.from('#rail .card', { x: 60, opacity: 0, duration: .9, stagger: .07, ease: 'power3.out', scrollTrigger: { trigger: '#rail', start: 'top 85%' } });
    gsap.fromTo('#cert', { rotate: -10, y: 60 }, { rotate: -3, y: 0, ease: 'none', scrollTrigger: { trigger: '#auth', start: 'top bottom', end: 'center center', scrub: true } });
    gsap.from('.auth-float', { scale: .8, opacity: 0, duration: .8, stagger: .15, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.auth-visual', start: 'top 75%' } });
    gsap.from('.sell-media img', { clipPath: 'inset(100% 0 0 0)', duration: 1.2, stagger: .12, ease: 'power3.inOut', scrollTrigger: { trigger: '.sell-media', start: 'top 80%' } });
    gsap.from('.sell-stat', { y: 30, opacity: 0, duration: .8, scrollTrigger: { trigger: '.sell-media', start: 'top 60%' } });
    // count-ups
    $$('.club-pts b, .eco b, .sell-stat b').forEach(b => {
      const end = parseFloat(b.textContent), suf = b.textContent.replace(/[\d.]/g, '');
      const o = { v: 0 };
      gsap.to(o, { v: end, duration: 1.4, ease: 'power2.out', scrollTrigger: { trigger: b, start: 'top 90%' }, onUpdate: () => b.textContent = Math.round(o.v) + suf });
    });
  }
  if (document.readyState === 'complete') motion(); else addEventListener('load', motion);
})();
