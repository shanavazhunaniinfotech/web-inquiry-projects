(() => {
  'use strict';
  const fix = p => Object.assign({}, p, { img: '../' + p.img, img2: p.img2 ? '../' + p.img2 : null });
  const P = (window.GEMMA_PRODUCTS || []).map(fix);
  const U = (window.GEMMA_UPSELLS || []).map(fix);
  const ALL = P.concat(U);
  const byId = id => ALL.find(p => p.id === id);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => '$' + Math.round(n).toLocaleString('en-US');
  const save = p => p.retail && p.retail > p.price ? Math.round((1 - p.price / p.retail) * 100) : 0;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FREE = 1000;
  const finePointer = matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* design notes */
  const nt = $('#notesToggle');
  const setNotes = on => { document.body.classList.toggle('notes', on); nt.setAttribute('aria-pressed', on); window.ScrollTrigger && setTimeout(() => ScrollTrigger.refresh(), 60); };
  nt.addEventListener('click', () => setNotes(!document.body.classList.contains('notes')));
  if (/notes/.test(location.search + location.hash)) setNotes(true);

  /* ticker: duplicate + live cut-off */
  const tt = $('#tickerTrack'); tt.innerHTML += tt.innerHTML;
  function cutoff() {
    const n = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }));
    const c = new Date(n); c.setHours(14, 0, 0, 0);
    const wd = n.getDay() >= 1 && n.getDay() <= 5;
    let txt;
    if (wd && n < c) { const ms = c - n; txt = `Order in ${Math.floor(ms / 36e5)}h ${Math.floor(ms % 36e5 / 6e4)}m for same-day shipping`; }
    else txt = 'Order now, it ships next business morning';
    $$('.cutTick').forEach(b => b.textContent = txt);
  }
  cutoff(); setInterval(cutoff, 30000);

  /* nav */
  const nav = $('#nav'), mbar = $('#mbar');
  addEventListener('scroll', () => { nav.classList.toggle('scrolled', scrollY > 30); mbar.classList.toggle('on', scrollY > 800); }, { passive: true });
  const burger = $('#burger');
  burger.addEventListener('click', () => { const on = nav.classList.toggle('menu'); burger.setAttribute('aria-expanded', on); });
  $$('#mmenu a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('menu'); burger.setAttribute('aria-expanded', 'false'); }));

  /* wishlist */
  const wish = new Set(JSON.parse(localStorage.getItem('mg2_wish') || '[]'));
  const updWish = () => { const c = $('#wishCount'); c.textContent = wish.size; c.classList.toggle('on', wish.size > 0); localStorage.setItem('mg2_wish', JSON.stringify([...wish])); };
  updWish();
  const heart = id => `<button class="wish ${wish.has(id) ? 'on' : ''}" data-wish="${id}" aria-pressed="${wish.has(id)}" aria-label="Save to wishlist"><svg width="18" height="18"><use href="#i-heart"/></svg></button>`;

  /* hero command bar */
  const cmd = $('#cmd'), glider = $('.cmd-glider'), tabs = $$('.cmd-tabs button');
  function setMode(btn) {
    tabs.forEach(t => { t.classList.toggle('on', t === btn); t.setAttribute('aria-selected', t === btn); });
    glider.style.width = btn.offsetWidth + 'px'; glider.style.transform = `translateX(${btn.offsetLeft - 4}px)`;
    const sell = btn.dataset.mode === 'sell';
    $('#cmdShop').hidden = sell; $('#cmdSell').hidden = !sell; $('#cmdPop').classList.remove('on');
  }
  tabs.forEach(t => t.addEventListener('click', () => setMode(t)));
  requestAnimationFrame(() => setMode(tabs[0]));
  addEventListener('resize', () => setMode($('.cmd-tabs button.on')));
  const srow = p => `<a class="srow" href="${p.url}" target="_blank" rel="noopener"><img src="${p.img}" alt=""><div><b>${esc(p.brand)}</b><span>${esc(p.name)}</span></div><i>${money(p.price)}</i></a>`;
  const find = v => { const w = v.toLowerCase().split(/\s+/).filter(Boolean); return ALL.filter(p => w.every(x => (p.brand + ' ' + p.name + ' ' + p.type).toLowerCase().includes(x))); };
  const resHtml = v => { if (!v) return P.slice(0, 4).map(srow).join(''); const h = find(v); return h.length ? h.slice(0, 6).map(srow).join('') : `<p class="sempty">No exact match in this preview. The live site searches all 1,200+ available pieces.</p>`; };
  const q = $('#q'), pop = $('#cmdPop');
  q.addEventListener('focus', () => { pop.innerHTML = resHtml(q.value.trim()); pop.classList.add('on'); });
  q.addEventListener('input', () => { pop.innerHTML = resHtml(q.value.trim()); pop.classList.add('on'); });
  document.addEventListener('click', e => { if (!cmd.contains(e.target)) pop.classList.remove('on'); });
  $('#cmdShop').addEventListener('submit', e => { e.preventDefault(); const r = $('.srow', pop); r ? r.click() : q.focus(); });
  $('#cmdSell').addEventListener('submit', e => { e.preventDefault(); toast(`Quote form for your ${$('#sb').value} ${$('#st').value.toLowerCase()} opens here in the live build`); });
  $$('.hc').forEach(b => b.addEventListener('click', () => { setMode(tabs[0]); q.value = b.dataset.q; q.focus(); pop.innerHTML = resHtml(q.value); pop.classList.add('on'); }));

  /* search overlay */
  const sov = $('#sov'), sq = $('#sq');
  const openS = () => { sov.classList.add('on'); $('#sovRes').innerHTML = resHtml(''); setTimeout(() => sq.focus(), 100); window.__lenis && window.__lenis.stop(); };
  const closeS = () => { sov.classList.remove('on'); window.__lenis && window.__lenis.start(); };
  $('#openSearch').addEventListener('click', openS);
  $('#sovX').addEventListener('click', closeS);
  sq.addEventListener('input', () => $('#sovRes').innerHTML = resHtml(sq.value.trim()));
  $$('.sov-chips button').forEach(b => b.addEventListener('click', () => { sq.value = b.dataset.q; $('#sovRes').innerHTML = resHtml(b.dataset.q); }));
  addEventListener('keydown', e => { if (e.key === '/' && !/input|select|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openS(); } });

  /* just-in strip */
  const ji = P.slice(0, 12).map(p => `<div class="ji" data-add="${p.id}" role="button" tabindex="0" aria-label="Add ${esc(p.brand)} ${esc(p.name)} to bag"><img src="${p.img}" alt="" loading="lazy"><div><b>${esc(p.brand)}</b><span>${esc(p.name)}</span><i>${money(p.price)}</i>${p.retail ? `<s>${money(p.retail)}</s>` : ''}</div><span class="add"><svg width="16" height="16"><use href="#i-plus"/></svg></span></div>`).join('');
  $('#justinTrack').innerHTML = ji + ji.replace(/tabindex="0"/g, 'tabindex="-1" aria-hidden="true"');
  const pt = $('#pressTrack'); pt.innerHTML += pt.innerHTML.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"');

  /* category accordion */
  const acc = $$('.acc-p');
  acc.forEach(p => {
    const on = () => acc.forEach(x => x.classList.toggle('on', x === p));
    p.addEventListener('mouseenter', () => finePointer && on());
    p.addEventListener('focus', on);
    p.addEventListener('click', e => { if (!p.classList.contains('on')) { e.preventDefault(); on(); } });
  });

  /* arrivals: featured + grid */
  const filt = { all: () => true, bags: p => p.cat === 'bags', jewelry: p => p.cat === 'jewelry', u2000: p => p.price < 2000 };
  let list = P, featId = P[0].id;
  function renderFeat(p) {
    const s = save(p);
    $('#feat').innerHTML = `<div class="feat-media">
        <div class="badge">${s >= 10 ? `<span class="dk">Save ${s}%</span>` : ''}<span>1 of 1</span>${p.cond ? `<span>${esc(p.cond)}</span>` : ''}</div>
        <div class="feat-wish">${heart(p.id)}</div>
        <img id="featImg" src="${p.img}" alt="${esc(p.brand)} ${esc(p.name)}">
        ${p.img2 ? `<div class="thumbs"><button class="on" data-src="${p.img}" aria-label="Photo 1"><img src="${p.img}" alt=""></button><button data-src="${p.img2}" aria-label="Photo 2"><img src="${p.img2}" alt=""></button></div>` : ''}
      </div>
      <div class="feat-b">
        <span class="br">${esc(p.brand)}</span>
        <h3>${esc(p.name)}</h3>
        <div class="feat-p"><b>${money(p.price)}</b>${p.retail ? `<s>Est. retail ${money(p.retail)}</s>` : ''}${s >= 10 ? `<em>You save ${money(p.retail - p.price)}</em>` : ''}</div>
        <p class="feat-bn">or <b>${money(Math.ceil(p.price / 12))}/mo</b> for 12 months with Affirm · 0% APR available</p>
        <div class="feat-meta"><span><svg width="15" height="15"><use href="#i-shield"/></svg>Certificate included</span><span><svg width="15" height="15"><use href="#i-truck"/></svg>Ships same day</span><span><svg width="15" height="15"><use href="#i-return"/></svg>14-day returns</span></div>
      </div>
      <div class="feat-ctas"><button class="btn btn-ink" data-add="${p.id}">Add to bag <svg width="18" height="18"><use href="#i-arrow"/></svg></button><a class="btn btn-line" href="${p.url}" target="_blank" rel="noopener">Details</a></div>`;
    $$('#feat .thumbs button').forEach(b => b.addEventListener('click', () => {
      $$('#feat .thumbs button').forEach(x => x.classList.toggle('on', x === b)); $('#featImg').src = b.dataset.src;
    }));
  }
  function renderGrid() {
    $('#arrGrid').innerHTML = list.slice(0, 6).map(p => `<article class="pc ${p.id === featId ? 'sel' : ''}" data-feat="${p.id}" tabindex="0" aria-label="Show ${esc(p.brand)} ${esc(p.name)}">
      <div class="pc-m">${save(p) >= 10 ? `<span class="pc-sv">−${save(p)}%</span>` : ''}<img src="${p.img}" alt="${esc(p.brand)} ${esc(p.name)}" loading="lazy"><button class="pc-add" data-add="${p.id}" aria-label="Quick add ${esc(p.name)}"><svg width="16" height="16"><use href="#i-plus"/></svg></button></div>
      <div class="pc-b"><b>${esc(p.brand)}</b><p>${esc(p.name)}</p><div class="pr">${money(p.price)}${p.retail ? `<s>${money(p.retail)}</s>` : ''}</div></div></article>`).join('');
  }
  function setFeat(id, scroll) {
    featId = id; renderFeat(byId(id)); $$('#arrGrid .pc').forEach(x => x.classList.toggle('sel', +x.dataset.feat === id));
    if (window.gsap) gsap.from('#feat .feat-media img, #feat .feat-b', { opacity: 0, y: 14, duration: .5, stagger: .06, ease: 'power3.out' });
    if (scroll && innerWidth < 1100) $('#feat').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $$('#arrPills button').forEach(b => b.addEventListener('click', () => {
    $$('#arrPills button').forEach(x => x.classList.toggle('on', x === b));
    list = P.filter(filt[b.dataset.f]); renderGrid(); setFeat(list[0].id);
  }));
  $('#arrGrid').addEventListener('click', e => { if (e.target.closest('[data-add]')) return; const c = e.target.closest('[data-feat]'); if (c) setFeat(+c.dataset.feat, true); });
  $('#arrGrid').addEventListener('keydown', e => { const c = e.target.closest('[data-feat]'); if (c && e.key === 'Enter') setFeat(+c.dataset.feat, true); });
  renderGrid(); renderFeat(P[0]);

  /* auth steps */
  const steps = $$('.as'), spots = $$('.hs');
  function setStep(i) {
    steps.forEach((s, k) => s.classList.toggle('on', k === i));
    spots.forEach((h, k) => { h.classList.toggle('on', k === i); h.classList.toggle('done', k < i); });
    $('#authCert').classList.toggle('on', i === steps.length - 1);
  }
  steps.forEach((s, i) => s.addEventListener('click', () => setStep(i)));
  setStep(0);

  /* price list follow image */
  const follow = $('#follow'), fimg = $('img', follow);
  $$('#plist a').forEach(a => {
    const min = +a.dataset.min, max = +a.dataset.max;
    const pool = ALL.filter(p => p.price >= min && p.price < max);
    let k = 0;
    a.addEventListener('mouseenter', () => { if (!finePointer || !pool.length) return; fimg.src = pool[k++ % pool.length].img; follow.classList.add('on'); });
    a.addEventListener('mouseleave', () => follow.classList.remove('on'));
  });
  let fx = 0, fy = 0, tx = 0, ty = 0;
  addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  (function loop() { fx += (tx - fx) * .15; fy += (ty - fy) * .15; follow.style.left = fx + 'px'; follow.style.top = fy + 'px'; requestAnimationFrame(loop); })();

  /* gift concierge */
  let gb = 2500, gc = 'all';
  function renderGift() {
    const l = ALL.filter(p => p.price <= gb && (gc === 'all' || p.cat === gc)).sort((a, b) => b.price - a.price);
    $('#giftGrid').innerHTML = l.length ? l.slice(0, 6).map(p => `<article class="pc" tabindex="0"><div class="pc-m">${save(p) >= 10 ? `<span class="pc-sv">−${save(p)}%</span>` : ''}<img src="${p.img}" alt="${esc(p.brand)} ${esc(p.name)}" loading="lazy"><button class="pc-add" data-add="${p.id}" aria-label="Add ${esc(p.name)}"><svg width="16" height="16"><use href="#i-plus"/></svg></button></div><div class="pc-b"><b>${esc(p.brand)}</b><p>${esc(p.name)}</p><div class="pr">${money(p.price)}${p.retail ? `<s>${money(p.retail)}</s>` : ''}</div></div></article>`).join('')
      : `<div class="gift-empty">Nothing in this exact range right now. Try another budget, or give a myGemma gift card.</div>`;
    $('#giftCount').textContent = l.length ? `${l.length} authenticated gift${l.length > 1 ? 's' : ''} match. Showing the top ${Math.min(6, l.length)}.` : '';
  }
  const chipGroup = (sel, fn) => $$(sel + ' button').forEach(b => b.addEventListener('click', () => { $$(sel + ' button').forEach(x => x.classList.toggle('on', x === b)); fn(b); renderGift(); }));
  chipGroup('#gBudget', b => gb = +b.dataset.b);
  chipGroup('#gCat', b => gc = b.dataset.c);
  renderGift();

  /* sell bars */
  const sr = $('#sellRange'), bars = $$('.bar-o');
  function renderSell() {
    const v = +sr.value;
    sr.style.setProperty('--p', ((v - sr.min) / (sr.max - sr.min) * 100) + '%');
    $('#sellBase').textContent = money(v);
    bars.forEach(b => { const m = +b.dataset.m; $('[data-v]', b).textContent = money(v * m); $('.bar-col i', b).style.height = (m / 1.25 * 100) + '%'; });
  }
  bars.forEach(b => b.addEventListener('click', () => {
    bars.forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); });
    $('#sellCta').firstChild.textContent = b.dataset.cta + ' ';
  }));
  sr.addEventListener('input', renderSell); renderSell();
  $('#sellCta').firstChild.textContent = $('.bar-o.on').dataset.cta + ' ';

  /* reviews */
  const RV = [
    ['My Lady Dior arrived the same week, beautifully packed, and exactly the condition the photos showed.', 'Verified buyer', 'Lady Dior'],
    ['Sent photos on Monday, had a quote the next day, and was paid as soon as they received my bag. No fees, no haggling.', 'Verified seller', 'Chanel Flap'],
    ['I saved over a thousand dollars on my Love bracelet and it looks brand new. The team answered every question by phone.', 'Verified buyer', 'Cartier Love'],
    ['A private appointment on Madison Ave: four pieces, zero pressure, and genuinely knowledgeable people.', 'Verified buyer', 'Van Cleef Alhambra'],
    ['Consigned my Birkin and it sold within weeks, for more than the buyout offer. Clear updates the whole way.', 'Verified seller', 'Hermès Birkin'],
    ['I was nervous buying a Kelly online. The authentication details and return policy made it easy.', 'Verified buyer', 'Hermès Kelly']
  ];
  let ri = 0, rT;
  const rq = $('#rvQ');
  function showRv(i) {
    ri = (i + RV.length) % RV.length;
    rq.classList.add('out');
    setTimeout(() => {
      $('blockquote', rq).textContent = RV[ri][0];
      $('figcaption', rq).innerHTML = `<b>${RV[ri][1]}</b> · ${RV[ri][2]} · ★★★★★`;
      $('#rvIdx').textContent = String(ri + 1).padStart(2, '0') + ' / ' + String(RV.length).padStart(2, '0');
      rq.classList.remove('out');
    }, 280);
  }
  const autoRv = () => { clearInterval(rT); rT = setInterval(() => showRv(ri + 1), 6500); };
  $('#rvPrev').addEventListener('click', () => { showRv(ri - 1); autoRv(); });
  $('#rvNext').addEventListener('click', () => { showRv(ri + 1); autoRv(); });
  showRv(0); autoRv();

  /* FAQ: one open at a time */
  $$('#faq details').forEach(d => d.addEventListener('toggle', () => { if (d.open) $$('#faq details').forEach(x => x !== d && (x.open = false)); }));

  /* newsletter */
  $('#newsForm').addEventListener('submit', e => { e.preventDefault(); $('#news').classList.add('done'); });

  /* toast */
  let tT;
  function toast(m) { const t = $('#toast'); $('span', t).textContent = m; t.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('on'), 2600); }

  /* cart */
  let cart = JSON.parse(localStorage.getItem('mg2_cart') || '[]').filter(byId);
  let gift = false;
  const cartEl = $('#cart'), scrim = $('#scrim');
  let lastF;
  function openCart() { lastF = document.activeElement; cartEl.classList.add('on'); scrim.classList.add('on'); cartEl.setAttribute('aria-hidden', 'false'); document.documentElement.style.overflow = 'hidden'; window.__lenis && window.__lenis.stop(); setTimeout(() => $('#closeCart').focus(), 300); }
  function closeCart() { cartEl.classList.remove('on'); scrim.classList.remove('on'); cartEl.setAttribute('aria-hidden', 'true'); document.documentElement.style.overflow = ''; window.__lenis && window.__lenis.start(); lastF && lastF.focus && lastF.focus(); }
  $('#openCart').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeS(); pop.classList.remove('on'); } });

  function add(id) {
    if (!byId(id)) return;
    if (cart.includes(id)) { toast('Already in your bag. Each piece is one of a kind'); openCart(); return; }
    cart.push(id); localStorage.setItem('mg2_cart', JSON.stringify(cart)); renderCart();
    const c = $('#cartCount'); c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');
    openCart();
  }
  function ups() {
    const items = cart.map(byId), hasBag = items.some(p => p.cat === 'bags');
    const pool = U.concat(P.filter(p => p.cat === 'jewelry' && p.price < 2000)).filter(p => !cart.includes(p.id));
    return { t: hasBag ? 'Pairs beautifully with' : items.length ? 'Complete the stack' : 'Loved gifts under $1,000', l: pool.slice(0, 4) };
  }
  function renderCart() {
    const items = cart.map(byId), sub = items.reduce((s, p) => s + p.price, 0), n = items.length;
    const cc = $('#cartCount'); cc.textContent = n; cc.classList.toggle('on', n > 0);
    $('#cCount').textContent = `(${n})`;
    const pct = Math.min(1, sub / FREE), left = FREE - sub;
    $('#ringP').style.strokeDashoffset = 119.4 * (1 - pct);
    $('#ring').classList.toggle('done', n && left <= 0);
    $('#shipMsg').innerHTML = !n ? 'Free same-day shipping on $1,000+' : left > 0 ? `<b>${money(left)}</b> away from free same-day shipping` : '<b>Free same-day shipping unlocked</b> ✓';
    const u = ups();
    const upsH = `<div class="c-ups"><h4>${u.t}<small>Authenticated · ships together</small></h4>${u.l.map(p => `<div class="cu"><img src="${p.img}" alt=""><div><b>${esc(p.brand)}</b><p>${esc(p.name)}</p><span class="pp">${money(p.price)}</span></div><button data-add="${p.id}">Add</button></div>`).join('')}</div>`;
    if (!n) {
      $('#cBody').innerHTML = `<div class="c-empty"><svg width="36" height="36"><use href="#i-bag"/></svg><h4>Your bag is empty</h4><p>Every piece is one of a kind. When it's gone, it's gone.</p></div>${upsH}`;
      $('#cFoot').style.display = 'none';
    } else {
      $('#cBody').innerHTML = items.map(p => `<div class="ci"><img src="${p.img}" alt=""><div><b>${esc(p.brand)}</b><p>${esc(p.name)}</p><div class="r"><span><strong>${money(p.price)}</strong>${save(p) >= 10 ? `<small>−${save(p)}% vs retail</small>` : ''}</span><button class="rm" data-rm="${p.id}">Remove</button></div></div></div>`).join('')
        + `<label class="c-gift"><input type="checkbox" id="cg" ${gift ? 'checked' : ''}><span>Make it a gift<small>Signature box, ribbon &amp; handwritten note</small></span><b>Free</b></label>` + upsH;
      $('#cFoot').style.display = '';
      $('#cg').addEventListener('change', e => { gift = e.target.checked; });
    }
    $('#cTotal').textContent = money(sub);
    const sv = items.reduce((s, p) => s + (p.retail && p.retail > p.price ? p.retail - p.price : 0), 0);
    $('#cSave').innerHTML = `or <b>${money(Math.ceil(sub / 12))}/mo</b> with Affirm${sv ? ` · <span class="g">saving ${money(sv)} vs retail</span>` : ''}`;
  }
  renderCart();
  $('#checkoutBtn').addEventListener('click', () => toast('Concept only. Checkout connects to Shopify in the live build'));
  $('.shoppay').addEventListener('click', () => toast('Concept only. Shop Pay connects in the live build'));

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); e.stopPropagation(); add(+a.dataset.add); if (a.closest('.cu')) toast('Added to your bag'); return; }
    const r = e.target.closest('[data-rm]');
    if (r) { cart = cart.filter(x => x !== +r.dataset.rm); localStorage.setItem('mg2_cart', JSON.stringify(cart)); renderCart(); return; }
    const w = e.target.closest('[data-wish]');
    if (w) { e.preventDefault(); const id = +w.dataset.wish; wish.has(id) ? wish.delete(id) : wish.add(id); $$(`[data-wish="${id}"]`).forEach(x => { x.classList.toggle('on', wish.has(id)); x.setAttribute('aria-pressed', wish.has(id)); }); updWish(); toast(wish.has(id) ? 'Saved. We\'ll tell you if the price drops' : 'Removed from wishlist'); }
  }, true);
  $('#justinTrack').addEventListener('keydown', e => { const j = e.target.closest('.ji'); if (j && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); add(+j.dataset.add); } });

  /* motion */
  function motion() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis && finePointer) {
      const lenis = new Lenis({ lerp: .1 }); window.__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'); if (h.length < 2) return; const t = $(h); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -90 }); } }));
    }
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero .kicker', { y: 16, opacity: 0, duration: 1 })
      .from('.hero-h .w', { yPercent: 60, opacity: 0, duration: 1.3, stagger: .08 }, '-=.8')
      .from('.hero-h .pic', { scale: 0, duration: 1.2, stagger: .15 }, '-=1.1')
      .from('.hero-sub, .cmd, .hero-chips, .hero-trust', { y: 24, opacity: 0, duration: 1, stagger: .08 }, '-=.9')
      .from('.justin', { opacity: 0, duration: 1 }, '-=.6');
    // stats count
    $$('.st b').forEach(b => {
      const end = +b.dataset.count, dec = +(b.dataset.dec || 0), pre = b.dataset.pre || '', suf = b.dataset.suf || '';
      if (!end) return;
      const o = { v: 0 };
      gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: b, start: 'top 88%' }, onUpdate: () => b.textContent = pre + o.v.toFixed(dec) + suf });
    });
    // reveals
    $$('.head, .stats-in, .acc, .feat, .plist li, .gift-box, .rv-in, .bento .bt, .faq-grid, .news-h').forEach(el =>
      gsap.from(el, { y: 50, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
    gsap.from('#arrGrid .pc', { y: 40, opacity: 0, duration: 1, stagger: .07, ease: 'expo.out', scrollTrigger: { trigger: '#arrGrid', start: 'top 85%' } });
    gsap.from('.bar-col i', { scaleY: 0, transformOrigin: 'bottom', duration: 1.2, stagger: .12, ease: 'expo.out', scrollTrigger: { trigger: '.bars', start: 'top 75%' } });
    gsap.from('.ftr-mark', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.ftr-mark', start: 'top 95%' } });

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1101px)', () => {
      // pinned authentication: steps advance with scroll
      ScrollTrigger.create({ trigger: '#auth', start: 'top top+=60', end: '+=1600', pin: true, onUpdate: s => setStep(Math.min(steps.length - 1, Math.floor(s.progress * steps.length))) });
      // horizontal icons gallery
      const tr = $('#iconsTrack');
      const dist = () => tr.scrollWidth - innerWidth + 80;
      gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#icons', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .6, invalidateOnRefresh: true } });
      gsap.to('.hero-h .pic img', { scale: 1.25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    });
    mm.add('(max-width: 1100px)', () => {
      steps.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: 'top 65%', end: 'bottom 35%', onEnter: () => setStep(i), onEnterBack: () => setStep(i) }));
    });
  }
  if (document.readyState === 'complete') motion(); else addEventListener('load', motion);
})();
