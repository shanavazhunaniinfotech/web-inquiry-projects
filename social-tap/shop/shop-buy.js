/* Social Tap · customer pages: buying (brief §06–§08, §11)
   creator shoppable page · product · checkout · order status · creator "My picks" · help with an order */
(function () {
  'use strict';
  const S = window.SHOP;
  const { $, $$, IMG, esc, gbp, money, NOW, dt, dLong, addH, SELLERS, CREATORS, PRODUCTS, CODES, linkCode, store, qs, toast, modal, closeModal, field, sumRows, emailLink } = S;
  const main = () => $('main');
  const img = (p, i = 0) => IMG + p.imgs[i];

  // the Halo service and Grind class shown on creators' pages, with any change the business saved in its catalogue
  const se = S.catEdit('S-01'), ee = S.catEdit('E-01'), sd = /£([\d.]+) deposit/.exec(se.stock || '');
  const SVC = { name: (se.name || 'Cut & colour').replace(/ \(.*\)$/, ''), price: se.price != null ? se.price : 65, dep: se.stock ? (sd ? +sd[1] : 0) : 15 };
  const EVT = { name: ee.name || 'Latte art masterclass', price: ee.price != null ? ee.price : 35 };

  /* ---------- shared: basket lines → prices ---------- */
  // items: [{p, opt, q}]; code applies only to the seller it belongs to
  function price(items, codeStr, method) {
    const sub = items.reduce((a, l) => a + (l.pr != null ? l.pr : PRODUCTS[l.p].price) * l.q, 0);   // pr = the price when the order was placed
    const code = codeStr ? CODES[codeStr] : null;
    const seller = PRODUCTS[items[0].p].seller;
    const ok = code && code.seller === seller && sub > 0;
    const disc = ok ? Math.round(sub * code.pct) / 100 : 0;
    const del = method === 'express' ? 4.95 : 0;
    return { sub, disc, del, total: sub - disc + del, code: ok ? code.code : '', seller };
  }
  const parseItems = s => (s || '').split('|').filter(Boolean).map(x => { const [p, opt, q] = x.split('~'); return { p, opt: opt || '', q: Math.max(1, Math.floor(+q) || 1) }; }).filter(l => Object.prototype.hasOwnProperty.call(PRODUCTS, l.p));
  const itemsParam = items => items.map(l => [l.p, l.opt, l.q].join('~')).join('|');
  const lineName = l => (l.nm || PRODUCTS[l.p].name) + (l.opt ? ' · ' + l.opt : '') + (l.q > 1 ? ' × ' + l.q : '');
  const ETA = 'Wed 25 – Thu 26 Mar';

  /* ---------- orders ---------- */
  const DEMO_ORDER = { id: 'ST-118', at: NOW.getTime(), items: [{ p: 'handbag', opt: 'Tan', q: 1 }], code: 'MAYA10', method: 'delivery', first: 'Sarah', name: 'Sarah Jones', email: 'sarah.jones@example.com', addr: '22 Albert Road, Manchester M20 4PL', card: 'Visa ending 4242', src: S.SRC };
  const orders = () => store.get('orders', {});
  // an order keeps the names and prices it was placed with, whatever the catalogue says now
  const keep = o => o && Object.assign({}, o, { items: o.items.map(l => Object.assign({}, l, { pr: l.pr != null ? l.pr : (S.PRICE0[l.p] || PRODUCTS[l.p]).price, nm: l.nm || (S.PRICE0[l.p] || PRODUCTS[l.p]).name })) });
  const getOrder = id => keep(orders()[id] || (id === 'ST-118' || !id ? DEMO_ORDER : null));
  function saveOrder(o) { const all = orders(); all[o.id] = o; store.set('orders', all); store.set('lastOrder', o.id); }
  function orderMail(o, extra) {
    const pr = price(o.items, o.code, o.method);
    return Object.assign({ id: o.id, first: o.first, to: o.name + ' <' + o.email + '>', seller: SELLERS[pr.seller].name, deadline: dt(addH(new Date(o.at), 24)), item: lineName(o.items[0]) + (o.items.length > 1 ? ' + ' + (o.items.length - 1) + ' more' : ''),
      sub: gbp(pr.sub), disc: pr.disc ? gbp(pr.disc) : '', code: pr.code, del: pr.del ? gbp(pr.del) : 'Free', total: gbp(pr.total), eta: ETA, card: o.card, rf: 'RF-' + o.id.slice(3) + '-01', src: o.src,
      link: '../order/index.html?id=' + o.id, why: 'The seller didn\'t accept your order in time.' }, extra || {});
  }

  /* ======================================================================
     P1 · Creator shoppable page: "Maya's Spring Edit"  (§06, §08, G8 disclosure)
     ====================================================================== */
  S.pages['creator-page'] = function () {
    const m = CREATORS.maya, sel = SELLERS.spring;
    S.shell({ who: { creator: 'maya', title: 'Spring Edit', sub: 'Paid partnership with Spring Edit', home: '#' }, biz: 'spring' });
    const LC = linkCode('spring'), CODE = LC ? LC.code : 'MAYA10', PCT = LC ? LC.pct : 10, ENDS = LC ? LC.ends : CODES.MAYA10.ends;
    const prods = (LC && LC.items.length ? LC.items : ['handbag', 'trainers', 'jacket']).map(k => PRODUCTS[k]);
    const story = [['split-person.jpg', 'center 20%', 'My go-to pieces for spring, all from Spring Edit.'], ['goal-sales.jpg', 'center 30%', 'The Willow bag goes with everything.'], ['pr-jacket.webp', 'center', 'The Harbour jacket, worn every day for a month.'], ['post5.jpg', 'center 70%', 'Cloud runners: comfy enough for the school run.']];
    main().innerHTML = `<div class="sh-wrap">
      <div class="sh-ad" role="note"><b>AD</b><span>Paid partnership. Maya R. earns commission on sales from this page. You buy from <strong>${sel.legal}</strong>, who sells, ships and handles returns.</span></div>
      <section class="sh-hero">
        <div class="sh-story" id="story" aria-label="Maya's video: Spring Edit picks">
          <div class="sh-story-bars">${story.map(() => '<span><i></i></span>').join('')}</div>
          <div class="sh-story-who"><img src="${m.img}" alt="">${esc(m.handle)}</div>
          ${story.map((s, i) => `<img src="${IMG + s[0]}" alt="" style="object-position:${s[1]}"${i ? '' : ' class="is-on"'}>`).join('')}
          <div class="sh-story-cap" id="story-cap">${esc(story[0][2])}</div>
          <button class="sh-story-btn" id="story-btn" aria-label="Pause video"><i class="ph-fill ph-pause"></i></button>
        </div>
        <div>
          <span class="sh-chip"><i class="ph-fill ph-sparkle"></i>Maya's Spring Edit</span>
          <h1 class="sh-h1" style="margin-top:12px">${prods.length === 3 ? 'Three pieces' : prods.length === 1 ? 'The piece' : 'The pieces'} I've <em>actually</em> worn all spring.</h1>
          <p class="sh-quote">"I bought the Willow bag with my own money first. Then Spring Edit asked me to share it. Everything here I'd buy again."</p>
          <div class="sh-code"><div><small>Maya's code · ${PCT}% off everything on this page</small><b>${CODE}</b></div><button class="btn btn--ghost btn--sm" data-copy="${CODE}"><i class="ph-bold ph-copy"></i>Copy</button></div>
          <p class="sh-small sh-muted" style="margin:10px 0 0">Already added when you buy from this page. One use per customer, ends ${ENDS}.</p>
          <div class="sh-btns" style="margin-top:18px"><a class="btn btn--pink btn--md" href="#picks">Shop the picks <i class="ph-bold ph-arrow-down"></i></a><a class="btn btn--ghost btn--md" href="#terms">Offer terms</a></div>
        </div>
      </section>
      <section id="picks" class="sh-section"><div class="sh-section-head"><h2 class="sh-h2">Shop Maya's picks</h2><span class="sh-muted sh-small">Prices include ${PCT}% off with ${CODE}</span></div>
        <div class="sh-grid3 sh-grid3--slide">${prods.map(p => {
          const low = p.opt.list.filter(o => o[1] > 0 && o[1] <= 3).length;
          return `<a class="sh-prod" href="../product/index.html?p=${p.id}&via=maya"><div class="sh-prod-img"><img src="${img(p)}" alt="${esc(p.name)}" style="object-position:${p.pos}">${p.pre ? '<span class="sh-chip sh-chip--amber">Camel: pre-order</span>' : low ? '<span class="sh-chip sh-chip--amber">Low stock</span>' : ''}</div>
            <div class="sh-prod-body"><h3 class="sh-h3">${esc(p.name)}</h3><div class="sh-price"><b>${money(p.price * (1 - PCT / 100), true)}</b><s>${money(p.price, true)}</s><span>with ${CODE}</span></div><span class="sh-small sh-muted">Sold by ${sel.name} · free UK delivery</span>
            <span class="btn btn--pink btn--sm btn--block" style="margin-top:10px">Buy now</span></div></a>`;
        }).join('')}</div>
        <div class="sh-card sh-card--soft" style="margin-top:18px;display:flex;gap:16px;align-items:center;flex-wrap:wrap"><img src="${img(PRODUCTS.sample)}" alt="" style="width:76px;height:76px;border-radius:16px;object-fit:cover"><div style="flex:1;min-width:200px"><h3 class="sh-h3">Try before you buy: free leather care sample</h3><p class="sh-p sh-small">Nothing to pay. One per household, while stocks last.</p></div><a class="btn btn--ghost btn--sm" href="../product/index.html?p=sample&via=maya">Get a free sample</a></div>
      </section>
      <section class="sh-section"><div class="sh-section-head"><h2 class="sh-h2">Maya also recommends</h2></div>
        <a class="sh-card sh-rec" href="../book/index.html?via=maya"><img src="${IMG}p9.jpg" alt=""><div><span class="sh-chip sh-chip--grey">Halo Hair Studio · Manchester</span><h3 class="sh-h3" style="margin-top:8px">My spring colour refresh at Halo</h3><p class="sh-p sh-small sh-muted">${esc(SVC.name)}, ${money(SVC.price)}${SVC.dep ? ' with a ' + money(SVC.dep) + ' deposit' : ''}. Book online, change it yourself any time.</p></div><span class="btn btn--ghost btn--sm">Book a time</span></a>
      </section>
      <section id="terms" class="sh-section"><div class="sh-grid2">
        <div class="sh-card"><h2 class="sh-h2">Offer terms</h2><ul class="sh-list">
          <li><i class="ph-fill ph-check-circle"></i>${PCT}% off Spring Edit products on this page with code ${CODE}.</li>
          <li><i class="ph-fill ph-check-circle"></i>Ends ${ENDS} at 11:59pm UK time. One use per customer. Can't be used with other codes.</li>
          <li><i class="ph-fill ph-check-circle"></i>Free UK delivery in 3–5 working days, or free collection in Manchester.</li>
          <li><i class="ph-fill ph-check-circle"></i>30-day returns. Spring Edit pays return postage.</li>
          <li><i class="ph-fill ph-check-circle"></i>You pay when you order. Spring Edit accepts within 24 hours, or you get a full refund automatically.</li></ul></div>
        <div class="sh-card"><h2 class="sh-h2">Already ordered or booked?</h2><p class="sh-p">Track an order, ask for a return or change a booking. These links keep working after this offer ends.</p>
          <div class="sh-btns"><a class="btn btn--ghost btn--sm" href="../help/index.html"><i class="ph-bold ph-package"></i>Help with an order</a><a class="btn btn--ghost btn--sm" href="../manage-booking/index.html"><i class="ph-bold ph-calendar-check"></i>Manage my booking</a></div>
          <p class="sh-small sh-muted" style="margin:14px 0 0">Page version 3 · approved by Spring Edit on 4 Mar 2026.</p></div>
      </div></section></div>`;
    // story player (auto-advances; pause/play; reduced motion = no auto-advance)
    const imgs = $$('#story > img'), bars = $$('#story .sh-story-bars i'), cap = $('#story-cap'), btn = $('#story-btn');
    let k = 0, t0 = performance.now(), playing = !matchMedia('(prefers-reduced-motion: reduce)').matches, el = 0;
    const DUR = 4500;
    if (!playing) { btn.innerHTML = '<i class="ph-fill ph-play"></i>'; btn.setAttribute('aria-label', 'Play video'); }
    function go(n) { imgs[k].classList.remove('is-on'); bars.forEach((b, i) => b.style.width = i < n ? '100%' : '0'); k = n; imgs[k].classList.add('is-on'); cap.textContent = story[k][2]; t0 = performance.now(); el = 0; }
    (function tick(t) {
      if (playing) { el = t - t0; bars[k].style.width = Math.min(100, el / DUR * 100) + '%'; if (el >= DUR) go((k + 1) % imgs.length); }
      requestAnimationFrame(tick);
    })(performance.now());
    btn.addEventListener('click', () => { playing = !playing; if (playing) t0 = performance.now() - el; btn.innerHTML = `<i class="ph-fill ph-${playing ? 'pause' : 'play'}"></i>`; btn.setAttribute('aria-label', playing ? 'Pause video' : 'Play video'); });
  };

  /* ======================================================================
     P2 · Product page (§07 Route B: variants, stock, delivery or collection, returns, named seller)
     ====================================================================== */
  S.pages['product'] = function () {
    if (qs.get('p') && !PRODUCTS[qs.get('p')]) { S.shell({ who: { seller: 'spring' } }); main().innerHTML = `<div class="sh-wrap"><div class="sh-card" style="text-align:center;padding:40px 20px"><div class="sh-big-ic sh-big-ic--amber"><i class="ph-duotone ph-magnifying-glass"></i></div><h1 class="sh-h1">We can't find that product</h1><p class="sh-p">The link may be old or mistyped.</p><div class="sh-btns" style="justify-content:center;margin-top:14px"><a class="btn btn--pink" href="../index.html">Back to the shop</a></div></div></div>`; return; }
    const p = PRODUCTS[qs.get('p')] || PRODUCTS.handbag, sel = SELLERS[p.seller], via = qs.get('via') === 'maya' && CODES.MAYA10.seller === p.seller, VC = via ? (linkCode(p.seller) || CODES.MAYA10) : null;
    S.shell({ who: via ? { creator: 'maya', title: 'Spring Edit', sub: 'Paid partnership with Spring Edit', home: '../maya-spring-edit/index.html' } : { seller: p.seller }, biz: p.seller });
    const opts = p.opt ? p.opt.list : [];
    let opt = (opts.find(o => o[1] !== 0) || [''])[0], qty = 1, method = 'delivery', gi = 0;
    const back = via ? `<a href="../maya-spring-edit/index.html">Maya's Spring Edit</a><i class="ph-bold ph-caret-right"></i>` : '';
    main().innerHTML = `<div class="sh-wrap">${via ? (p.sample ? '<div class="sh-ad" role="note"><b>AD</b><span>You came from Maya R.\'s page (paid partnership with Spring Edit). This sample is free: no code or payment needed.</span></div>' : '<div class="sh-ad" role="note"><b>AD</b><span>You came from Maya R.\'s page. Maya earns commission if you buy. Code ' + esc(VC.code) + ' is already added.</span></div>') : ''}
      <nav class="sh-crumbs" aria-label="Breadcrumb">${back}<span>${esc(p.name)}</span></nav>
      <div class="sh-main-side sh-main-side--half">
        <div class="sh-gal"><div class="sh-gal-main"><img id="gal" src="${img(p)}" alt="${esc(p.name)}" style="object-position:${p.pos}"></div>
          ${p.imgs.length > 1 ? `<div class="sh-gal-thumbs">${p.imgs.map((x, i) => `<button class="${i ? '' : 'is-on'}" data-g="${i}" aria-label="Photo ${i + 1}"${i ? '' : ' aria-current="true"'}><img src="${IMG + x}" alt=""></button>`).join('')}</div>` : ''}</div>
        <div>
          <span class="sh-chip sh-chip--grey">Sold by ${esc(sel.legal)}</span>
          <h1 class="sh-h1" style="margin-top:10px">${esc(p.name)}</h1>
          <div class="sh-price" id="price"></div>
          <p class="sh-p" style="margin-top:12px">${esc(p.desc)}</p>
          ${p.opt ? `<div class="sh-field"><span>${p.opt.label}: <b id="opt-name"></b></span><div class="sh-swatch" role="radiogroup" aria-label="${p.opt.label}">${opts.map(o => `<button class="sh-sw${o[1] === 0 ? ' is-off' : ''}" data-opt="${esc(o[0])}" role="radio" aria-checked="false"${o[1] === 0 ? ' aria-disabled="true"' : ''}>${esc(o[0])}</button>`).join('')}</div><span id="stock" class="sh-small"></span></div>` : ''}
          ${p.sample ? '' : `<div class="sh-field"><span>Quantity</span><div style="display:flex;align-items:center;gap:10px"><button class="sh-iconbtn" id="qm" aria-label="One fewer"><i class="ph-bold ph-minus"></i></button><b id="qty" aria-live="polite">1</b><button class="sh-iconbtn" id="qp" aria-label="One more"><i class="ph-bold ph-plus"></i></button></div></div>`}
          <div class="sh-field"><span>${p.sample ? 'Delivery' : 'Delivery or collection'}</span><div class="sh-opts${p.sample ? '' : ' sh-opts--2 sh-opts--stack'}">
            <label class="sh-opt is-on"><input type="radio" name="m" value="delivery" checked><span class="sh-opt-ic"><i class="ph-duotone ph-truck"></i></span><span><b>UK delivery</b><small>Free · 3–5 working days</small></span></label>
            ${p.sample ? '' : `<label class="sh-opt"><input type="radio" name="m" value="collect"><span class="sh-opt-ic"><i class="ph-duotone ph-storefront"></i></span><span><b>Collect in store</b><small>Free · ${esc(sel.addr)}</small></span></label>`}</div></div>
          <div class="sh-note" id="eta"></div>
          <button class="btn btn--pink btn--lg btn--block" id="buy"></button>
          <span class="sh-err" id="buy-err"></span>
          <ul class="sh-list sh-small" style="margin-top:16px">
            <li><i class="ph-bold ph-arrow-u-up-left"></i><span>${p.sample ? 'Free sample, nothing to return.' : '30-day returns. ' + esc(sel.name) + ' pays return postage.'}</span></li>
            <li><i class="ph-bold ph-shield-check"></i><span>${p.sample ? `Nothing to pay. ${esc(sel.name)} confirms within 24 hours. If they can't send it, we'll email you.` : `You pay when you order. ${esc(sel.name)} accepts within 24 hours, or you get a full refund automatically.`}</span></li>
            <li><i class="ph-bold ph-barcode"></i><span>Product ref ${p.ref}</span></li></ul>
        </div></div></div>`;
    function paint() {
      const o = opts.find(x => x[0] === opt), stock = o ? o[1] : 99, pre = p.pre && p.pre.opt === opt;
      const full = p.price * qty, now = via ? full * (1 - VC.pct / 100) : full;
      $('#price').innerHTML = p.sample ? '<b>Free</b><span>sample</span>' : `<b>${money(now, true)}</b>${via ? `<s>${money(full, true)}</s><span>with ${VC.code}</span>` : ''}`;
      if (p.opt) {
        $('#opt-name').textContent = opt;
        $$('[data-opt]').forEach(b => { b.classList.toggle('is-on', b.dataset.opt === opt); b.setAttribute('aria-checked', b.dataset.opt === opt); b.toggleAttribute('aria-current', b.dataset.opt === opt); });
        $('#stock').innerHTML = pre ? `<span class="sh-chip sh-chip--amber">Pre-order · ships ${p.pre.ships}</span>` : stock <= 3 ? `<span class="sh-chip sh-chip--amber">Only ${stock} left</span>` : `<span class="sh-chip sh-chip--green">In stock</span>`;
      }
      const max = pre ? 2 : Math.min(stock, 5);
      if ($('#qty')) { $('#qty').textContent = qty; $('#qm').disabled = qty <= 1; $('#qp').disabled = qty >= max; }
      $('#eta').innerHTML = `<i class="ph-duotone ph-calendar"></i><p>${pre ? `<b>Pre-order:</b> ships from ${p.pre.ships}. You pay now; ${esc(sel.name)} accepts within 24 hours.` : method === 'collect' ? `<b>Collect from Tue 24 Mar</b> at ${esc(sel.name)}, ${esc(sel.addr)}. Bring your order email.` : `<b>Estimated delivery ${ETA}</b> once ${esc(sel.name)} accepts your order.`}</p>`;
      $('#buy').innerHTML = p.sample ? 'Request free sample <i class="ph-bold ph-arrow-right"></i>' : (pre ? 'Pre-order now' : 'Buy now') + ' <i class="ph-bold ph-arrow-right"></i>';
    }
    main().addEventListener('click', e => {
      const g = e.target.closest('[data-g]'); if (g) { gi = +g.dataset.g; $('#gal').src = IMG + p.imgs[gi]; $$('[data-g]').forEach(b => { b.classList.toggle('is-on', b === g); b.toggleAttribute('aria-current', b === g); }); }
      const b = e.target.closest('[data-opt]');
      if (b) { if (b.classList.contains('is-off')) { $('#stock').innerHTML = `<span class="sh-chip sh-chip--red">${esc(b.dataset.opt)} is sold out</span> <span class="sh-muted">Still selected: ${esc(opt)}. Please choose another ${p.opt.label.toLowerCase()}.</span>`; return; } opt = b.dataset.opt; qty = 1; paint(); }
      if (e.target.closest('#qm')) { qty = Math.max(1, qty - 1); paint(); }
      if (e.target.closest('#qp')) { qty++; paint(); }
      if (e.target.closest('#buy')) location.href = `../checkout/index.html?items=${encodeURIComponent(itemsParam([{ p: p.id, opt, q: qty }]))}&m=${method}${via ? '&via=maya' : ''}`;
    });
    main().addEventListener('change', e => { if (e.target.name === 'm') { method = e.target.value; $$('.sh-opt').forEach(l => l.classList.toggle('is-on', l.contains(e.target))); paint(); } });
    paint();
  };

  /* ======================================================================
     P3 · Checkout (guest) · pay before seller acceptance (§07B, §11 P1)
     ====================================================================== */
  S.pages['checkout'] = function () {
    // a link can name anything, so every line is checked against what the seller really has (QA W-098)
    const asked = parseItems(qs.get('items')), gone = [], items = [];
    let capped = '';
    asked.forEach(l => {
      const pp = PRODUCTS[l.p], o = pp.opt && pp.opt.list.find(x => x[0] === l.opt), pre = !!(o && pp.pre && pp.pre.opt === l.opt);
      if (pp.opt && !o) { gone.push(l.opt ? `${pp.name} doesn't come in "${l.opt}".` : `Choose an option for ${pp.name} first.`); return; }
      if (!pp.opt && !(PICK_LIB[l.p] && PICK_LIB[l.p].opt === l.opt)) l.opt = '';
      const left = pre ? 2 : o ? o[1] : 5;
      if (left < 1) { gone.push(`${pp.name} (${l.opt}) is sold out.`); return; }
      const same = items.find(x => x.p === l.p && x.opt === l.opt), line = same || l;
      if (same) same.q += l.q; else items.push(l);
      if (line.q > left) { line.q = left; capped = `Only ${left} left of ${pp.name}${l.opt ? ' (' + l.opt + ')' : ''}, so we've set the quantity to ${left}.`; }
    });
    if (!items.length) {
      const p0 = asked.length ? PRODUCTS[asked[0].p] : null;
      S.shell({ who: { seller: p0 ? p0.seller : 'spring', sub: 'Secure checkout' } });
      main().innerHTML = `<div class="sh-wrap"><div class="sh-card" style="text-align:center;padding:40px 20px"><div class="sh-big-ic sh-big-ic--amber"><i class="ph-duotone ph-shopping-bag"></i></div><h1 class="sh-h1">${p0 ? 'You can\'t buy this one' : 'Your basket is empty'}</h1><p class="sh-p">${p0 ? gone.map(esc).join('<br>') + '<br>Nothing has been charged.' : 'Pick something from the shop first.'}</p><div class="sh-btns" style="justify-content:center;margin-top:14px">${p0 ? `<a class="btn btn--pink" href="../product/index.html?p=${p0.id}">See what's available</a><a class="btn btn--ghost" href="../index.html">Back to the shop</a>` : '<a class="btn btn--pink" href="../index.html">Back to the shop</a>'}</div></div></div>`; return;
    }
    const via = qs.get('via'), seller = SELLERS[PRODUCTS[items[0].p].seller], free = items.every(l => PRODUCTS[l.p].price === 0);
    let method = qs.get('m') === 'collect' ? 'collect' : 'delivery', code = via === 'maya' && seller.id === 'spring' ? (linkCode(seller.id) || CODES.MAYA10).code : '';
    const bar = S.shell({ who: { seller: seller.id, sub: 'Secure checkout' }, demo: free ? '' : '<label>Demo: payment <select id="demo-pay"><option value="ok">succeeds</option><option value="fail">is declined by the bank</option></select></label>' });
    const deadline = dt(addH(NOW, 24));
    main().innerHTML = `<div class="sh-wrap"><h1 class="sh-h1">Checkout</h1><p class="sh-muted" style="margin:0 0 18px">You're buying from <b>${esc(seller.legal)}</b>. No account needed.</p>${gone.length ? `<div class="sh-note sh-note--amber" role="status" style="margin-bottom:16px"><i class="ph-duotone ph-warning-circle"></i><p>${gone.map(esc).join('<br>')} We've left it out of your order.</p></div>` : ''}
      <div class="sh-main-side"><div>
        <section class="sh-card" id="s-contact"><div class="sh-section-head" style="margin-bottom:8px"><h2 class="sh-h2">1. Your details</h2><button type="button" class="sh-link" id="demo-fill"><i class="ph-bold ph-magic-wand"></i>Demo: fill example details</button></div>
          <div class="sh-row2">${field('Full name', '<input class="sh-in" id="c-name" autocomplete="name" data-req data-fmt="name" maxlength="80">', 'Enter your full name')}${field('Email', '<input class="sh-in" id="c-email" type="email" autocomplete="email" data-req>', 'Enter a valid email', 'for your receipt')}</div>
          ${field('Mobile', '<input class="sh-in" id="c-tel" type="tel" autocomplete="tel" data-fmt="tel" maxlength="20">', 'Enter a UK mobile number, like 07700 900123', 'optional, for delivery texts')}</section>
        <section class="sh-card" id="s-del"><h2 class="sh-h2">2. ${free ? 'Delivery' : 'Delivery or collection'}</h2>
          <div class="sh-opts${free ? '' : ' sh-opts--2 sh-opts--stack'}" style="margin-bottom:14px">
            <label class="sh-opt"><input type="radio" name="m" value="delivery"><span class="sh-opt-ic"><i class="ph-duotone ph-truck"></i></span><span><b>Standard delivery</b><small>Free · 3–5 working days</small></span></label>
            ${free ? '' : `<label class="sh-opt"><input type="radio" name="m" value="express"><span class="sh-opt-ic"><i class="ph-duotone ph-lightning"></i></span><span><b>Express delivery</b><small>£4.95 · next working day after acceptance</small></span></label>
            <label class="sh-opt"><input type="radio" name="m" value="collect"><span class="sh-opt-ic"><i class="ph-duotone ph-storefront"></i></span><span><b>Collect in store</b><small>Free · ${esc(seller.name)}, Manchester</small></span></label>`}</div>
          <div id="addr"><div class="sh-row2">${field('Address', '<input class="sh-in" id="a-1" autocomplete="address-line1" data-req>', 'Enter your address')}${field('Town or city', '<input class="sh-in" id="a-2" autocomplete="address-level2" data-req>', 'Enter your town')}</div>
            ${field('Postcode', '<input class="sh-in" id="a-3" autocomplete="postal-code" data-req data-fmt="postcode" maxlength="8" style="max-width:200px;text-transform:uppercase">', 'Enter a UK postcode, like M20 4PL')}</div>
          <div id="collect" class="sh-note" hidden><i class="ph-duotone ph-storefront"></i><p><b>Collect from ${esc(seller.name)}, ${esc(seller.addr)}.</b> Ready from Tue 24 Mar, 10am–6pm. We'll email you when it's ready. No address needed.</p></div></section>
        <section class="sh-card" id="s-pay"${free ? ' hidden' : ''}><h2 class="sh-h2">3. Payment</h2>
          <div class="sh-opts sh-opts--3" style="margin-bottom:12px"><label class="sh-opt is-on"><input type="radio" name="pm" value="card" checked><span><b>Card</b><small>Visa, Mastercard, Amex</small></span></label><label class="sh-opt"><input type="radio" name="pm" value="apple"><span><b>Apple Pay</b><small>On supported devices</small></span></label><label class="sh-opt"><input type="radio" name="pm" value="google"><span><b>Google Pay</b><small>On supported devices</small></span></label></div>
          <div class="sh-note"><i class="ph-duotone ph-credit-card"></i><p><b>Demo card ending 4242.</b> This is a design demo, so no card details are needed and nothing is charged.</p></div></section>
        <section class="sh-card" id="s-check"><h2 class="sh-h2">${free ? '3' : '4'}. Check and ${free ? 'request' : 'pay'}</h2>
          ${free ? `<div class="sh-note sh-note--pink"><i class="ph-duotone ph-gift"></i><p class="sh-pay-msg">Nothing to pay. ${esc(seller.name)} will confirm your sample by ${deadline}. If they can't send it, we'll email you.</p></div>`
            : `<div class="sh-note sh-note--pink" id="paymsg"><i class="ph-duotone ph-clock-countdown"></i><p class="sh-pay-msg">You'll pay now. The seller must accept by ${deadline}. If they decline or don't respond, we'll automatically request a full refund.</p></div>`}
          <label class="sh-check"><input type="checkbox" id="terms" data-req><span>I agree to ${esc(seller.name)}'s <button type="button" class="sh-link" id="see-terms">terms of sale</button>, including 30-day returns and the cancellation terms.<span class="sh-err">Please tick to agree to the terms.</span></span></label>
          <div id="pay-err" class="sh-note sh-note--red" hidden><i class="ph-duotone ph-warning-circle"></i><p><b>Your bank declined the payment.</b> No money was taken and no order was made. Try again or choose another way to pay.</p></div>
          <button class="btn btn--pink btn--lg btn--block" id="pay" style="margin-top:8px"></button>
          <p class="sh-small sh-muted sh-center" style="margin:10px 0 0">Questions before you buy? <button type="button" class="sh-link" data-chat="I have a question before buying from ${esc(seller.name)}">Chat to us</button></p></section>
      </div>
      <aside class="sh-side-sticky"><div class="sh-card"><h2 class="sh-h2">Your order</h2><div id="lines"></div>
        <div class="sh-field" style="margin-top:6px"${free ? " hidden" : ""}><span>Discount code</span><div style="display:flex;gap:8px"><input class="sh-in" id="code" value="${code}" autocomplete="off" aria-describedby="code-msg"><button class="btn btn--ghost btn--sm" id="code-go" style="height:48px">Apply</button></div><span id="code-msg" class="sh-small"></span></div>
        <div id="sum"></div><p class="sh-small sh-muted" style="margin:12px 0 0">Seller: <b>${esc(seller.legal)}</b>. ${method === 'collect' ? '' : 'Estimated delivery ' + ETA + ' after acceptance.'}</p></div></aside></div></div>`;
    // on tablets and phones the order summary comes before the Pay button (QA W-099)
    const side = $('.sh-side-sticky'), wide = side.parentElement, small = matchMedia('(max-width: 960px)');
    const place = () => { if (small.matches) $('#s-check').before(side); else wide.append(side); };
    place(); small.addEventListener('change', place);
    function paint() {
      $$('input[name=m]').forEach(r => { r.checked = r.value === method; r.closest('.sh-opt').classList.toggle('is-on', r.checked); });
      $('#addr').hidden = method === 'collect'; $('#collect').hidden = method !== 'collect';
      ['a-1', 'a-2', 'a-3'].forEach(id => $('#' + id).toggleAttribute('data-req', method !== 'collect'));   // by id: after Collect they have no data-req left to find (QA W-102)
      const pr = price(items, code, method);
      $('#lines').innerHTML = items.map(l => `<div class="sh-item"><img src="${img(PRODUCTS[l.p])}" alt="" style="object-position:${PRODUCTS[l.p].pos}"><div><b>${esc(PRODUCTS[l.p].name)}</b><small>${esc(l.opt || '')}${l.q > 1 ? ' · qty ' + l.q : ''}</small></div><span class="sh-item-r">${PRODUCTS[l.p].price ? gbp(PRODUCTS[l.p].price * l.q) : 'Free'}</span></div>`).join('');
      $('#sum').innerHTML = sumRows([['Subtotal', gbp(pr.sub)], pr.disc ? ['Code ' + pr.code + ' (' + CODES[pr.code].pct + '%)', '−' + gbp(pr.disc), 'is-minus'] : null, ['Delivery', pr.del ? gbp(pr.del) : method === 'collect' ? 'Free collection' : 'Free'], [free ? 'To pay' : 'Total to pay now', gbp(pr.total), 'is-total']].filter(Boolean));
      $('#pay').innerHTML = free ? 'Request free sample <i class="ph-bold ph-arrow-right"></i>' : `<i class="ph-bold ph-lock-simple"></i> Pay ${gbp(pr.total)}`;
    }
    function applyCode() {
      const raw = $('#code').value, v = raw.replace(/\s+/g, '').toUpperCase(), msg = $('#code-msg');
      // a wrong or empty code never removes a valid one that's already applied
      const keep = () => { $('#code').value = code; return code ? ` ${code} is still applied.` : ''; };
      if (!v) { msg.innerHTML = `<span class="sh-err is-on">Enter a code first.${keep()}</span>`; return; }
      const c = CODES[v];
      if (!c) { msg.innerHTML = `<span class="sh-err is-on">We don't recognise that code. Check the spelling and try again.${keep()}</span>`; }
      else if (c.seller !== seller.id) { msg.innerHTML = `<span class="sh-err is-on">${v} is for ${SELLERS[c.seller].name} only.${keep()}</span>`; }
      else if (free) { code = ''; msg.innerHTML = '<span class="sh-muted">Codes don\'t apply to free samples.</span>'; }
      else { code = v; $('#code').value = v; msg.innerHTML = `<span style="color:#08734A;font-weight:700"><i class="ph-bold ph-check-circle"></i> ${v} applied: ${c.pct}% off.</span>`; }
      paint();
    }
    main().addEventListener('change', e => { if (e.target.name === 'm') { method = e.target.value; paint(); } if (e.target.name === 'pm') $$('input[name=pm]').forEach(r => r.closest('.sh-opt').classList.toggle('is-on', r.checked)); });
    $('#code-go').addEventListener('click', applyCode);
    $('#code').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); applyCode(); } });
    $('#demo-fill').addEventListener('click', () => { $('#c-name').value = 'Sarah Jones'; $('#c-email').value = 'sarah.jones@example.com'; $('#c-tel').value = '07700 900123'; $('#a-1').value = '22 Albert Road'; $('#a-2').value = 'Manchester'; $('#a-3').value = 'M20 4PL'; $$('.is-bad').forEach(x => x.classList.remove('is-bad')); $$('.sh-err.is-on').forEach(x => x.classList.remove('is-on')); });
    $('#see-terms').addEventListener('click', () => modal({ title: 'Terms of sale', sub: seller.legal, body: `<ul class="sh-list"><li><i class="ph-fill ph-check-circle"></i>You pay when you order. ${esc(seller.name)} must accept within 24 hours. If they decline or don't respond, we request a full refund automatically, including delivery.</li><li><i class="ph-fill ph-check-circle"></i>You can cancel for free until your order is dispatched.</li><li><i class="ph-fill ph-check-circle"></i>30-day returns from delivery. ${esc(seller.name)} pays return postage for faulty or unwanted items.</li><li><i class="ph-fill ph-check-circle"></i>Refunds go back to the card you paid with within 5–10 working days.</li></ul>`, foot: '<button class="btn btn--pink btn--sm" data-x>Close</button>' }));
    $('#pay').addEventListener('click', () => {
      $('#pay-err').hidden = true;
      paint(); if (!S.check(main())) return;
      if (!free && $('#demo-pay') && $('#demo-pay').value === 'fail') { $('#pay-err').hidden = false; $('#pay-err').scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
      const name = $('#c-name').value.trim();
      const o = { id: 'ST-' + S.nextId('order', 118), at: NOW.getTime(), items: items.map(l => Object.assign({}, l, { pr: PRODUCTS[l.p].price, nm: PRODUCTS[l.p].name })), code, method, first: name.split(' ')[0], name, email: $('#c-email').value.trim(),
        addr: method === 'collect' ? 'Collect in store' : [$('#a-1').value, $('#a-2').value, $('#a-3').value.toUpperCase()].map(s => s.trim()).join(', '), card: free ? '' : 'Visa ending 4242',
        src: via === 'maya' ? S.SRC : CREATORS[via] ? CREATORS[via].name + ' • My picks link' : 'Direct', free };
      saveOrder(o);
      // connected demo: one sales record per seller order (list = full price, paid = what the customer paid after any code)
      const pr = price(items, code, method);
      S.sale({ kind: 'order', biz: seller.id, ref: o.id, code: pr.code, codeBy: pr.code && CODES[pr.code] ? CODES[pr.code].creator : '', viaCreator: via || '', item: items.map(lineName).join(', '), list: pr.sub, paid: free ? 0 : pr.total, value: free ? 0 : pr.sub - (pr.disc || 0), buyer: name, fulfil: method === 'collect' ? 'Collection from ' + seller.name + ', ' + seller.addr : method === 'express' ? 'Express delivery · ' + gbp(pr.del) + ' paid by buyer' : 'Standard delivery · free' /* commission on the goods after the code, not delivery, like every other sale */ });
      $('#pay').innerHTML = '<i class="ph-bold ph-spinner-gap"></i> ' + (free ? 'Sending request…' : 'Paying securely…'); $('#pay').disabled = true;
      setTimeout(() => location.replace('../order/index.html?id=' + o.id + '&new=1'), 700);
    });
    paint();
    if (capped) toast(capped);
  };

  /* ======================================================================
     P4 · Order status (§11: paid · awaiting seller → accepted / declined / timeout → refund)
     ====================================================================== */
  S.pages['order'] = function () {
    if (qs.get('id') && !getOrder(qs.get('id'))) { S.shell({ who: { seller: 'spring', sub: 'Order' } }); main().innerHTML = `<div class="sh-wrap"><div class="sh-card" style="text-align:center;padding:40px 20px"><div class="sh-big-ic sh-big-ic--amber"><i class="ph-duotone ph-magnifying-glass"></i></div><h1 class="sh-h1">Order not found</h1><p class="sh-p">We can't find order ${esc(qs.get('id'))}. Check the reference in your confirmation email.</p><div class="sh-btns" style="justify-content:center;margin-top:14px"><a class="btn btn--pink" href="../help/index.html">Help with an order</a><a class="btn btn--ghost" href="../index.html">Back to the shop</a></div></div></div>`; return; }
    const o = getOrder(qs.get('id') || store.get('lastOrder')) || keep(DEMO_ORDER);
    const pr = price(o.items, o.code, o.method), sel = SELLERS[pr.seller], placed = new Date(o.at), deadline = addH(placed, 24);
    const F = !!o.free || pr.total === 0;
    const STATES = F ? [['paid', 'Requested · waiting for the seller'], ['accepted', 'Confirmed'], ['dispatched', 'Dispatched'], ['delivered', 'Delivered'], ['declined', 'Seller can\'t send it'], ['timeout', 'Seller didn\'t respond in time']] : [['paid', 'Paid · waiting for the seller'], ['accepted', 'Accepted'], ['dispatched', 'Dispatched'], ['delivered', 'Delivered'], ['overdue', 'Accepted but not dispatched'], ['declined', 'Declined by the seller'], ['timeout', 'Seller didn\'t respond in time'], ['refunded', 'Refund complete'], ['refundfail', 'Refund delayed']];
    S.shell({ who: { seller: pr.seller, sub: 'Order ' + o.id }, demo: `<label>Demo: show the order as <select id="demo-st">${STATES.map(s => `<option value="${s[0]}">${s[1]}</option>`).join('')}</select></label>` });
    S.emailData = id => orderMail(o, id === 'order-declined' && $('#demo-st').value === 'declined' ? { why: sel.name + ' couldn\'t fulfil your order, so they declined it.' } : null);
    const mail = (id, t) => emailLink(id, t);
    function render(st) {
      const refund = !F && ['declined', 'timeout', 'refunded', 'refundfail'].includes(st), total = gbp(pr.total);
      const head = {
        paid: ['clock-countdown', 'amber', `Paid. Waiting for ${sel.name} to accept.`, `${sel.name} must accept by <b>${dt(deadline)}</b>. If they decline or don't respond, we'll automatically request a full refund of ${total}.`],
        accepted: ['check-circle', 'green', 'Accepted. Your order is being prepared.', `${sel.name} accepted your order on ${dt(addH(placed, 2.1))}. Estimated delivery ${ETA}.`],
        dispatched: ['truck', 'green', 'Dispatched. It\'s on its way.', 'Royal Mail Tracked 48 · RM 4821 9930 6GB. Estimated delivery ' + ETA + '.'],
        delivered: ['package', 'green', 'Delivered.', 'Delivered on Wed 25 Mar at 11:42am. Not right? You can ask for a return until Fri 24 Apr 2026.'],
        overdue: ['warning-circle', 'amber', 'Accepted, but not dispatched on time.', `${sel.name} should have dispatched by Tue 24 Mar. We've asked them to dispatch or explain within 24 hours. You can cancel for a full refund now.`],
        declined: ['x-circle', 'red', `${sel.name} declined your order.`, `They couldn't fulfil it. We've requested a full refund of ${total} to your card.`],
        timeout: ['x-circle', 'red', `${sel.name} didn't accept in time.`, `The deadline was ${dt(deadline)}. We've requested a full refund of ${total} to your card.`],
        refunded: ['check-circle', 'green', 'Refund complete.', `Your bank confirmed the refund of ${total} on Wed 25 Mar.`],
        refundfail: ['warning-circle', 'amber', 'Your refund is taking longer than usual.', 'Your bank hasn\'t confirmed it yet. Our finance team is checking it with the payment provider and will email you by Wed 1 Apr. You don\'t need to do anything.']
      }[st];
      if (F) Object.assign(head, {
        paid: ['clock-countdown', 'amber', `Requested. Waiting for ${sel.name} to confirm.`, `${sel.name} will confirm by <b>${dt(deadline)}</b>. It's free, so there's nothing to pay. If they can't send it, we'll email you.`],
        accepted: ['check-circle', 'green', 'Confirmed. Your sample is being packed.', `${sel.name} confirmed your request on ${dt(addH(placed, 2.1))}. Estimated delivery ${ETA}.`],
        declined: ['x-circle', 'red', `${sel.name} can't send your sample.`, 'They\'ve run out of samples for now. You weren\'t charged anything, so there\'s nothing to refund.'],
        timeout: ['x-circle', 'red', `${sel.name} didn't confirm in time.`, `The deadline was ${dt(deadline)}, so the request has closed. You weren't charged anything.`]
      }[st] || head);
      const steps = F ? [
        ['done', 'Free sample requested', dt(placed), mail('sample-requested')],
        st === 'paid' ? ['now', `Waiting for ${sel.name} to confirm`, 'By ' + dt(deadline)] : st === 'declined' ? ['bad', sel.name + ' can\'t send it', 'Sat 21 Mar, 9:30am · out of samples'] : st === 'timeout' ? ['bad', 'No response by the deadline', dt(deadline)] : ['done', 'Confirmed by ' + sel.name, dt(addH(placed, 2.1))],
        st === 'declined' || st === 'timeout' ? ['done', 'Request closed', 'Nothing was charged'] : st === 'dispatched' || st === 'delivered' ? ['done', 'Dispatched', 'Mon 23 Mar, 4:30pm · RM 4821 9930 6GB', mail('order-dispatched')] : [st === 'accepted' ? 'now' : '', 'Dispatched', 'You\'ll get tracking by email'],
        st === 'declined' || st === 'timeout' ? null : st === 'delivered' ? ['done', 'Delivered', 'Wed 25 Mar, 11:42am'] : ['', 'Delivered', 'Estimated ' + ETA]
      ].filter(Boolean) : refund ? [
        ['done', 'Paid ' + total, dt(placed), mail('order-paid')],
        st === 'declined' ? ['bad', sel.name + ' declined', 'Sat 21 Mar, 9:30am · reason: item no longer available'] : ['bad', 'No response by the deadline', dt(deadline)],
        st === 'timeout' ? ['done', sel.name + ' tried to accept late', 'Sat 21 Mar, 2:07pm · not accepted: the refund had already started, so it stands'] : null,
        ['done', 'Full refund requested', (st === 'declined' ? 'Sat 21 Mar, 9:30am' : dt(deadline)) + ' · reference RF-' + o.id.slice(3) + '-01', mail('order-declined')],
        st === 'refunded' ? ['done', 'Refund complete', 'Wed 25 Mar, 10:15am · confirmed by your bank', mail('refund-complete')] : st === 'refundfail' ? ['bad', 'Refund delayed: passed to our finance team', 'Tue 31 Mar · we\'ll update you by Wed 1 Apr'] : ['now', 'Waiting for your bank to confirm', 'Usually 5–10 working days']
      ].filter(Boolean) : [
        ['done', 'Paid ' + total, dt(placed), mail('order-paid')],
        st === 'paid' ? ['now', `Waiting for ${sel.name} to accept`, 'By ' + dt(deadline)] : ['done', 'Accepted by ' + sel.name, dt(addH(placed, 2.1)), mail('order-accepted')],
        st === 'dispatched' || st === 'delivered' ? ['done', 'Dispatched', 'Mon 23 Mar, 4:30pm · RM 4821 9930 6GB', mail('order-dispatched')] : st === 'overdue' ? ['bad', 'Not dispatched on time', 'Was due by Tue 24 Mar · we\'ve chased ' + sel.name] : [st === 'accepted' ? 'now' : '', 'Dispatched', 'You\'ll get tracking by email'],
        st === 'delivered' ? ['done', 'Delivered', 'Wed 25 Mar, 11:42am'] : ['', o.method === 'collect' ? 'Collected' : 'Delivered', o.method === 'collect' ? 'From Tue 24 Mar' : 'Estimated ' + ETA]
      ];
      const ic = { done: 'check', now: 'dot-outline', bad: 'x', '': 'circle' };
      main().innerHTML = `<div class="sh-wrap">${qs.get('new') ? `<div class="sh-note sh-note--green"><i class="ph-duotone ph-check-circle"></i><p><b>Thanks, ${esc(o.first)}. ${F ? `Your free sample request ${o.id} is in.` : `Your order ${o.id} is paid.`}</b> We've emailed ${esc(o.email)}.</p></div>` : ''}
        <nav class="sh-crumbs"><a href="../help/index.html">Help with an order</a><i class="ph-bold ph-caret-right"></i><span>Order ${o.id}</span></nav>
        <div class="sh-main-side"><div>
          <div class="sh-card"><div class="sh-state" style="display:flex;gap:14px;align-items:flex-start"><div class="sh-big-ic sh-big-ic--${head[1]}" style="margin:0;flex:none"><i class="ph-duotone ph-${head[0]}"></i></div><div><h1 class="sh-h1 sh-state-t" style="font-size:clamp(1.4rem,2.6vw,1.9rem)">${head[2]}</h1><p class="sh-p">${head[3]}</p></div></div>
            ${st === 'paid' ? (F ? '<div class="sh-note"><i class="ph-duotone ph-gift"></i><p>Your sample is held for you while the seller confirms.</p></div>' : '<div class="sh-note"><i class="ph-duotone ph-lock-simple"></i><p>Your item is held for you while the seller decides. You can\'t be charged twice, and nothing is passed to the seller until they accept.</p></div>') : ''}
            ${refund && st !== 'refunded' ? `<div class="sh-card sh-card--soft" style="margin-top:12px"><h2 class="sh-h3">Refund</h2>${sumRows([['Amount', total + ' (everything you paid, including delivery)'], ['To', o.card || 'Visa ending 4242'], ['Status', st === 'refundfail' ? 'Delayed: with our finance team' : 'Requested: waiting for your bank'], ['Reference', 'RF-' + o.id.slice(3) + '-01']])}<p class="sh-small sh-muted" style="margin:8px 0 0">We only show it as complete once your bank confirms it.</p></div>` : ''}
          </div>
          <div class="sh-card"><h2 class="sh-h2">Progress</h2><ol class="sh-tl">${steps.map(s => `<li class="is-${s[0] || 'todo'}"><i class="ph-bold ph-${ic[s[0]]}"></i><b>${s[1]}</b><small>${s[2]}</small>${s[3] || ''}</li>`).join('')}</ol></div>
        </div>
        <aside class="sh-side-sticky"><div class="sh-card"><h2 class="sh-h2">Order ${o.id}</h2>
          ${o.items.map(l => `<div class="sh-item"><img src="${img(PRODUCTS[l.p])}" alt="" style="object-position:${PRODUCTS[l.p].pos}"><div><b>${esc(l.nm || PRODUCTS[l.p].name)}</b><small>${esc(l.opt)}${l.q > 1 ? ' · qty ' + l.q : ''}</small></div></div>`).join('')}
          ${sumRows([['Subtotal', F ? 'Free' : gbp(pr.sub)], pr.disc ? ['Code ' + pr.code, '−' + gbp(pr.disc), 'is-minus'] : null, ['Delivery', pr.del ? gbp(pr.del) : 'Free'], F ? ['Total', 'Free', 'is-total'] : ['Paid', total, 'is-total']].filter(Boolean))}
          <dl class="sh-kv sh-small" style="margin-top:12px"><dt>Seller</dt><dd>${esc(sel.legal)}</dd><dt>${o.method === 'collect' ? 'Collect' : 'Deliver to'}</dt><dd>${esc(o.method === 'collect' ? sel.name + ', ' + sel.addr : o.addr)}</dd><dt>${F ? 'Payment' : 'Paid with'}</dt><dd>${esc(F ? 'Nothing to pay' : (o.card || 'Nothing to pay'))}</dd></dl>
          <div class="sh-btns" style="margin-top:16px;flex-direction:column">
            <button class="btn btn--ghost btn--sm btn--block" data-chat="About my order ${o.id} from ${esc(sel.name)}"><i class="ph-bold ph-chat-circle-dots"></i>Message ${esc(sel.name)}</button>
            ${st === 'delivered' ? `<a class="btn btn--ghost btn--sm btn--block" href="../help/index.html?id=${o.id}&do=return"><i class="ph-bold ph-arrow-u-up-left"></i>Request a return</a>` : ''}
            ${st === 'overdue' ? '<button class="btn btn--pink btn--sm btn--block" id="cancel-overdue">Cancel for a full refund</button>' : ''}
            <a class="btn btn--ghost btn--sm btn--block" href="../help/index.html?id=${o.id}&do=problem"><i class="ph-bold ph-warning"></i>Report a problem</a></div></div></aside></div></div>`;
      const co = $('#cancel-overdue');
      if (co) co.addEventListener('click', () => modal({ title: 'Cancel this order?', sub: o.id, body: `<p class="sh-p">${sel.name} hasn't dispatched your order on time, so you can cancel now. We'll request a full refund of <b>${total}</b> to ${o.card || 'your card'}.</p>`, foot: '<button class="btn btn--ghost btn--sm" data-x>Keep my order</button><button class="btn btn--pink btn--sm" id="co-go">Cancel and refund</button>', after: m => $('#co-go', m).addEventListener('click', () => { closeModal(); $('#demo-st').value = 'declined'; render('declined'); toast('Order cancelled. Full refund requested.'); }) }));
    }
    const sel0 = $('#demo-st'); sel0.value = qs.get('st') || 'paid';
    sel0.addEventListener('change', () => render(sel0.value));
    render(sel0.value);
  };

  /* ======================================================================
     P9 · Creator shop "My picks" (§04, §19): several brands, one checkout per seller
     ====================================================================== */
  // every item a creator can add in their dashboard (creator/sales-picks: same keys)
  const PICK_LIB = {
    beans: { k: 'p', p: 'beans', opt: 'Whole bean', note: 'My Saturday bag of beans.' },
    handbag: { k: 'p', p: 'handbag', opt: 'Tan', note: 'Worth every penny.' },
    trainers: { k: 'p', p: 'trainers', opt: 'UK 6', note: 'Comfy from day one.' },
    jacket: { k: 'p', p: 'jacket', opt: 'Black', note: 'The one I reach for every day.' },
    serum: { k: 'p', p: 'serum', opt: '30 ml', note: 'Keeps my colour shiny.' },
    latte: { k: 'l', img: 'post12.jpg', t: EVT.name, s: 'grind', price: money(EVT.price), href: '../events/index.html?via={c}', cta: 'Book a ticket', note: 'Did this in November. So fun.' },
    'grind-gift': { k: 'l', img: 'post4.jpg', t: 'Grind & Co. gift card', s: 'grind', price: 'From £10', href: '../voucher/index.html?tab=gift&s=grind&via={c}', cta: 'Buy a gift card', note: 'The easiest present.' },
    'halo-cut': { k: 'l', img: 'p9.jpg', t: SVC.name + ' at Halo Hair Studio', s: 'halo', price: money(SVC.price), href: '../book/index.html?via={c}', cta: 'Book a time', note: 'Ask for Priya.' },
    'halo-gift': { k: 'l', img: 'post4.jpg', t: 'Halo Hair Studio gift card', s: 'halo', price: 'From £25', href: '../voucher/index.html?tab=gift&via={c}', cta: 'Buy a gift card', note: 'For the person who has everything.' }
  };
  S.pages['picks'] = function () {
    if (qs.get('c') && !CREATORS[qs.get('c')]) { S.shell({ who: { seller: 'spring' } }); main().innerHTML = `<div class="sh-wrap"><div class="sh-card" style="text-align:center;padding:40px 20px"><div class="sh-big-ic sh-big-ic--amber"><i class="ph-duotone ph-magnifying-glass"></i></div><h1 class="sh-h1">We can't find that page</h1><p class="sh-p">The link may be old or mistyped.</p><div class="sh-btns" style="justify-content:center;margin-top:14px"><a class="btn btn--pink" href="../index.html">Back to the shop</a></div></div></div>`; return; }
    const cid = CREATORS[new URLSearchParams(location.search).get('c')] ? new URLSearchParams(location.search).get('c') : 'sarah', c = CREATORS[cid], fn = c.name.split(' ')[0];
    S.shell({ who: { creator: cid, title: 'My picks', sub: 'Local favourites in Manchester', home: '#' } });
    // collections the creator curates in their dashboard (shared demo storage); otherwise the starting set
    let mine = null; try { mine = ((JSON.parse(localStorage.getItem('st-sx')) || {}).cr || {}).picksBy; mine = mine && mine[cid]; } catch (e) { mine = null; }
    const DEF = [['cosy', 'Slow weekend mornings', ['beans', 'latte', 'grind-gift']], ['treat', 'Treat yourself', ['handbag', 'halo-cut', 'halo-gift']]];
    const COLS = (mine ? mine.map(m => [m.id, m.name, m.items]) : DEF).filter(col => col[2].length).map(col => [col[0], col[1], col[2].filter(k => PICK_LIB[k]).map(k => Object.assign({}, PICK_LIB[k], PICK_LIB[k].href ? { href: PICK_LIB[k].href.replace('{c}', cid) } : {}))]);
    let basket = store.get('picks-basket', []);
    main().innerHTML = `<div class="sh-wrap">
      <div class="sh-ad" role="note"><b>AD</b><span>Some links are paid. ${esc(c.name)} earns commission when you buy or book through this page. Each business sells, ships and handles its own orders.</span></div>
      <section class="sh-pk-top"><img class="sh-avatar" src="${c.img}" alt=""><div><h1 class="sh-h1" style="margin:0 0 4px">${esc(fn)}'s <em>picks</em></h1><p class="sh-p sh-muted">Things I actually use from local businesses I love. Updated monthly.</p></div><button class="btn btn--ink btn--md" id="open-basket" style="background:var(--ink);color:#fff"><i class="ph-bold ph-shopping-bag"></i>Basket <span id="bcount"></span></button></section>
      ${COLS.length ? '' : '<div class="sh-empty"><i class="ph-duotone ph-heart" style="font-size:2.4rem"></i><p>' + esc(fn) + ' hasn\'t added any picks yet. Check back soon.</p></div>'}
      <div class="sh-tabs" role="tablist">${COLS.map((col, i) => `<button class="sh-tab${i ? '' : ' is-on'}" role="tab" aria-selected="${!i}" data-col="${col[0]}">${col[1]}</button>`).join('')}</div>
      ${COLS.map((col, i) => `<div class="sh-grid3" data-pane="${col[0]}"${i ? ' hidden' : ''}>${col[2].map(it => {
        if (it.k === 'p') { const p = PRODUCTS[it.p]; return `<div class="sh-prod sh-prod--link"><div class="sh-prod-img"><img src="${img(p)}" alt="" style="object-position:${p.pos}"><span class="sh-chip sh-chip--grey">${esc(SELLERS[p.seller].name)}</span></div><div class="sh-prod-body"><h3 class="sh-h3"><a href="../product/index.html?p=${p.id}&via=${cid}">${esc(p.name)}</a></h3><div class="sh-price"><b>${money(p.price, true)}</b></div><p class="sh-small sh-muted" style="margin:0">"${esc(it.note)}"</p><button class="btn btn--pink btn--sm btn--block" style="margin-top:10px" data-add="${p.id}~${esc(it.opt)}~1">Add to basket</button></div></div>`; }
        return `<a class="sh-prod" href="${it.href}"><div class="sh-prod-img"><img src="${IMG + it.img}" alt="" style="object-position:center 25%"><span class="sh-chip sh-chip--grey">${esc(SELLERS[it.s].name)}</span></div><div class="sh-prod-body"><h3 class="sh-h3">${esc(it.t)}</h3><div class="sh-price"><b>${it.price}</b></div><p class="sh-small sh-muted" style="margin:0">"${esc(it.note)}"</p><span class="btn btn--ghost btn--sm btn--block" style="margin-top:10px">${it.cta}</span></div></a>`;
      }).join('')}</div>`).join('')}
      ${COLS.length ? `<section class="sh-pk-how" aria-label="How buying works"><div><i class="ph-duotone ph-heart"></i><span><b>Chosen by ${esc(fn)}</b>Only things ${esc(fn)} really uses.</span></div><div><i class="ph-duotone ph-shield-check"></i><span><b>Safe checkout</b>You pay each business through Social Tap.</span></div><div><i class="ph-duotone ph-storefront"></i><span><b>Support local</b>Your money goes to independent businesses.</span></div></section>` : ''}</div>`;
    const cnt = () => { $('#bcount').textContent = basket.length ? '(' + basket.reduce((a, l) => a + l.q, 0) + ')' : ''; };
    function showBasket() {
      const groups = {}; basket.forEach(l => { const s = PRODUCTS[l.p].seller; (groups[s] = groups[s] || []).push(l); });
      const body = !basket.length ? '<div class="sh-empty"><i class="ph-duotone ph-shopping-bag" style="font-size:2.4rem"></i><p>Your basket is empty. Add a product to see it here.</p></div>'
        : `<div class="sh-note"><i class="ph-duotone ph-info"></i><p>You check out separately with each business. Each one accepts, ships and refunds its own order.</p></div>` + Object.keys(groups).map(s => {
          const tot = groups[s].reduce((a, l) => a + PRODUCTS[l.p].price * l.q, 0);
          return `<div class="sh-card" style="margin-top:12px"><h3 class="sh-h3">${esc(SELLERS[s].name)}</h3>${groups[s].map(l => `<div class="sh-item"><img src="${img(PRODUCTS[l.p])}" alt=""><div><b>${esc(PRODUCTS[l.p].name)}</b><small>${esc(l.opt)} · qty ${l.q}</small></div><span class="sh-item-r">${gbp(PRODUCTS[l.p].price * l.q)}</span><button class="sh-iconbtn" data-rm="${l.p}" aria-label="Remove ${esc(PRODUCTS[l.p].name)}"><i class="ph-bold ph-trash"></i></button></div>`).join('')}
            <a class="btn btn--pink btn--sm btn--block" href="../checkout/index.html?items=${encodeURIComponent(itemsParam(groups[s]))}&via=${cid}">Check out with ${esc(SELLERS[s].name)} · ${gbp(tot)}</a></div>`;
        }).join('');
      modal({ title: 'Your basket', sub: basket.length ? Object.keys(groups).length + ' business' + (Object.keys(groups).length > 1 ? 'es' : '') : '', body, after: m => m.addEventListener('click', e => { const r = e.target.closest('[data-rm]'); if (r) { basket = basket.filter(l => l.p !== r.dataset.rm); store.set('picks-basket', basket); cnt(); showBasket(); } }) });
    }
    main().addEventListener('click', e => {
      const t = e.target.closest('[data-col]');
      if (t) S.switchTab(t, t.dataset.col);
      const a = e.target.closest('[data-add]');
      if (a) { const [p, opt] = a.dataset.add.split('~'); const ex = basket.find(l => l.p === p); if (ex) ex.q++; else basket.push({ p, opt, q: 1 }); store.set('picks-basket', basket); cnt(); toast(PRODUCTS[p].name + ' added to your basket'); }
      if (e.target.closest('#open-basket')) showBasket();
    });
    cnt();
  };

  /* ======================================================================
     P10 · Help with an order (§07B customer support: lookup, contact seller, problem, return)
     ====================================================================== */
  S.pages['help'] = function () {
    S.shell({ who: { sub: 'Help with an order' } });
    const CODE = '482913';
    main().innerHTML = `<div class="sh-narrow"><h1 class="sh-h1">Help with an <em>order</em></h1><p class="sh-p sh-muted">Find your order to track it, message the seller, report a problem or ask for a return.</p>
      <div class="sh-card" id="find"><h2 class="sh-h2">Find your order</h2>
        <div class="sh-row2">${field('Order reference', '<input class="sh-in" id="f-ref" placeholder="e.g. ST-118" data-req autocomplete="off">', 'Enter your order reference')}${field('Email used for the order', '<input class="sh-in" id="f-email" type="email" data-req>', 'Enter a valid email')}</div>
        <div class="sh-btns"><button class="btn btn--pink btn--md" id="f-go">Send me a code</button><button type="button" class="sh-link" id="f-demo"><i class="ph-bold ph-magic-wand"></i>Demo: use order ST-118</button></div>
        <p class="sh-small sh-muted" style="margin:12px 0 0">For your privacy, we send a 6-digit code to the email on the order. We never show orders to anyone else.</p></div>
      <div class="sh-card" id="verify" hidden><h2 class="sh-h2">Enter your code</h2><p class="sh-p">We've sent a 6-digit code to <b id="v-mail"></b>. It expires in 15 minutes.</p>
        ${field('Code', '<input class="sh-in" id="v-code" inputmode="numeric" maxlength="6" data-req data-min="6" style="max-width:200px;letter-spacing:.3em;font-weight:700">', 'Enter the 6 digits from the email')}
        <span class="sh-err" id="v-bad">That code doesn't match. Check the email and try again.</span>
        <div class="sh-btns"><button class="btn btn--pink btn--md" id="v-go">Find my order</button><button type="button" class="sh-link" id="v-demo"><i class="ph-bold ph-magic-wand"></i>Demo: the code is ${CODE}</button></div></div>
      <div id="found"></div>
      <div class="sh-card sh-card--soft" style="margin-top:16px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><i class="ph-duotone ph-lifebuoy" style="font-size:2rem;color:var(--pink)"></i><div style="flex:1;min-width:200px"><h2 class="sh-h3">Still stuck?</h2><p class="sh-p sh-small" style="margin:0">If the seller hasn't sorted it within 3 working days, Social Tap support steps in.</p></div><button class="btn btn--ghost btn--sm" data-chat="I need help with an order the seller hasn't sorted">Chat with Social Tap support</button></div></div>`;
    let ref = '';
    $('#f-demo').addEventListener('click', () => { $('#f-ref').value = 'ST-118'; $('#f-email').value = 'sarah.jones@example.com'; });
    $('#v-demo').addEventListener('click', () => { $('#v-code').value = CODE; });
    $('#f-go').addEventListener('click', () => {
      if (!S.check($('#find'))) return;
      ref = $('#f-ref').value.trim().toUpperCase();
      const e = $('#f-email').value.trim(); $('#v-mail').textContent = e[0] + '•••' + e.slice(e.indexOf('@'));
      $('#find').hidden = true; $('#verify').hidden = false; $('#v-code').focus();
    });
    function show(id, act) {
      const o = getOrder(id) || Object.assign({}, keep(DEMO_ORDER), { id });
      const pr = price(o.items, o.code, o.method), sel = SELLERS[pr.seller];
      $('#find').hidden = true; $('#verify').hidden = true;
      $('#found').innerHTML = `<div class="sh-card"><div class="sh-section-head"><h2 class="sh-h2">Order ${o.id}</h2><span class="sh-chip sh-chip--green">Delivered Wed 25 Mar</span></div>
        <div class="sh-item"><img src="${img(PRODUCTS[o.items[0].p])}" alt=""><div><b>${esc(lineName(o.items[0]))}</b><small>Sold by ${esc(sel.legal)} · paid ${gbp(pr.total)}</small></div></div>
        <div class="sh-opts sh-opts--2">
          <a class="sh-opt" href="../order/index.html?id=${o.id}&st=delivered"><span class="sh-opt-ic"><i class="ph-duotone ph-map-pin-line"></i></span><span><b>Track this order</b><small>See every step and email</small></span></a>
          <button class="sh-opt" data-chat="About my order ${o.id}"><span class="sh-opt-ic"><i class="ph-duotone ph-chat-circle-dots"></i></span><span><b>Message ${esc(sel.name)}</b><small>Usually replies within a few hours</small></span></button>
          <button class="sh-opt" id="do-problem"><span class="sh-opt-ic"><i class="ph-duotone ph-warning"></i></span><span><b>Report a problem</b><small>Damaged, missing or wrong item</small></span></button>
          <button class="sh-opt" id="do-return"><span class="sh-opt-ic"><i class="ph-duotone ph-arrow-u-up-left"></i></span><span><b>Request a return</b><small>Free returns until Fri 24 Apr 2026</small></span></button></div></div>`;
      $('#do-problem').addEventListener('click', () => problem(o, sel));
      $('#do-return').addEventListener('click', () => ret(o, sel, pr));
      if (act === 'problem') problem(o, sel); else if (act === 'return') ret(o, sel, pr);
    }
    function problem(o, sel) {
      modal({ title: 'Report a problem', sub: 'Order ' + o.id + ' · ' + sel.name, body: `<div class="sh-opts sh-opts--2" role="radiogroup">${[['damaged', 'It arrived damaged'], ['missing', 'It hasn\'t arrived'], ['wrong', 'Wrong item or size'], ['other', 'Something else']].map((x, i) => `<label class="sh-opt"><input type="radio" name="pb" value="${x[0]}"><span><b>${x[1]}</b></span></label>`).join('')}</div><span class="sh-err" id="pb-err">Choose what went wrong.</span>
        <div style="margin-top:14px">${field('What happened?', '<textarea class="sh-in" id="pb-txt" placeholder="A few words help the seller sort it faster"></textarea>', '', 'optional')}</div><button type="button" class="btn btn--ghost btn--sm" id="pb-photo"><i class="ph-bold ph-camera"></i>Add a photo</button> <span id="pb-ph" class="sh-small sh-muted"></span>`,
        foot: '<button class="btn btn--ghost btn--sm" data-x>Cancel</button><button class="btn btn--pink btn--sm" id="pb-go">Send to ' + esc(sel.name) + '</button>',
        after: m => {
          m.addEventListener('change', e => { if (e.target.name === 'pb') { $$('.sh-opt', m).forEach(l => l.classList.toggle('is-on', l.contains(e.target))); $('#pb-err', m).classList.remove('is-on'); } });
          $('#pb-photo', m).addEventListener('click', () => { $('#pb-ph', m).textContent = 'photo-1.jpg added'; });
          $('#pb-go', m).addEventListener('click', () => {
            if (!$('input[name=pb]:checked', m)) { $('#pb-err', m).classList.add('is-on'); return; }
            const cs = 'CS-' + (4400 + S.nextId('case', 10));
            modal({ title: 'Problem reported', sub: 'Case ' + cs, body: `<div class="sh-center"><div class="sh-big-ic sh-big-ic--green"><i class="ph-duotone ph-check-circle"></i></div><p class="sh-p">${esc(sel.name)} has your report and will reply within 1 working day. We've emailed you a copy.</p><p class="sh-small sh-muted">Not sorted in 3 working days? Social Tap support steps in automatically.</p></div>`, foot: '<button class="btn btn--pink btn--sm" data-x>Done</button>' });
          });
        } });
    }
    function ret(o, sel, pr) {
      modal({ title: 'Request a return', sub: 'Order ' + o.id + ' · free returns until Fri 24 Apr 2026', body: `<div class="sh-item"><img src="${img(PRODUCTS[o.items[0].p])}" alt=""><div><b>${esc(lineName(o.items[0]))}</b><small>Refund ${gbp(pr.total)} to ${esc(o.card)}</small></div></div>
        ${field('Why are you returning it?', '<select class="sh-in" id="r-why" data-req><option value="">Choose a reason</option><option>Doesn\'t fit</option><option>Not as described</option><option>Changed my mind</option><option>Faulty</option></select>', 'Choose a reason')}
        <div class="sh-field"><span>How will you send it back?</span><div class="sh-opts sh-opts--2 sh-opts--stack"><label class="sh-opt is-on"><input type="radio" name="rm" checked><span><b>Post Office drop-off</b><small>Free · QR label, no printer needed</small></span></label><label class="sh-opt"><input type="radio" name="rm"><span><b>Return in store</b><small>Free · ${esc(sel.addr)}</small></span></label></div></div>`,
        foot: '<button class="btn btn--ghost btn--sm" data-x>Cancel</button><button class="btn btn--pink btn--sm" id="r-go">Request return</button>',
        after: m => {
          m.addEventListener('change', e => { if (e.target.name === 'rm') $$('.sh-opt', m).forEach(l => l.classList.toggle('is-on', l.contains(e.target))); });
          $('#r-go', m).addEventListener('click', () => {
            if (!S.check(m)) return;
            const rt = 'RT-' + o.id.slice(3) + '-1';
            modal({ title: 'Return requested', sub: rt, body: `<div class="sh-center"><div class="sh-qr" style="margin:0 auto 12px">${S.qr(rt)}</div><p class="sh-p">Show this QR code at any Post Office counter. We've emailed it to you too.</p><p class="sh-small sh-muted">Your refund of ${gbp(pr.total)} is sent once ${esc(sel.name)} receives the item, usually within 5 working days.</p></div>`, foot: '<button class="btn btn--pink btn--sm" data-x>Done</button>' });
          });
        } });
    }
    $('#v-go').addEventListener('click', () => {
      $('#v-bad').classList.remove('is-on');
      if (!S.check($('#verify'))) return;
      if ($('#v-code').value.trim() !== CODE) { $('#v-bad').classList.add('is-on'); return; }
      show(ref);
    });
    if (qs.get('id')) show(qs.get('id').toUpperCase(), qs.get('do'));   // arrived from the order page (already verified there)
  };
})();
