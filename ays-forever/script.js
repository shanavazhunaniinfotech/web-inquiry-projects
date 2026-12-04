/* ===== AYS Forever — homepage interactions ===== */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const U = (id, w = 700, h = 760) => `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=75`;
  const money = n => '$' + n.toFixed(2);

  /* ---------------- catalogue ---------------- */
  const P = [
    { id: 'knot', name: 'Forever Love Knot Necklace', price: 49.95, was: 79.95, img: '1611085583191-a3b181a88401', alt: '1515562141207-7a88fb7ce338', cats: ['jewelry'], badge: 'Bestseller', rate: 4.9, rev: 1284, opts: 'Message card · 3 finishes', field: 'Name to engrave', who: ['her', 'mom', 'friend'], occ: ['christmas', 'anniversary', 'birthday', 'justbecause'] },
    { id: 'name', name: 'Custom Name Necklace', price: 44.95, was: 69.95, img: '1601821765780-754fa98637c1', alt: '1610694955371-d4a3e0ce4b52', cats: ['jewelry'], badge: 'New', rate: 4.8, rev: 642, opts: 'Any name · 3 finishes', field: 'Name (up to 12 letters)', who: ['her', 'daughter', 'friend', 'mom'], occ: ['birthday', 'christmas', 'justbecause'] },
    { id: 'heart', name: 'Engraved Heart Pendant', price: 54.95, was: 89.95, img: '1588444837495-c6cfeb53f32d', alt: '1599643478518-a784e5dc4c8f', cats: ['jewelry'], rate: 4.9, rev: 418, opts: 'Front & back engraving', field: 'Engraving (name or date)', who: ['her', 'mom', 'grandma'], occ: ['anniversary', 'memorial', 'christmas'] },
    { id: 'daughter', name: 'To My Daughter Interlocking Hearts', price: 49.95, was: 79.95, img: '1599643478518-a784e5dc4c8f', alt: '1611652022419-a9419f74343d', cats: ['jewelry'], badge: 'Gift favorite', rate: 4.9, rev: 377, opts: 'Message card included', field: "Daughter's name", who: ['daughter'], occ: ['birthday', 'christmas', 'justbecause'] },
    { id: 'cuban', name: 'Engraved Cuban Link Bracelet', price: 59.95, was: 94.95, img: '1602173574767-37ac01994b2a', alt: '1576053139778-7e32f2ae3cfd', cats: ['jewelry', 'him'], badge: 'For him', rate: 4.8, rev: 296, opts: 'Inside engraving', field: 'Initials or date', who: ['him'], occ: ['anniversary', 'birthday', 'christmas', 'justbecause'] },
    { id: 'mug', name: 'Personalized Name Mug', price: 24.95, was: 34.95, img: '1514228742587-6b1558fcca3d', cats: ['home', 'him', 'under40'], rate: 4.8, rev: 531, opts: '11oz & 15oz · dishwasher safe', field: 'Name or title (e.g. "Best Mom")', overlay: 'Mom', who: ['mom', 'grandma', 'friend', 'him'], occ: ['birthday', 'christmas', 'justbecause'] },
    { id: 'canvas', name: 'Custom Family Name Canvas', price: 69.95, was: 119.95, img: '1513519245088-0e12902e5a38', cats: ['home'], badge: '-40%', rate: 4.9, rev: 214, opts: '3 sizes · ready to hang', field: 'Family name', who: ['mom', 'grandma', 'her', 'him'], occ: ['christmas', 'anniversary', 'justbecause'] },
    { id: 'birth', name: 'Birthstone Charm Bracelet', price: 39.95, was: 64.95, img: '1611591437281-460bfbe1220a', alt: '1596944924616-7b38e7cfac36', cats: ['jewelry', 'under40'], rate: 4.7, rev: 389, opts: 'Up to 6 birthstones', field: 'Names for each charm', who: ['mom', 'grandma', 'daughter', 'friend'], occ: ['birthday', 'christmas', 'justbecause'] },
    { id: 'orn', name: 'Pet Portrait Ornament', price: 29.95, was: 39.95, img: '1600369671236-e74521d4b6ad', cats: ['home', 'under40'], badge: 'Holiday', rate: 4.9, rev: 702, opts: 'Upload any photo', field: "Pet's name", who: ['pet'], occ: ['christmas', 'memorial', 'birthday'] },
    { id: 'hoops', name: 'Initial Huggie Hoops', price: 34.95, was: 54.95, img: '1617038220319-276d3cfab638', alt: '1617038260897-41a1f14a8ca0', cats: ['jewelry', 'under40'], rate: 4.8, rev: 188, opts: 'A–Z initials · 3 finishes', field: 'Initial', who: ['her', 'daughter', 'friend'], occ: ['birthday', 'justbecause', 'christmas'] },
    { id: 'rings', name: 'Stackable Name Rings', price: 44.95, was: 69.95, img: '1584302179602-e4c3d3fd629d', alt: '1620656798579-1984d9e87df7', cats: ['jewelry'], rate: 4.8, rev: 251, opts: '1–4 rings · sizes 5–10', field: 'Names (comma separated)', who: ['mom', 'her', 'grandma'], occ: ['christmas', 'birthday', 'anniversary'] },
    { id: 'story', name: 'Our Story Photo Canvas', price: 64.95, was: 99.95, img: '1516589178581-6cd7833ae3b2', cats: ['home', 'him'], rate: 4.9, rev: 167, opts: 'Your photo + date', field: 'Names & date', who: ['her', 'him'], occ: ['anniversary', 'memorial', 'christmas'] },
  ];
  const byId = id => P.find(p => p.id === id);

  /* ---------------- product grid ---------------- */
  const grid = $('#grid');
  const heart = '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.7-7 10-7 10z"/></svg>';
  function card(p, i) {
    const off = Math.round((1 - p.price / p.was) * 100);
    return `<article class="pc" style="animation-delay:${i * 60}ms">
      <div class="pc__media">
        ${p.badge ? `<span class="pc__badge ${p.badge.startsWith('-') ? 'pc__badge--rose' : ''}">${p.badge}</span>` : ''}
        <button class="pc__wish" aria-label="Save to wishlist">${heart}</button>
        <img src="${U(p.img)}" alt="${p.name}" loading="lazy">
        ${p.alt ? `<img class="alt" src="${U(p.alt)}" alt="" loading="lazy">` : ''}
        ${p.overlay ? `<span class="pc__overlay" style="left:34%;top:46%;font-size:34px;transform:translate(-50%,-50%)">${p.overlay}</span>` : ''}
      </div>
      <div class="pc__body">
        <span class="pc__rate"><span class="stars">★★★★★</span>${p.rate} (${p.rev.toLocaleString()})</span>
        <h3 class="pc__title"><a href="../product/index.html">${p.name}</a></h3>
        <span class="pc__opts">${p.opts}</span>
        <div class="pc__price">${money(p.price)} <s>${money(p.was)}</s><span class="save">Save ${off}%</span></div>
        <span class="pc__more">Personalize <span>&rarr;</span></span>
      </div>
    </article>`;
  }
  function renderGrid(tab = 'all') {
    const list = (tab === 'all' ? P : P.filter(p => p.cats.includes(tab))).slice(0, 8);
    grid.innerHTML = list.map(card).join('');
  }
  if (grid) {
  renderGrid();
  $('#tabs').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#tabs button').forEach(x => x.classList.toggle('is-on', x === b));
    renderGrid(b.dataset.tab);
  });
  grid.addEventListener('click', e => {
    const w = e.target.closest('.pc__wish');
    if (w) { w.classList.toggle('on'); toast(w.classList.contains('on') ? '♡ Saved to your wishlist' : 'Removed from wishlist'); }
  });
  }

  /* ---------------- hero personalizer ---------------- */
  if ($('#pzInput')) {
  const pzInput = $('#pzInput'), pzText = $('#pzText'), pzSvg = $('.pz__svg');
  const finishNames = { gold: '18k Yellow Gold', rose: 'Rose Gold', silver: 'Polished Silver' };
  const pz = { font: 'f-script', finish: 'gold', shape: 'bar' };
  const shapeFit = { bar: { w: 160, y: 116, k: 1 }, heart: { w: 96, y: 114, k: .78 }, circle: { w: 74, y: 120, k: .7 } };
  function fitText() {
    const len = Math.max(pzText.textContent.length, 1);
    const base = (pz.font === 'f-script' ? 38 : pz.font === 'f-serif' ? 32 : 26) * shapeFit[pz.shape].k;
    const perChar = pz.font === 'f-caps' ? .82 : pz.font === 'f-serif' ? .5 : .45;
    const fs = Math.max(11, Math.min(base, shapeFit[pz.shape].w / (len * perChar)));
    pzText.style.fontSize = fs + 'px';
    pzText.setAttribute('y', shapeFit[pz.shape].y);
  }
  $('#pzShape').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#pzShape button').forEach(x => x.classList.toggle('is-on', x === b));
    pz.shape = b.dataset.shape;
    $$('.pz__svg .shape').forEach(g => g.style.display = g.dataset.shape === pz.shape ? '' : 'none');
    fitText();
  });
  fitText();
  pzInput.addEventListener('input', () => {
    pzText.textContent = pzInput.value || 'Your name';
    $('#pzCount').textContent = `${pzInput.value.length}/12`;
    fitText();
  });
  $('#pzFont').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#pzFont button').forEach(x => x.classList.toggle('is-on', x === b));
    pz.font = b.dataset.font;
    pzText.setAttribute('class', 'pz__engrave ' + pz.font);
    fitText();
  });
  $('#pzFinish').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#pzFinish button').forEach(x => x.classList.toggle('is-on', x === b));
    pz.finish = b.dataset.finish;
    pzSvg.classList.remove('rose', 'silver');
    if (pz.finish !== 'gold') pzSvg.classList.add(pz.finish);
    $('#pzFinishName').textContent = finishNames[pz.finish];
  });
  $('#pzAdd').addEventListener('click', () => {
    const fontName = { 'f-script': 'Script', 'f-serif': 'Classic', 'f-caps': 'Caps' }[pz.font];
    const shapeName = { bar: 'Bar', heart: 'Heart', circle: 'Circle' }[pz.shape];
    addToCart('knot', [['Style', shapeName], ['Engraving', pzInput.value || '(blank)'], ['Font', fontName], ['Finish', finishNames[pz.finish]]]);
  });
  }

  /* ---------------- quick personalize modal ---------------- */
  const qp = $('#qp'); let qpId = null;
  const closeQP = () => { if (qp) { qp.classList.remove('is-on'); qp.setAttribute('aria-hidden', 'true'); } };
  function openQP(id) {
    const p = byId(id); qpId = id;
    $('#qpImg').src = U(p.img, 900, 900); $('#qpImg').alt = p.name;
    $('#qpTitle').textContent = p.name;
    $('#qpRev').textContent = `${p.rate} · ${p.rev.toLocaleString()} reviews`;
    $('#qpPrice').innerHTML = `${money(p.price)}<s>${money(p.was)}</s>`;
    $('#qpLbl').textContent = p.field;
    $('#qpInput').value = ''; $('#qpCard').value = '';
    $('#qpOverlay').textContent = '';
    $('#qpAdd').textContent = `Add to bag · ${money(p.price)}`;
    qp.classList.add('is-on'); qp.setAttribute('aria-hidden', 'false');
    setTimeout(() => $('#qpInput').focus(), 300);
  }
  if (qp) {
  $('#qpInput').addEventListener('input', e => { $('#qpOverlay').textContent = e.target.value; });
  $('#qpAdd').addEventListener('click', () => {
    const v = $('#qpInput').value.trim();
    if (!v) { $('#qpInput').focus(); $('#qpInput').style.borderColor = 'var(--rose)'; toast('Add a name so we can make it theirs ♡'); return; }
    $('#qpInput').style.borderColor = '';
    const lines = [[byId(qpId).field.split(' (')[0], v]];
    const c = $('#qpCard').value; if (c) lines.push(['Card', c.split(' –')[0]]);
    closeQP(); addToCart(qpId, lines);
  });
  }
  document.addEventListener('click', e => {
    const q = e.target.closest('[data-qp]'); if (q && qp) openQP(q.dataset.qp);
    if (e.target.closest('[data-close-qp]')) closeQP();
  });

  /* ---------------- cart ---------------- */
  const FREE = 59, LED = 9.95, PROT = 4.95;
  let cart = [];
  const cartEl = $('#cart'), cartOv = $('#cartOv');
  function openCart() { cartEl.classList.add('is-on'); cartOv.classList.add('is-on'); cartEl.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
  function closeCart() { cartEl.classList.remove('is-on'); cartOv.classList.remove('is-on'); cartEl.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  $$('[data-open-cart]').forEach(b => b.addEventListener('click', openCart));
  document.addEventListener('click', e => { if (e.target.closest('[data-close-cart]')) closeCart(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeQP(); closeDrawer(); } });

  function addToCart(id, lines = [], price, silent) {
    const p = byId(id);
    const key = id + JSON.stringify(lines);
    const ex = cart.find(i => i.key === key);
    if (ex) ex.qty++;
    else cart.push({ key, id, lines, qty: 1, price: price ?? p.price, was: p.was });
    renderCart();
    const c = $('#cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    if (!silent) openCart();
  }

  function upsellList() {
    const inCart = new Set(cart.map(i => i.id));
    const pref = ['mug', 'orn', 'hoops', 'birth', 'heart', 'cuban'];
    return pref.filter(id => !inCart.has(id)).slice(0, 4).map(byId);
  }

  function renderCart() {
    const n = cart.reduce((a, i) => a + i.qty, 0);
    $('#cartCount').textContent = n;
    $('#cartHeadCount').textContent = `(${n})`;
    cartEl.classList.toggle('has-items', n > 0);

    $('#cartItems').innerHTML = cart.map((i, k) => {
      const p = byId(i.id);
      return `<li class="ci">
        <img src="${U(p.img, 200, 230)}" alt="${p.name}">
        <div>
          <div class="ci__t">${p.name}</div>
          <div class="ci__p">${i.lines.map(([a, b]) => `${a}: <b>${b}</b>`).join('<br>')}${i.price < p.price ? '<br><b style="color:#3BAA6B">Bundle price applied</b>' : ''}</div>
          <div class="qty"><button data-q="-1" data-k="${k}" aria-label="Decrease">−</button><span>${i.qty}</span><button data-q="1" data-k="${k}" aria-label="Increase">+</button></div>
        </div>
        <div class="ci__r"><div><b>${money(i.price * i.qty)}</b><s>${money(i.was * i.qty)}</s></div><button class="ci__rm" data-rm="${k}">Remove</button></div>
      </li>`;
    }).join('');

    const items = cart.reduce((a, i) => a + i.price * i.qty, 0);
    const add = (n ? ($('#ledBox').checked ? LED : 0) + ($('#protect').checked ? PROT : 0) : 0);
    const sub = items + add;
    const save = cart.reduce((a, i) => a + (i.was - i.price) * i.qty, 0);
    $('#cartSub').textContent = money(sub);
    $('#cartTotal').textContent = money(sub);
    $('#cartSave').textContent = money(save);
    $('#saveRow').style.display = save > 0 ? '' : 'none';

    const left = FREE - sub;
    const meter = $('.meter');
    $('#shipBar').style.width = Math.min(100, (sub / FREE) * 100) + '%';
    if (left > 0) { $('#shipMsg').innerHTML = `You're <b>${money(left)}</b> away from <b>free shipping</b>`; meter.classList.remove('done'); }
    else { $('#shipMsg').innerHTML = `🎉 You've unlocked <b>free US shipping!</b>`; meter.classList.add('done'); }

    const ups = upsellList();
    $('#upsell').style.display = ups.length ? '' : 'none';
    $('#upsellTrack').innerHTML = ups.map(p => {
      const bp = +(p.price * 0.85).toFixed(2);
      return `<div class="uc"><img src="${U(p.img, 300, 300)}" alt="${p.name}"><div><b>${p.name}</b><span>${money(bp)}<s>${money(p.price)}</s></span><small style="font-size:11px;color:var(--rose);font-weight:700">Bundle &amp; save 15%</small><button data-up-add="${p.id}" data-bp="${bp}">+ Add</button></div></div>`;
    }).join('');
  }

  $('#cartItems').addEventListener('click', e => {
    const q = e.target.closest('[data-q]'), r = e.target.closest('[data-rm]');
    if (q) { const i = cart[+q.dataset.k]; i.qty += +q.dataset.q; if (i.qty < 1) cart.splice(+q.dataset.k, 1); renderCart(); }
    if (r) { cart.splice(+r.dataset.rm, 1); renderCart(); }
  });
  $('#upsellTrack').addEventListener('click', e => {
    const b = e.target.closest('[data-up-add]'); if (!b) return;
    b.textContent = '✓ Added'; b.classList.add('added');
    setTimeout(() => addToCart(b.dataset.upAdd, [['Personalize', 'after checkout']], +b.dataset.bp, true), 350);
    toast('Added to your bag ♡');
  });
  $$('.upsell__nav button').forEach(b => b.addEventListener('click', () => {
    const t = $('#upsellTrack'); t.scrollBy({ left: +b.dataset.up * t.clientWidth * 0.55 });
  }));
  $('#ledBox').addEventListener('change', renderCart);
  $('#protect').addEventListener('change', renderCart);
  $('.cart__note span').addEventListener('click', e => e.target.parentElement.classList.toggle('open'));
  $('#checkout').addEventListener('click', () => toast('Demo: this would continue to Shopify checkout'));
  $$('.express span').forEach(s => s.addEventListener('click', () => toast(`Demo: ${s.textContent} express checkout`)));
  renderCart();

  /* ---------------- gift finder ---------------- */
  if ($('#finderRes')) {
  const ans = [];
  const qs = $$('.fq');
  function showQ(n) {
    qs.forEach((q, i) => q.classList.toggle('is-on', i === n));
    $('#finderBar').style.width = Math.min(100, ((n + 1) / 3) * 100) + '%';
    $('#finderLbl').textContent = n < 3 ? `Step ${n + 1} of 3` : 'Your perfect matches ✦';
  }
  $$('.fq .chips').forEach((c, qi) => c.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', c).forEach(x => x.classList.toggle('is-on', x === b));
    ans[qi] = b.dataset.v;
    setTimeout(() => { if (qi < 2) showQ(qi + 1); else results(); }, 260);
  }));
  function results() {
    const [who, occ, bud] = ans; const max = +bud; const min = max === 60 ? 40 : max === 999 ? 60 : 0;
    const scored = P.map(p => {
      let s = 0;
      if (p.who.includes(who)) s += 5;
      if (p.occ.includes(occ)) s += 3;
      if (p.price <= max && p.price >= min) s += 3; else if (p.price <= max) s += 1;
      return { p, s };
    }).sort((a, b) => b.s - a.s).slice(0, 3);
    $('#finderRes').innerHTML = scored.map(({ p, s }, i) => `<div class="fr" style="animation-delay:${i * 90}ms"><img src="${U(p.img, 400, 400)}" alt="${p.name}"><div><span class="fr__match">${Math.min(99, 70 + s * 2)}% match</span><b>${p.name}</b><span>${money(p.price)}</span><button class="btn btn--dark" data-qp="${p.id}">Personalize</button></div></div>`).join('');
    showQ(3);
  }
  $('#finderReset').addEventListener('click', () => { ans.length = 0; $$('.fq .chips button').forEach(b => b.classList.remove('is-on')); showQ(0); });
  }

  /* ---------------- hero extras ---------------- */
  /* hero slider */
  if ($('.hs__slide')) {
  const hs = $('#hero'), slides = $$('.hs__slide'), dots = $$('.hs__nav button');
  const DUR = 7000; let cur = 0, timer;
  hs.style.setProperty('--dur', DUR / 1000 + 's');
  function go(n) {
    cur = (n + slides.length) % slides.length;
    slides.forEach((sl, k) => { sl.classList.toggle('is-on', k === cur); sl.setAttribute('aria-hidden', k !== cur); });
    dots.forEach((d, k) => { d.classList.remove('is-on'); if (k === cur) { void d.offsetWidth; d.classList.add('is-on'); } });
    restart();
  }
  function restart() { clearTimeout(timer); if (!hs.classList.contains('paused')) timer = setTimeout(() => go(cur + 1), DUR); }
  dots.forEach(d => d.addEventListener('click', () => go(+d.dataset.go)));
  // pause on hover (desktop) so people can read and click
  hs.addEventListener('mouseenter', () => { hs.classList.add('paused'); clearTimeout(timer); });
  hs.addEventListener('mouseleave', () => { hs.classList.remove('paused'); go(cur); });
  // swipe on touch
  let tx = null;
  hs.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  hs.addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); tx = null; });
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(timer); else restart(); });
  go(0);
  const sales = [
    ['Emma from Austin, TX', 'personalized a Heart Pendant', 'heart', '2 minutes ago'],
    ['James from Denver, CO', 'engraved a Cuban Link Bracelet', 'cuban', '5 minutes ago'],
    ['Olivia from Tampa, FL', 'personalized a Love Knot', 'knot', '8 minutes ago'],
    ['Sarah from Columbus, OH', 'made a Pet Portrait Ornament', 'orn', '11 minutes ago'],
  ];
  let si = 0; const sold = $('#sold');
  if (sold) setInterval(() => {
    sold.classList.add('out');
    setTimeout(() => {
      si = (si + 1) % sales.length; const [w, what, id, t] = sales[si];
      $('#soldWho').textContent = w; $('#soldWhat').textContent = what; $('#soldWhen').textContent = t;
      $('#soldImg').src = U(byId(id).img, 100, 100);
      sold.classList.remove('out');
    }, 450);
  }, 5200);
  }

  /* ---------------- countdown ---------------- */
  const deadline = new Date('2026-12-15T23:59:59');
  const pad = n => String(n).padStart(2, '0');
  function tick() {
    let ms = Math.max(0, deadline - new Date());
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
    const set = (k, v) => { const el = $(`[data-cd="${k}"]`); if (el) el.textContent = pad(v); };
    set('d', d); set('h', h); set('m', m); set('s', s);
    $$('.js-countdown-short').forEach(el => el.textContent = ms ? `${d}d ${pad(h)}h ${pad(m)}m left` : 'last chance');
  }
  tick(); setInterval(tick, 1000);

  /* ---------------- announcement rotation ---------------- */
  const msgs = $$('.announce__msg'); let ai = 0, at;
  const ann = n => { msgs[ai].classList.remove('is-on'); ai = (n + msgs.length) % msgs.length; msgs[ai].classList.add('is-on'); clearInterval(at); at = setInterval(() => ann(ai + 1), 4500); };
  $$('[data-ann]').forEach(b => b.addEventListener('click', () => ann(ai + +b.dataset.ann)));
  ann(0);

  /* ---------------- header / drawer / search ---------------- */
  const hdr = $('#hdr'), sticky = $('#stickyCta'), heroEl = $('#hero');
  addEventListener('scroll', () => {
    hdr.classList.toggle('is-scrolled', scrollY > 10);
    if (!sticky || !heroEl) return;
    const past = scrollY > heroEl.offsetHeight * 0.85;
    const nearEnd = innerHeight + scrollY > document.body.scrollHeight - 500;
    sticky.classList.toggle('is-on', past && !nearEnd);
  }, { passive: true });
  const drawer = $('#drawer');
  const closeDrawer = () => { drawer.classList.remove('is-on'); drawer.setAttribute('aria-hidden', 'true'); };
  $('#burger').addEventListener('click', () => { drawer.classList.add('is-on'); drawer.setAttribute('aria-hidden', 'false'); });
  $$('[data-close-drawer]').forEach(b => b.addEventListener('click', closeDrawer));
  $('#searchBtn').addEventListener('click', () => { $('#search').classList.toggle('is-on'); setTimeout(() => $('#search input').focus(), 200); });

  /* ---------------- reveal + counters ---------------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  $$('.reveal').forEach(el => io.observe(el));
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; co.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, dec = +(el.dataset.dec || 0), t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1600), v = to * (1 - Math.pow(1 - k, 3)); el.textContent = dec ? v.toFixed(dec) : Math.round(v).toLocaleString() + (to > 1000 ? '+' : ''); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .5 });
  $$('[data-count]').forEach(el => co.observe(el));

  /* ---------------- magnetic CTA ---------------- */
  if (matchMedia('(hover:hover)').matches) $$('.magnetic').forEach(b => {
    b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
    b.addEventListener('mouseleave', () => b.style.transform = '');
  });

  /* ---------------- newsletter ---------------- */
  if ($('#newsForm')) $('#newsForm').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('🎉 Welcome! Your code AYS10 is on its way'); });

  /* ---------------- toast ---------------- */
  let tt;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2400); }

  /* shared API for other pages (product/index.html) */
  window.AYS = { P, byId, U, money, addToCart, openCart, toast };
})();
