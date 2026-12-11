/* Evarisse & Co — conversion demos (product page, cart drawer, full journey) */
(function () {
  'use strict';
  const body = document.body;
  const MODE = body.dataset.mode || 'product';
  const A = body.dataset.assets || '../assets/';
  const EMBED = new URLSearchParams(location.search).has('embed');
  if (EMBED) body.classList.add('embed');

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const fmt = n => '£' + (Math.round(n * 100) / 100).toFixed(2);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- Products (real titles, prices and photos from evarisseco.com) ---------- */
  const RS = ['6 (UK L)', '7 (UK N)', '8 (UK P)', '9 (UK R)', '10 (UK T)'];
  const mk = (id, h, t, cat, stone, extra = {}) =>
    Object.assign({ id, h, t, cat, stone, price: 24.95, img: [A + h + '-1.jpg', A + h + '-2.jpg'] }, extra);
  const P = [
    mk('solitaire', 'gold-amethyst-solitaire-ring', 'Gold Amethyst Solitaire Ring', 'Rings', 'Amethyst', { sizes: RS }),
    mk('amhoop', 'gold-amethyst-hoop-earrings', 'Gold Amethyst Hoop Earrings', 'Earrings', 'Amethyst'),
    mk('amhalo', 'gold-amethyst-halo-earrings', 'Gold Amethyst Halo Earrings', 'Earrings', 'Amethyst'),
    mk('emtear', 'gold-emerald-teardrop-necklace', 'Gold Emerald Teardrop Necklace', 'Necklaces', 'Emerald'),
    mk('amcrown', 'gold-amethyst-crown-earrings', 'Gold Amethyst Crown Earrings', 'Earrings', 'Amethyst'),
    mk('pearlstud', 'gold-pearl-stud-earrings', 'Gold Pearl Stud Earrings', 'Earrings', 'Pearl'),
    mk('emstation', 'gold-emerald-station-bracelet', 'Gold Emerald Station Bracelet', 'Bracelets', 'Emerald'),
    mk('amleaf', 'gold-amethyst-leaf-ring', 'Gold Amethyst Leaf Ring', 'Rings', 'Amethyst', { sizes: RS }),
    mk('emhoop', 'gold-emerald-hoop-earrings', 'Gold Emerald Hoop Earrings', 'Earrings', 'Emerald'),
    mk('heartpearl', 'gold-heart-pearl-drop-earrings', 'Gold Heart Pearl Drop Earrings', 'Earrings', 'Pearl'),
    mk('rubystar', 'silver-ruby-star-pendant-necklace', 'Silver Ruby Star Pendant Necklace', 'Necklaces', 'Ruby'),
    mk('emhalob', 'gold-emerald-halo-bracelet', 'Gold Emerald Halo Bracelet', 'Bracelets', 'Emerald'),
    mk('emmini', 'gold-emerald-minimalist-necklace', 'Gold Emerald Minimalist Necklace', 'Necklaces', 'Emerald'),
    mk('emset', 'gold-emerald-ring-set', 'Gold Emerald Ring Set', 'Sets', 'Emerald', { price: 34.95, set: true }),
  ];
  const byId = id => P.find(p => p.id === id);
  const tone = p => (p.t.startsWith('Silver') ? 'silver-tone' : 'gold-tone');
  const stoneWord = p => (p.stone === 'Pearl' ? 'pearl-style' : p.stone.toLowerCase() + '-coloured');
  const blurb = p => ({
    Rings: `A ${stoneWord(p)} stone on a fine ${tone(p)} band. Lovely on its own and easy to stack with simpler pieces.`,
    Earrings: `${stoneWord(p).replace(/^./, c => c.toUpperCase())} detail in a ${tone(p)} finish. Light enough for all-day wear, pretty enough for evenings out.`,
    Necklaces: `A delicate ${tone(p)} chain with a ${stoneWord(p)} pendant that sits just right with open necklines.`,
    Bracelets: `A ${tone(p)} bracelet set with ${stoneWord(p)} stones that catch the light as you move.`,
    Sets: `A matching set in a ${tone(p)} finish, ready to give just as it is.`,
  }[p.cat]);
  const hook = p => ({
    Rings: 'The everyday ring that still feels like a gift.',
    Earrings: 'The pair she’ll reach for every morning.',
    Necklaces: 'A little sparkle, right where it’s noticed.',
    Bracelets: 'Made to be stacked, worn and loved.',
    Sets: 'One box, one complete look.',
  }[p.cat]);
  const pairsFor = (p, exclude = []) => {
    const pool = P.filter(x => x.id !== p.id && !x.set && !x.sizes && !exclude.includes(x.id));
    return pool.sort((a, b) => (b.stone === p.stone) - (a.stone === p.stone));
  };

  /* ---------- Offer rules (same as the live store) ---------- */
  const tierPct = n => (n >= 4 ? 30 : n >= 3 ? 25 : n >= 2 ? 20 : 0);
  const POUCH = 2.95;

  /* ---------- State ---------- */
  let cart = [];
  let pouchPaid = false;
  let gift = { on: false, msg: '' };
  let lastPct = 0;
  let view = 'product';
  let pdp = { id: 'solitaire', size: null, n: 1, picks: [], pouch: false };

  const eligibleN = () => cart.reduce((s, l) => s + (byId(l.id).set ? 0 : l.qty), 0);
  function totals() {
    const n = eligibleN(), pct = tierPct(n);
    let sub = 0, elig = 0;
    cart.forEach(l => { const p = byId(l.id); sub += p.price * l.qty; if (!p.set) elig += p.price * l.qty; });
    const save = Math.round(elig * pct) / 100;
    const pouch = n >= 2 ? 0 : (pouchPaid ? POUCH : 0);
    return { n, pct, sub, save, pouch, total: sub - save + pouch, count: cart.reduce((s, l) => s + l.qty, 0) };
  }
  function addLine(id, size, qty = 1) {
    const key = id + '|' + (size || '');
    const ex = cart.find(l => l.key === key);
    if (ex) ex.qty += qty; else cart.push({ key, id, size, qty });
  }

  /* ---------- Icons ---------- */
  const I = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 8h16M4 16h16"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/></svg>',
    ret: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9zm0 0c2-4 6-4 6-1.5S14 9 12 9z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m5 12 5 5 9-10"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg>',
    ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="8" width="18" height="8" rx="1"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 5l-7 7 7 7"/></svg>',
  };
  const payPills = '<div class="pay"><span>Apple&nbsp;Pay</span><span>G&nbsp;Pay</span><span>PayPal</span><span>Visa</span><span>Mastercard</span><span>Amex</span></div>';

  /* ---------- Shell ---------- */
  const device = $('.device');
  const screen = $('#screen');
  const isFramed = () => matchMedia('(min-width: 700px)').matches && !EMBED;
  device.insertAdjacentHTML('beforeend', `
    <div class="scrim" data-act="close"></div>
    <aside class="drawer" aria-label="Your bag" aria-hidden="true"></aside>
    <div class="sheet" aria-hidden="true"><div class="sheet-in"></div></div>
    <div class="sticky" aria-hidden="true"></div>
    <div class="toast" role="status"></div>`);
  const drawer = $('.drawer', device), sheet = $('.sheet', device), sticky = $('.sticky', device), toastEl = $('.toast', device);

  const ann = `<div class="ann"><div class="ann-track">
      <span class="on">Buy 2 save 20% · Buy 3 save 25% · Buy 4+ save 30%</span>
      <span>Free velvet gift pouch with 2 or more pieces</span>
      <span>Free tracked UK delivery · 30-day returns</span></div></div>`;
  const header = () => `<header class="hd">
      <span class="ic">${I.menu}</span><span class="ic">${I.search}</span>
      <button class="logo" data-act="home" aria-label="Evarisse & Co home"><img src="${A}logo.png" alt="Evarisse & Co"></button>
      <span class="ic ic-ghost"></span>
      <button class="ic bag" data-act="open" aria-label="Open bag">${I.bag}<span class="bag-n">${totals().count}</span></button>
    </header>`;
  const footer = `<footer class="ft"><img src="${A}logo.png" alt="Evarisse & Co"><p>Free tracked UK delivery · 30-day returns · support@evarisseco.com</p></footer>`;

  /* ---------- Views ---------- */
  function cardHTML(p) {
    return `<article class="pc">
      <button class="pc-img" data-act="pdp" data-id="${p.id}" aria-label="${esc(p.t)}">
        <img src="${p.img[0]}" alt="${esc(p.t)}" loading="lazy"><img class="alt" src="${p.img[1]}" alt="" loading="lazy">
        ${p.set ? '<span class="pc-tag">Set · not in multi-buy</span>' : ''}
      </button>
      <div class="pc-b"><button class="pc-t" data-act="pdp" data-id="${p.id}">${esc(p.t)}</button>
        <div class="pc-r"><span>${fmt(p.price)}</span>
        <button class="qa" data-act="${p.sizes ? 'pdp' : 'quick'}" data-id="${p.id}" aria-label="Add ${esc(p.t)}">${I.plus}</button></div></div>
    </article>`;
  }
  function collectionView(filter = 'All') {
    const cats = ['All', 'Earrings', 'Rings', 'Necklaces', 'Bracelets', 'Sets'];
    const list = P.filter(p => filter === 'All' || p.cat === filter);
    return `<section class="col-hero">
        <p class="eyebrow">Gifts they’ll keep</p>
        <h1>Pieces she’ll make<br>her own</h1>
        <p class="sub">Mix any pieces you love. The more you choose, the more you save.</p>
        <div class="tiers">
          <div><b>2</b><span>20% off<br><em>+ free pouch</em></span></div>
          <div class="pop"><i>Most popular</i><b>3</b><span>25% off<br><em>+ free pouch</em></span></div>
          <div><b>4+</b><span>30% off<br><em>+ free pouch</em></span></div>
        </div>
        <p class="fine">Applied automatically in your bag · jewellery sets not included</p>
      </section>
      <div class="filters">${cats.map(c => `<button class="${c === filter ? 'on' : ''}" data-act="filter" data-f="${c}">${c}</button>`).join('')}</div>
      <section class="grid">${list.map(cardHTML).join('')}</section>`;
  }

  function mbPrice(n, p) { return Math.round(p.price * n * (100 - tierPct(n))) / 100; }
  function productView(id) {
    const p = byId(id);
    const pairs = pairsFor(p);
    const mbOpts = [1, 2, 3, 4].map(n => {
      const full = p.price * n, now = mbPrice(n, p);
      const label = n === 1 ? 'Just this piece' : `Save ${tierPct(n)}% + free gift pouch`;
      return `<button class="mbo${pdp.n === n ? ' on' : ''}${n === 3 ? ' pop' : ''}" data-act="mb" data-n="${n}">
          ${n === 3 ? '<i class="pop-tag">Most popular</i>' : ''}
          <span class="radio"></span>
          <span class="mbo-t"><b>${n === 4 ? '4+' : n} piece${n > 1 ? 's' : ''}</b><small>${label}</small></span>
          <span class="mbo-p">${n > 1 ? `<s>${fmt(full)}</s>` : ''}<b>${fmt(now)}</b>${n > 1 ? `<small>${fmt(now / n)} each</small>` : ''}</span>
        </button>`;
    }).join('');
    const sizes = p.sizes ? `<div class="blk sz">
        <div class="row-lbl"><span>Ring size <em class="sz-sel">${pdp.size ? 'UK ' + pdp.size.match(/UK (\w)/)[1] : 'Choose your size'}</em></span>
        <button class="lnk" data-act="sizeguide">${I.ruler} Size guide</button></div>
        <div class="chips">${p.sizes.map(s => `<button class="${pdp.size === s ? 'on' : ''}" data-act="size" data-s="${s}"><b>${s.match(/UK (\w)/)[1]}</b><small>US ${s.split(' ')[0]}</small></button>`).join('')}</div>
        <p class="fine">Between sizes? Pick the larger one. Exchanges are free within 30 days.</p>
      </div>` : '';
    const mb = p.set ? `<div class="blk note-set">${I.gift}<p>Jewellery sets are a complete look on their own, so they’re not part of the multi-buy offer.</p></div>` :
      `<div class="blk mb">
        <div class="row-lbl"><span>Mix &amp; match and save</span><small>Any pieces you like</small></div>
        <div class="mb-opts">${mbOpts}</div>
        <div class="mb-pick"${pdp.n > 1 ? '' : ' hidden'}>
          <div class="row-lbl"><span>Choose your other piece${pdp.n > 2 ? 's' : ''}</span><small class="cnt"></small></div>
          <div class="pick-row">${pairs.slice(0, 8).map(x => `<button class="pk" data-act="pick" data-id="${x.id}"><span class="pk-i"><img src="${x.img[0]}" alt="" loading="lazy"><i>${I.check}</i></span><span class="pk-t">${esc(x.t)}</span></button>`).join('')}</div>
        </div>
        <p class="fine">Discount applied automatically in your bag · jewellery sets not included</p>
      </div>`;
    return `<div class="pdp">
      <div class="gal">
        <div class="gal-track">${p.img.concat(pairs[0] ? [] : []).map((src, i) => `<img src="${src}" alt="${esc(p.t)} photo ${i + 1}"${i ? ' loading="lazy"' : ''}>`).join('')}</div>
        <div class="gal-dots">${p.img.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>
        ${view === 'product' && MODE === 'journey' ? `<button class="gal-back" data-act="home" aria-label="Back">${I.back}</button>` : ''}
      </div>
      <div class="pi">
        <p class="eyebrow">${p.cat === 'Sets' ? 'Jewellery set' : p.cat.replace(/s$/, '')} · ${tone(p).replace('-', ' ')}</p>
        <h1 class="pt">${esc(p.t)}</h1>
        <div class="pp"><span class="price">${fmt(p.price)}</span>${p.set ? '' : `<span class="each">or ${fmt(mbPrice(3, p) / 3)} each when you buy 3</span>`}</div>
        <p class="hook">${hook(p)}</p>
        <p class="blurb">${blurb(p)}</p>
        <ul class="ticks"><li>${I.check}Free tracked UK delivery</li><li>${I.check}30-day returns</li><li>${I.check}Gift-ready</li></ul>
        ${sizes}${mb}
        <label class="blk pouch"${p.set ? ' hidden' : ''}>
          <span class="pouch-i">${pouchSVG()}</span>
          <span class="pouch-t"><b>Velvet gift pouch</b><small class="pouch-s"></small></span>
          <span class="tog"><input type="checkbox" data-act="pouch"${pdp.pouch ? ' checked' : ''}><i></i></span>
        </label>
        <button class="atc" data-act="atc"><span class="atc-l">Add to bag</span><span class="atc-p"></span></button>
        <div class="trust">
          <div>${I.truck}<span>Free tracked<br>UK delivery</span></div>
          <div>${I.ret}<span>30-day<br>returns</span></div>
          <div>${I.lock}<span>Secure<br>checkout</span></div>
        </div>
        ${payPills}
        <div class="acc">
          <details open><summary>Description</summary><div><p>${blurb(p)}</p><ul><li>Finish: ${tone(p)}</li><li>Stone colour: ${p.stone.toLowerCase()}</li><li>${p.sizes ? 'UK ring sizes L to T' : 'One size'}</li></ul></div></details>
          <details><summary>Materials &amp; care</summary><div><ul><li>Take off before swimming, showering or the gym</li><li>Perfume and lotion first, jewellery last</li><li>Store in its pouch, away from other pieces</li><li>Wipe gently with a soft, dry cloth</li></ul></div></details>
          <details><summary>Size &amp; fit</summary><div>${p.sizes ? `<p>Available in UK sizes L to T. Not sure? <button class="lnk" data-act="sizeguide">Open the size guide</button></p>` : '<p>One size, comfortable for everyday wear.</p>'}</div></details>
          <details><summary>Delivery &amp; returns</summary><div><ul><li>Free tracked UK delivery with Royal Mail</li><li>Exchange or return within 30 days</li><li>Questions? support@evarisseco.com, we reply within 24 hours</li></ul></div></details>
        </div>
      </div>
      <section class="sec look">
        <div class="sec-h"><p class="eyebrow">Complete the look</p><h2>Pairs beautifully with this</h2><p class="sub">Add one and your bag unlocks 20% off plus a free gift pouch.</p></div>
        <div class="rail">${pairs.slice(0, 6).map(x => `<article class="rc"><button class="rc-i" data-act="pdp" data-id="${x.id}"><img src="${x.img[0]}" alt="${esc(x.t)}" loading="lazy"></button><p>${esc(x.t)}</p><div class="rc-r"><span>${fmt(x.price)}</span><button data-act="quick" data-id="${x.id}">${I.plus}Add</button></div></article>`).join('')}</div>
      </section>
      <section class="sec giftsec">
        <div class="gift-art">${pouchSVG(true)}</div>
        <p class="eyebrow">Ready to give</p>
        <h2>Wrapped in velvet,<br>free with 2+ pieces</h2>
        <p class="sub">Choose any two pieces and we’ll add a soft velvet pouch at no cost. You can write a gift message in your bag.</p>
        <div class="steps"><div><b>1</b><span>Pick 2 or more pieces</span></div><div><b>2</b><span>Pouch added free</span></div><div><b>3</b><span>Add your message</span></div></div>
      </section>
      <section class="sec rev">
        <div class="sec-h"><p class="eyebrow">Reviews</p><h2>What customers say about this piece</h2></div>
        <div class="rev-box">
          <span class="badge">Layout preview</span>
          <p>Your real reviews for <b>this</b> product show here, pulled from your reviews app. Each one shows the customer’s photo, the piece they bought and a verified-buyer badge.</p>
          <div class="rev-sk"><i></i><i></i><i class="s"></i></div>
          <div class="rev-sk"><i></i><i></i><i class="s"></i></div>
        </div>
      </section>
    </div>`;
  }

  function checkoutView() {
    const t = totals();
    return `<div class="co">
      <button class="co-back" data-act="home">${I.back} Back to shop</button>
      <p class="eyebrow">Checkout preview</p>
      <h1>Your savings carry straight through</h1>
      <p class="sub">In the live store this is your normal Shopify checkout. Nothing about it changes, the discount and pouch are already applied.</p>
      <div class="co-x"><span class="apple">Apple Pay</span><span class="pp">PayPal</span><span class="gp">G Pay</span></div>
      <div class="co-card">
        ${cart.map(l => { const p = byId(l.id); return `<div class="co-l"><span class="co-i"><img src="${p.img[0]}" alt=""><b>${l.qty}</b></span><span class="co-t">${esc(p.t)}${l.size ? `<small>Size ${esc(l.size)}</small>` : ''}</span><span>${fmt(p.price * l.qty)}</span></div>`; }).join('')}
        ${t.n >= 2 ? `<div class="co-l"><span class="co-i pouch-sm">${pouchSVG()}</span><span class="co-t">Velvet gift pouch<small>Free with 2+ pieces</small></span><span>£0.00</span></div>` : pouchPaid ? `<div class="co-l"><span class="co-i pouch-sm">${pouchSVG()}</span><span class="co-t">Velvet gift pouch</span><span>${fmt(POUCH)}</span></div>` : ''}
        <div class="co-sum">
          <div><span>Subtotal</span><span>${fmt(t.sub + t.pouch)}</span></div>
          ${t.save ? `<div class="g"><span>Multi-buy ${t.pct}% off</span><span>−${fmt(t.save)}</span></div>` : ''}
          <div><span>Tracked UK delivery</span><span>Free</span></div>
          ${gift.on && gift.msg ? `<div><span>Gift message</span><span>Added</span></div>` : ''}
          <div class="tt"><span>Total</span><span><small>GBP</small> ${fmt(t.total)}</span></div>
        </div>
      </div>
      <button class="btn-dark" data-act="restart">Start the journey again</button>
    </div>`;
  }

  function pouchSVG(big) {
    return `<svg class="pouch-svg${big ? ' big' : ''}" viewBox="0 0 120 120" aria-hidden="true">
      <defs><linearGradient id="vg${big ? 'b' : 's'}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2c4a3f"/><stop offset="1" stop-color="#16271f"/></linearGradient></defs>
      <path d="M30 44c-4 22-6 44 2 58 6 9 50 9 56 0 8-14 6-36 2-58z" fill="url(#vg${big ? 'b' : 's'})"/>
      <path d="M28 44c10-6 54-6 64 0-4 6-60 6-64 0z" fill="#1e352c"/>
      <path d="M32 40c8 4 48 4 56 0" stroke="#d1a972" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M60 46c-6 6-12 14-10 22M60 46c6 6 12 14 10 22" stroke="#d1a972" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="49.5" cy="70" r="3" fill="#d1a972"/><circle cx="70.5" cy="70" r="3" fill="#d1a972"/>
      <path d="M44 30c4-8 10-12 16-12s12 4 16 12" stroke="#2c4a3f" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>
    </svg>`;
  }

  /* ---------- Render ---------- */
  function render(v, arg) {
    view = v;
    let inner = '';
    if (v === 'collection') inner = collectionView(arg);
    else if (v === 'product') inner = productView(pdp.id);
    else if (v === 'checkout') inner = checkoutView();
    screen.innerHTML = (v === 'checkout' ? '' : ann) + header() + inner + footer;
    if (isFramed()) screen.scrollTop = 0; else window.scrollTo(0, 0);
    if (v === 'product') bindPdp();
    stickyObserve();
  }

  /* Announcement rotation */
  setInterval(() => {
    const spans = $$('.ann-track span', screen);
    if (!spans.length) return;
    const i = spans.findIndex(s => s.classList.contains('on'));
    spans[i].classList.remove('on');
    spans[(i + 1) % spans.length].classList.add('on');
  }, 3400);

  /* ---------- Product page logic ---------- */
  function bindPdp() {
    const p = byId(pdp.id);
    const pairs = pairsFor(p);
    if (pdp.picks.length === 0 || pdp.picks.some(id => !pairs.find(x => x.id === id))) {
      pdp.picks = pairs.slice(0, Math.max(0, pdp.n - 1)).map(x => x.id);
    }
    // gallery dots
    const tr = $('.gal-track', screen), dots = $$('.gal-dots i', screen);
    tr.addEventListener('scroll', () => {
      const i = Math.round(tr.scrollLeft / tr.clientWidth);
      dots.forEach((d, k) => d.classList.toggle('on', k === i));
    }, { passive: true });
    updatePdp();
  }
  function updatePdp() {
    const p = byId(pdp.id);
    $$('.mbo', screen).forEach(b => b.classList.toggle('on', +b.dataset.n === pdp.n));
    const pick = $('.mb-pick', screen);
    if (pick) {
      pick.hidden = pdp.n === 1;
      const need = pdp.n - 1;
      $$('.pk', pick).forEach(b => b.classList.toggle('on', pdp.picks.includes(b.dataset.id)));
      $('.cnt', pick).textContent = `${pdp.picks.length} of ${need} chosen`;
      $('.row-lbl span', pick).textContent = need === 1 ? 'Choose your other piece' : `Choose your other ${need} pieces`;
    }
    const s = $('.pouch-s', screen), cb = $('.pouch input', screen);
    if (s) {
      if (pdp.n > 1) { s.innerHTML = '<b class="free">Included free</b> with your multi-buy'; cb.checked = true; cb.disabled = true; }
      else { s.textContent = `+${fmt(POUCH)} · free with 2 or more pieces`; cb.disabled = false; cb.checked = pdp.pouch; }
    }
    const price = p.set ? p.price : pdp.n > 1 ? mbPrice(pdp.n, p) : p.price + (pdp.pouch ? POUCH : 0);
    const lbl = pdp.n > 1 ? `Add ${pdp.n} pieces to bag` : 'Add to bag';
    $('.atc-l', screen).textContent = lbl;
    $('.atc-p', screen).textContent = fmt(price);
    sticky.innerHTML = `<img src="${p.img[0]}" alt=""><div><b>${esc(p.t)}</b><span>${pdp.n > 1 ? `${pdp.n} pieces · ` : ''}${fmt(price)}</span></div><button data-act="atc">${lbl.replace(' to bag', '')}</button>`;
  }
  function doAtc(btn) {
    const p = byId(pdp.id);
    if (p.sizes && !pdp.size) {
      const sz = $('.sz', screen);
      sz.scrollIntoView({ behavior: 'smooth', block: 'center' });
      sz.classList.remove('shake'); void sz.offsetWidth; sz.classList.add('shake');
      toast('Please choose your ring size first');
      return;
    }
    if (!p.set && pdp.n > 1 && pdp.picks.length < pdp.n - 1) {
      $('.mb-pick', screen).scrollIntoView({ behavior: 'smooth', block: 'center' });
      toast(`Choose ${pdp.n - 1 - pdp.picks.length} more piece${pdp.n - 1 - pdp.picks.length > 1 ? 's' : ''} to complete your set`);
      return;
    }
    addLine(p.id, pdp.size);
    if (!p.set && pdp.n > 1) pdp.picks.forEach(id => addLine(id, null));
    if (pdp.n === 1 && pdp.pouch) pouchPaid = true;
    const main = $('.atc', screen);
    main.classList.add('done');
    $('.atc-l', main).innerHTML = `${I.check} Added to your bag`;
    setTimeout(() => { main.classList.remove('done'); updatePdp(); }, 1600);
    refreshBag();
    setTimeout(() => openDrawer(), 380);
  }

  /* ---------- Sticky add-to-bag ---------- */
  let stickyTick = false;
  function stickyCheck() {
    stickyTick = false;
    const target = $('.atc', screen);
    if (!target || view !== 'product') { sticky.classList.remove('show'); return; }
    const top = isFramed() ? screen.getBoundingClientRect().top : 0;
    sticky.classList.toggle('show', target.getBoundingClientRect().bottom < top);
  }
  function onScroll() { if (!stickyTick) { stickyTick = true; requestAnimationFrame(stickyCheck); } }
  screen.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  function stickyObserve() { sticky.classList.remove('show'); onScroll(); }

  /* ---------- Cart drawer ---------- */
  function progressHTML(t) {
    const n = t.n;
    const msg = n === 0 ? 'Mix any <b>2 pieces</b> to save <b>20%</b> + get a free gift pouch'
      : n === 1 ? 'Add <b>1 more piece</b> for <b>20% off</b> + a free gift pouch'
      : n === 2 ? '<b>20% off</b> + free pouch unlocked · 1 more for <b>25%</b>'
      : n === 3 ? '<b>25% off</b> unlocked. Add 1 more for <b>30% off</b>'
      : 'Best saving unlocked: <b>30% off</b> every piece';
    const fill = Math.min(n, 4) / 4 * 100;
    const node = (k, top, sub, ic) => `<div class="pg-n${n >= k ? ' on' : ''}" style="left:${k / 4 * 100}%"><i>${n >= k ? I.check : ic || ''}</i><span><b>${top}</b>${sub}</span></div>`;
    return `<div class="pg${n >= 2 ? ' won' : ''}">
      <p class="pg-m">${msg}</p>
      <div class="pg-bar"><div class="pg-f" style="width:${fill}%"></div>
        ${node(2, '20% off', '+ pouch', I.gift)}${node(3, '25% off', '3 pieces')}${node(4, '30% off', '4+ pieces')}
      </div>
      ${t.save ? `<p class="pg-s">${I.spark} You’re saving <b>${fmt(t.save)}</b> on this order</p>` : ''}
    </div>`;
  }
  function drawerHTML() {
    const t = totals();
    const inCart = cart.map(l => l.id);
    const ref = cart.length ? byId(cart[0].id) : byId('solitaire');
    const ups = pairsFor(ref, inCart).slice(0, 6);
    const nextPct = tierPct(t.n + 1);
    const hint = nextPct > t.pct ? `Unlocks ${nextPct}% off` : t.n >= 4 ? '30% off applies' : '';
    const head = `<div class="dr-hd"><h2>Your bag <span>${t.count}</span></h2><button class="ic" data-act="close" aria-label="Close bag">${I.close}</button></div>`;
    if (!cart.length) {
      return head + `<div class="dr-body empty">
        ${progressHTML(t)}
        <div class="em">${pouchSVG(true)}<h3>Your bag is empty</h3><p>Looking for a gift? Start with one of these.</p>
        <div class="em-c"><button data-act="gocol" data-f="Earrings">Earrings</button><button data-act="gocol" data-f="Necklaces">Necklaces</button><button data-act="gocol" data-f="Rings">Rings</button><button data-act="gocol" data-f="Bracelets">Bracelets</button></div></div>
        <div class="ups"><h3>Bestsellers</h3><div class="ups-r">${ups.map(upHTML.bind(null, 'Unlocks 20% off with one more')).join('')}</div></div>
      </div>`;
    }
    const lines = cart.map(l => {
      const p = byId(l.id);
      const each = p.set ? p.price : p.price * (100 - t.pct) / 100;
      return `<div class="li" data-key="${l.key}">
        <img src="${p.img[0]}" alt="">
        <div class="li-b"><p class="li-t">${esc(p.t)}</p>
          <p class="li-o">${l.size ? 'Size ' + esc(l.size) : p.set ? '<span class="tag">Set · not in multi-buy</span>' : tone(p)}</p>
          <div class="li-r"><div class="qty"><button data-act="dec" aria-label="Less">−</button><span>${l.qty}</span><button data-act="inc" aria-label="More">+</button></div>
          <div class="li-p">${!p.set && t.pct ? `<s>${fmt(p.price * l.qty)}</s>` : ''}<b>${fmt(each * l.qty)}</b></div></div>
        </div>
        <button class="li-x" data-act="rm" aria-label="Remove">${I.trash}</button>
      </div>`;
    }).join('');
    const pouchLine = t.n >= 2
      ? `<div class="li pouch-li in"><span class="pouch-sm">${pouchSVG()}</span><div class="li-b"><p class="li-t">Velvet gift pouch</p><p class="li-o">Unlocked with 2+ pieces</p></div><div class="li-p"><s>${fmt(POUCH)}</s><b class="free">FREE</b></div></div>`
      : `<label class="pouch-offer"><span class="pouch-sm">${pouchSVG()}</span><span><b>Add a velvet gift pouch · ${fmt(POUCH)}</b><small>Or add 1 more piece and it’s free</small></span><span class="tog"><input type="checkbox" data-act="pouchcart"${pouchPaid ? ' checked' : ''}><i></i></span></label>`;
    return head + `<div class="dr-body">
      ${progressHTML(t)}
      <div class="lis">${lines}${pouchLine}</div>
      <div class="ups"><h3>Complete the look</h3><div class="ups-r">${ups.map(upHTML.bind(null, hint)).join('')}</div></div>
      <div class="gift${gift.on ? ' on' : ''}">
        <label class="gift-h">${I.gift}<span><b>Sending it as a gift?</b><small>Add a free message to your order</small></span><span class="tog"><input type="checkbox" data-act="gift"${gift.on ? ' checked' : ''}><i></i></span></label>
        <div class="gift-b"><textarea maxlength="200" rows="3" placeholder="Write your message…" data-act="giftmsg">${esc(gift.msg)}</textarea><small><span class="gc">${gift.msg.length}</span>/200</small></div>
      </div>
      <ul class="dr-trust"><li>${I.truck}Free tracked UK delivery with Royal Mail</li><li>${I.ret}Not right? Exchange or return within 30 days</li></ul>
    </div>
    <div class="dr-ft">
      <div class="sum">
        <div><span>Subtotal</span><span>${fmt(t.sub + t.pouch)}</span></div>
        ${t.save ? `<div class="g"><span>Multi-buy ${t.pct}% off</span><span>−${fmt(t.save)}</span></div>` : ''}
        <div><span>Delivery</span><span>Free</span></div>
      </div>
      <button class="co-btn" data-act="checkout">${I.lock}<span>Secure checkout</span><b>${fmt(t.total)}</b></button>
      ${payPills}
    </div>`;
  }
  function upHTML(hint, x) {
    return `<article class="up"><button class="up-i" data-act="pdp" data-id="${x.id}"><img src="${x.img[0]}" alt="${esc(x.t)}" loading="lazy"></button>
      <p>${esc(x.t)}</p><span class="up-p">${fmt(x.price)}</span>
      ${hint ? `<small class="up-h">${I.spark}${hint}</small>` : ''}
      <button class="up-a" data-act="quick" data-id="${x.id}">${I.plus} Add</button></article>`;
  }
  function refreshDrawer(keepScroll = true) {
    const b = $('.dr-body', drawer);
    const st = b ? b.scrollTop : 0;
    const rs = $('.ups-r', drawer);
    const rl = rs ? rs.scrollLeft : 0;
    drawer.innerHTML = drawerHTML();
    if (keepScroll) {
      const nb = $('.dr-body', drawer); if (nb) nb.scrollTop = st;
      const nr = $('.ups-r', drawer); if (nr) nr.scrollLeft = rl;
    }
  }
  function refreshBag() {
    const t = totals();
    $$('.bag-n', screen).forEach(b => { b.textContent = t.count; b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
    refreshDrawer();
    if (t.pct > lastPct) celebrate(t);
    lastPct = t.pct;
  }
  function celebrate(t) {
    const msg = t.pct === 20 ? '20% off + free gift pouch unlocked' : `${t.pct}% off unlocked`;
    setTimeout(() => {
      const pg = $('.pg', drawer);
      if (pg) {
        pg.classList.remove('flash'); void pg.offsetWidth; pg.classList.add('flash');
        for (let i = 0; i < 18; i++) {
          const s = document.createElement('span');
          s.className = 'burst';
          s.innerHTML = I.spark;
          const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 70;
          s.style.setProperty('--x', Math.cos(a) * d + 'px');
          s.style.setProperty('--y', Math.sin(a) * d * .6 + 'px');
          s.style.left = (30 + Math.random() * 40) + '%';
          s.style.animationDelay = (Math.random() * .15) + 's';
          pg.appendChild(s);
          setTimeout(() => s.remove(), 1100);
        }
      }
      toast(msg, true);
    }, 420);
  }
  function lockScroll(on) {
    if (isFramed()) screen.style.overflowY = on ? 'hidden' : '';
    else document.documentElement.style.overflow = on ? 'hidden' : '';
  }
  function openDrawer() {
    refreshDrawer(false);
    device.classList.add('dr-open');
    drawer.setAttribute('aria-hidden', 'false');
    lockScroll(true);
  }
  function closeDrawer() {
    device.classList.remove('dr-open', 'sh-open');
    drawer.setAttribute('aria-hidden', 'true');
    sheet.setAttribute('aria-hidden', 'true');
    lockScroll(false);
  }
  function openSizeGuide() {
    $('.sheet-in', sheet).innerHTML = `<div class="sh-hd"><h3>Ring size guide</h3><button class="ic" data-act="close" aria-label="Close">${I.close}</button></div>
      <p class="sub">Measure the inside of a ring that already fits the right finger, then match it below.</p>
      <table><thead><tr><th>UK</th><th>US</th><th>Inside diameter</th></tr></thead><tbody>
      ${[['L', '6', '16.5 mm'], ['N', '7', '17.3 mm'], ['P', '8', '18.1 mm'], ['R', '9', '18.9 mm'], ['T', '10', '19.8 mm']].map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}
      </tbody></table>
      <div class="sh-tips"><p><b>Buying as a gift?</b> Borrow a ring she wears and measure it, or choose the larger size.</p><p><b>Wrong size?</b> Exchange it free within 30 days.</p></div>
      <button class="btn-dark" data-act="close">Got it</button>`;
    device.classList.add('sh-open');
    sheet.setAttribute('aria-hidden', 'false');
    lockScroll(true);
  }

  /* ---------- Toast ---------- */
  let tt;
  function toast(html, gold, action) {
    toastEl.innerHTML = `<span>${gold ? I.spark : ''}${html}</span>${action ? `<button data-act="${action.act}">${action.label}</button>` : ''}`;
    toastEl.classList.toggle('gold', !!gold);
    toastEl.classList.add('show');
    clearTimeout(tt);
    tt = setTimeout(() => toastEl.classList.remove('show'), action ? 4200 : 2600);
  }

  /* ---------- Events ---------- */
  let undo = null;
  device.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const act = el.dataset.act;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return;
    switch (act) {
      case 'open': openDrawer(); break;
      case 'close': closeDrawer(); break;
      case 'home':
        closeDrawer();
        if (MODE === 'journey') render('collection'); else render('product');
        break;
      case 'filter': render('collection', el.dataset.f); break;
      case 'gocol':
        closeDrawer();
        if (MODE === 'journey') render('collection', el.dataset.f); else toast('In the live store this opens the ' + el.dataset.f.toLowerCase() + ' collection');
        break;
      case 'pdp':
        closeDrawer();
        pdp = { id: el.dataset.id, size: null, n: 1, picks: [], pouch: false };
        render('product');
        break;
      case 'quick': {
        const p = byId(el.dataset.id);
        addLine(p.id, null);
        el.classList.add('added');
        if (!device.classList.contains('dr-open')) {
          refreshBag();
          setTimeout(openDrawer, 250);
        } else refreshBag();
        break;
      }
      case 'size': pdp.size = el.dataset.s; $$('.chips button', screen).forEach(b => b.classList.toggle('on', b === el)); $('.sz-sel', screen).textContent = 'UK ' + pdp.size.match(/UK (\w)/)[1]; break;
      case 'sizeguide': openSizeGuide(); break;
      case 'mb': {
        pdp.n = +el.dataset.n;
        const pairs = pairsFor(byId(pdp.id));
        pdp.picks = pdp.picks.slice(0, pdp.n - 1);
        for (const x of pairs) { if (pdp.picks.length >= pdp.n - 1) break; if (!pdp.picks.includes(x.id)) pdp.picks.push(x.id); }
        updatePdp();
        break;
      }
      case 'pick': {
        const id = el.dataset.id, need = pdp.n - 1;
        if (pdp.picks.includes(id)) pdp.picks = pdp.picks.filter(x => x !== id);
        else { pdp.picks.push(id); if (pdp.picks.length > need) pdp.picks.shift(); }
        updatePdp();
        break;
      }
      case 'atc': doAtc(el); break;
      case 'inc': case 'dec': case 'rm': {
        const key = el.closest('.li').dataset.key;
        const l = cart.find(x => x.key === key);
        if (act === 'inc') l.qty++;
        else if (act === 'dec' && l.qty > 1) l.qty--;
        else {
          const idx = cart.indexOf(l);
          cart.splice(idx, 1);
          undo = { l, idx };
          toast(`Removed ${esc(byId(l.id).t)}`, false, { act: 'undo', label: 'Undo' });
        }
        if (cart.length === 0 && !totals().n) pouchPaid = pouchPaid && false;
        lastPct = Math.min(lastPct, totals().pct);
        refreshBag();
        break;
      }
      case 'undo':
        if (undo) { cart.splice(undo.idx, 0, undo.l); undo = null; refreshBag(); toastEl.classList.remove('show'); }
        break;
      case 'checkout':
        if (MODE === 'journey') { closeDrawer(); render('checkout'); }
        else toast('In the live store this goes straight to your Shopify checkout');
        break;
      case 'restart':
        cart = []; pouchPaid = false; gift = { on: false, msg: '' }; lastPct = 0;
        refreshBag(); render('collection');
        break;
    }
  });
  device.addEventListener('change', e => {
    const el = e.target;
    if (el.dataset.act === 'pouch') { pdp.pouch = el.checked; updatePdp(); }
    if (el.dataset.act === 'pouchcart') { pouchPaid = el.checked; refreshDrawer(); }
    if (el.dataset.act === 'gift') { gift.on = el.checked; $('.gift', drawer).classList.toggle('on', gift.on); if (gift.on) setTimeout(() => $('.gift textarea', drawer).focus(), 250); }
  });
  device.addEventListener('input', e => {
    if (e.target.dataset.act === 'giftmsg') { gift.msg = e.target.value; $('.gc', drawer).textContent = gift.msg.length; }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

  /* Mobile demo bar */
  const dbar = $('.demo-bar');
  if (dbar) dbar.addEventListener('click', e => { if (e.target.closest('.demo-bar-t')) body.classList.toggle('notes-open'); });
  const notesClose = $('.notes-x');
  if (notesClose) notesClose.addEventListener('click', () => body.classList.remove('notes-open'));

  /* ---------- Start ---------- */
  if (MODE === 'journey') render('collection');
  else render('product');
  if (MODE === 'cart') {
    addLine('solitaire', '7 (UK N)');
    lastPct = 0;
    refreshBag();
    setTimeout(openDrawer, EMBED ? 300 : 700);
  } else refreshDrawer(false);
})();
