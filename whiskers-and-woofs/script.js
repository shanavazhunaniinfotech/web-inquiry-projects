/* Whiskers & Woofs — home page concept */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const body = document.body;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';
  if (!hasGsap) document.documentElement.classList.add('no-gsap');

  const rand = n => 'R' + Math.round(n).toLocaleString('en-ZA').replace(/,/g, ' ').replace(/ /g, ' ');

  /* ---------- Collage thumbnails ---------- */
  const C = { peach:'#F4A988', pd:'#E07B57', ps:'#FDE3D4', sage:'#9DB592', sd:'#5F7F57', ss:'#E2EBDB', butter:'#F6D86B', bs:'#FCF2C6', ink:'#1E2A47', paper:'#FFF9F0' };
  const art = {
    spray: `<rect x="70" y="70" width="60" height="100" rx="12" fill="${C.sage}"/><rect x="82" y="44" width="36" height="30" fill="${C.ink}"/><path d="M118 50 L146 46 L146 60 L118 60Z" fill="${C.ink}"/><rect x="78" y="100" width="44" height="40" rx="6" fill="${C.paper}"/><path d="M90 120 Q100 106 110 120 Q100 132 90 120Z" fill="${C.sd}"/>`,
    jar: `<rect x="60" y="70" width="80" height="100" rx="18" fill="${C.ss}"/><rect x="66" y="56" width="68" height="20" rx="4" fill="${C.ink}"/><path d="M70 120 Q100 90 130 125 Q110 160 72 150Z" fill="${C.sage}"/><path d="M80 110 L118 140 M86 140 L120 112" stroke="${C.sd}" stroke-width="4"/><rect x="72" y="92" width="56" height="16" fill="${C.butter}"/>`,
    pretzel: `<path d="M100 150 C40 150 40 70 80 70 C110 70 100 120 100 120 C100 120 90 70 120 70 C160 70 160 150 100 150Z" fill="none" stroke="${C.pd}" stroke-width="18" stroke-linejoin="round"/><circle cx="78" cy="96" r="3" fill="${C.paper}"/><circle cx="124" cy="98" r="3" fill="${C.paper}"/><circle cx="100" cy="140" r="3" fill="${C.paper}"/>`,
    mouse: `<path d="M50 140 Q50 90 100 86 Q150 90 156 140Z" fill="${C.sage}"/><circle cx="74" cy="92" r="18" fill="${C.sage}"/><circle cx="74" cy="92" r="9" fill="${C.ps}"/><circle cx="60" cy="122" r="5" fill="${C.ink}"/><path d="M156 138 Q180 140 176 116 Q172 100 186 96" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><path d="M80 112 L140 128 M90 100 L146 118" stroke="${C.sd}" stroke-width="3" stroke-dasharray="4 5"/>`,
    feather: `<path d="M40 170 L140 60" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><path d="M140 60 Q180 20 170 70 Q150 80 140 60Z" fill="${C.pd}"/><path d="M136 66 Q120 30 160 34 Q156 60 136 66Z" fill="${C.butter}"/><path d="M134 70 Q170 80 150 100 Q130 96 134 70Z" fill="${C.sage}"/><circle cx="40" cy="170" r="8" fill="${C.pd}"/>`,
    bird: `<ellipse cx="100" cy="120" rx="56" ry="40" fill="${C.sage}"/><circle cx="140" cy="94" r="26" fill="${C.sage}"/><path d="M162 92 L184 98 L162 104Z" fill="${C.butter}"/><circle cx="146" cy="88" r="5" fill="${C.ink}"/><path d="M60 110 Q90 90 110 120 Q80 140 60 110Z" fill="${C.sd}"/><path d="M46 118 L20 100 L30 128Z" fill="${C.pd}"/><rect x="80" y="156" width="40" height="10" rx="5" fill="${C.ink}"/>`,
    cricket: `<ellipse cx="100" cy="120" rx="60" ry="26" fill="${C.sd}"/><circle cx="150" cy="112" r="18" fill="${C.sage}"/><circle cx="156" cy="106" r="4" fill="${C.ink}"/><path d="M160 96 Q180 60 190 70 M154 94 Q160 56 172 60" fill="none" stroke="${C.ink}" stroke-width="3"/><path d="M70 136 L52 164 M100 140 L96 168 M128 136 L140 164" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><path d="M60 110 Q100 86 140 108" fill="none" stroke="${C.butter}" stroke-width="5"/>`,
    harness: `<path d="M50 80 Q100 140 150 80" fill="none" stroke="${C.sd}" stroke-width="18" stroke-linecap="round"/><path d="M60 120 Q100 170 140 120" fill="none" stroke="${C.sd}" stroke-width="18" stroke-linecap="round"/><rect x="88" y="100" width="24" height="40" rx="6" fill="${C.ink}"/><circle cx="100" cy="112" r="6" fill="${C.butter}"/><ellipse cx="160" cy="150" rx="18" ry="22" fill="${C.sage}"/><ellipse cx="160" cy="156" rx="9" ry="10" fill="${C.pd}"/>`,
    clicker: `<rect x="60" y="70" width="80" height="100" rx="40" fill="${C.butter}"/><circle cx="100" cy="116" r="22" fill="${C.ink}"/><circle cx="100" cy="116" r="12" fill="${C.pd}"/><path d="M100 70 L100 44 Q100 30 120 30 L150 30" fill="none" stroke="${C.ink}" stroke-width="5"/><circle cx="154" cy="30" r="10" fill="none" stroke="${C.ink}" stroke-width="5"/>`,
    avocado: `<path d="M100 40 Q150 60 150 120 Q150 170 100 170 Q50 170 50 120 Q50 60 100 40Z" fill="${C.sd}"/><path d="M100 56 Q136 72 136 122 Q136 156 100 156 Q64 156 64 122 Q64 72 100 56Z" fill="${C.bs}"/><circle cx="100" cy="124" r="24" fill="${C.pd}"/><circle cx="92" cy="116" r="6" fill="${C.peach}"/>`,
    ball: `<circle cx="100" cy="110" r="60" fill="${C.pd}"/><path d="M42 96 Q100 130 158 96" fill="none" stroke="${C.paper}" stroke-width="8"/><path d="M48 136 Q100 104 152 136" fill="none" stroke="${C.ink}" stroke-width="8" opacity=".85"/><circle cx="80" cy="80" r="10" fill="${C.peach}"/>`,
    bone: `<g transform="rotate(-25 100 110)"><rect x="56" y="96" width="88" height="28" rx="8" fill="${C.paper}" stroke="${C.ink}" stroke-width="3"/><circle cx="56" cy="96" r="18" fill="${C.paper}" stroke="${C.ink}" stroke-width="3"/><circle cx="56" cy="124" r="18" fill="${C.paper}" stroke="${C.ink}" stroke-width="3"/><circle cx="144" cy="96" r="18" fill="${C.paper}" stroke="${C.ink}" stroke-width="3"/><circle cx="144" cy="124" r="18" fill="${C.paper}" stroke="${C.ink}" stroke-width="3"/><rect x="60" y="99" width="80" height="22" fill="${C.paper}"/><path d="M76 110 L124 110" stroke="${C.sage}" stroke-width="6" stroke-linecap="round"/></g>`,
    balls: `<circle cx="78" cy="120" r="44" fill="${C.sage}"/><circle cx="130" cy="104" r="40" fill="${C.butter}"/><path d="M38 110 Q78 136 118 110" fill="none" stroke="${C.paper}" stroke-width="6"/><path d="M94 96 Q130 120 168 94" fill="none" stroke="${C.pd}" stroke-width="6"/>`,
    bed: `<ellipse cx="100" cy="130" rx="80" ry="36" fill="${C.sd}"/><ellipse cx="100" cy="120" rx="62" ry="24" fill="${C.ss}"/><path d="M60 116 Q100 90 140 116 Q100 132 60 116Z" fill="${C.butter}"/><circle cx="74" cy="110" r="4" fill="${C.ink}"/>`,
    bowl: `<path d="M40 110 L160 110 L146 160 L54 160Z" fill="${C.ink}"/><ellipse cx="100" cy="110" rx="60" ry="14" fill="${C.pd}"/><ellipse cx="100" cy="108" rx="46" ry="8" fill="${C.butter}"/><use href="#paw" x="86" y="124" width="28" height="28" fill="${C.peach}"/>`,
    gift: `<rect x="50" y="80" width="100" height="80" rx="8" fill="${C.pd}"/><rect x="44" y="66" width="112" height="24" rx="6" fill="${C.peach}"/><rect x="92" y="66" width="16" height="94" fill="${C.butter}"/><path d="M100 66 Q70 30 66 60 Q70 70 100 66 Q130 70 134 60 Q130 30 100 66Z" fill="${C.butter}"/>`,
    brush: `<rect x="40" y="96" width="90" height="34" rx="10" fill="${C.sage}"/><rect x="128" y="104" width="44" height="18" rx="9" fill="${C.ink}"/><path d="M48 96 L48 78 M60 96 L60 74 M72 96 L72 78 M84 96 L84 74 M96 96 L96 78 M108 96 L108 74 M120 96 L120 78" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`,
    treat: `<rect x="56" y="54" width="88" height="116" rx="14" fill="${C.butter}"/><rect x="56" y="54" width="88" height="22" fill="${C.ink}"/><circle cx="100" cy="124" r="26" fill="${C.paper}"/><path d="M88 124 Q100 106 112 124 Q100 140 88 124Z" fill="${C.pd}"/>`,
    lead: `<path d="M40 60 Q120 40 130 100 Q140 160 70 160" fill="none" stroke="${C.pd}" stroke-width="12" stroke-linecap="round"/><circle cx="66" cy="160" r="14" fill="none" stroke="${C.ink}" stroke-width="6"/><rect x="30" y="48" width="26" height="30" rx="8" fill="${C.ink}"/>`
  };
  const svg = (k, vb = '0 0 200 200') => `<svg viewBox="${vb}" aria-hidden="true"><g filter="url(#cut2)">${art[k] || art.ball}</g></svg>`;

  /* ---------- Catalogue (real items & prices from current site) ---------- */
  const P = {
    'c-spray':  { name:'Catnip Spray', price:39, art:'spray', cat:'Cat Toys', pet:'cat', tag:'Under R50' },
    'c-jar':    { name:'Catnip Herbs Glass Jar', price:79, art:'jar', cat:'Cat Treats', pet:'cat' },
    'c-pretzel':{ name:'Catnip Plaque Away Pretzel', price:90, art:'pretzel', cat:'Cat Treats', pet:'cat', tag:'Dental' },
    'c-mice':   { name:'Catnip Chew Mice', price:115, art:'mouse', cat:'Cat Toys', pet:'cat', tag:'Bestseller' },
    'c-wand':   { name:'Catwand Feather Teaser', price:159, art:'feather', cat:'Cat Toys', pet:'cat', tag:'Team fave' },
    'c-bird':   { name:'Bird Melody Chaser', price:179, art:'bird', cat:'Cat Toys', pet:'cat' },
    'c-cricket':{ name:'Cricket Melody Chaser', price:155, art:'cricket', cat:'Cat Toys', pet:'cat' },
    'd-clicker':{ name:'Adjustable All in One Clicker', price:105, art:'clicker', cat:'Dog Training', pet:'dog', tag:'Giulia approved' },
    'd-avo':    { name:'Avocado Toy (Small)', price:65, art:'avocado', cat:'Dog Toys', pet:'dog' },
    'd-ball':   { name:'Ball Red/Purple (Large)', price:139, art:'ball', cat:'Dog Toys', pet:'dog', tag:'Bestseller' },
    'd-ballS':  { name:'Ball Red/Purple (Small)', price:95, art:'ball', cat:'Dog Toys', pet:'dog' },
    'd-bone':   { name:'Alpha Core Bone (Medium)', price:225, art:'bone', cat:'Dog Toys', pet:'dog', tag:'Tough chewers' },
    'd-2pack':  { name:'Ball 2 Pack (Medium)', price:219, art:'balls', cat:'Dog Toys', pet:'dog' },
    'harness':  { name:'Avocado Harness and Lead', price:245, art:'harness', cat:'Accessories', pet:'both', tag:'Cats & dogs' },
    'svc-assess': { name:'Behaviour Assessment: Initial', price:950, svc:'A+', meta:'In-home consult with Giulia Barr' },
    'svc-package':{ name:'Behaviour Assessment: Package Deal', price:3750, svc:'★', meta:'Assessment + follow-ups' },
    'svc-young':  { name:'Kitten / Puppy Programme', price:650, svc:'A', meta:'Behaviour service' },
    'svc-intro':  { name:'New Cat / Dog Introductions', price:650, svc:'A', meta:'Behaviour service' },
    'svc-adopt':  { name:'Pre-Adoption Assessment & Consult', price:950, svc:'A+', meta:'Behaviour service' },
    'svc-train':  { name:'Pet Training at Home: Initial', price:550, svc:'B+', meta:'Training service' },
  };
  const PICKS = {
    cat: ['c-mice','c-wand','c-bird','c-pretzel','harness','c-spray'],
    dog: ['d-bone','d-ball','d-clicker','harness','d-2pack','d-avo']
  };
  const UPSELL = {
    cat: ['c-spray','c-jar','c-cricket','c-pretzel','c-mice','c-wand','c-bird'],
    dog: ['d-avo','d-ballS','d-clicker','d-2pack','d-ball','d-bone','harness']
  };
  const AISLES = {
    cat: [
      { t:'Cat Toys', n:'21 products', a:'feather' }, { t:'Feeding', n:'28 products', a:'bowl' },
      { t:'Treats', n:'7 products', a:'treat' }, { t:'Hygiene', n:'3 products', a:'brush' },
      { t:'Accessories', n:'15 products', a:'harness' }, { t:'Behaviour help', n:'Book Giulia', a:'clicker', href:'#behaviour' }
    ],
    dog: [
      { t:'Dog Toys', n:'66 products', a:'bone' }, { t:'Accessories', n:'444 products', a:'lead' },
      { t:'Bedding', n:'24 products', a:'bed' }, { t:'Feeding', n:'32 products', a:'bowl' },
      { t:'Training', n:'3 products', a:'clicker' }, { t:'Wiggle Wags', n:'9 products', a:'balls' }
    ]
  };

  /* ---------- Button micro-animations: tail + whiskers ---------- */
  const decorate = root => $$('.btn', root).forEach(b => {
    if (b.dataset.dec) return; b.dataset.dec = 1;
    b.insertAdjacentHTML('beforeend',
      '<svg class="tail" viewBox="0 0 26 22" aria-hidden="true"><path d="M3 19 Q10 18 14 11 Q18 4 23 4"/></svg>' +
      '<svg class="wsk wsk--l" viewBox="0 0 22 16" aria-hidden="true"><path d="M21 6 L2 2"/><path d="M21 8 L1 9"/><path d="M21 10 L3 15"/></svg>' +
      '<svg class="wsk wsk--r" viewBox="0 0 22 16" aria-hidden="true"><path d="M21 6 L2 2"/><path d="M21 8 L1 9"/><path d="M21 10 L3 15"/></svg>');
  });

  /* ---------- Pet state ---------- */
  let pet = 'cat';
  const hero = $('#hero');

  function setPet(next, { force = false } = {}) {
    if (next === pet && !force) return;
    pet = next;
    body.dataset.pet = pet;
    $$('[data-set-pet]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setPet === pet)));
    // copy swap
    $$('[data-cat][data-dog]').forEach(el => {
      const txt = el.getAttribute('data-' + pet);
      if (el.innerHTML === txt) return;
      if (reduce || force) { el.innerHTML = txt; return; }
      el.classList.add('swap-out');
      setTimeout(() => { el.innerHTML = txt; el.classList.remove('swap-out'); decorate(el.parentNode || el); }, 220);
    });
    renderProducts(!force);
    renderAisles();
    renderUpsell();
  }

  // hero hover / tap
  const isTouch = window.matchMedia('(hover: none)').matches;
  $$('.half').forEach(h => {
    const side = h.dataset.half;
    if (!isTouch) {
      h.addEventListener('mouseenter', () => { hero.classList.remove('on-cat','on-dog'); hero.classList.add('on-' + side); setPet(side); });
    }
    h.addEventListener('click', e => {
      if (e.target.closest('a,button')) return;
      hero.classList.remove('on-cat','on-dog'); hero.classList.add('on-' + side); setPet(side);
    });
  });
  hero.addEventListener('mouseleave', () => { if (!isTouch) hero.classList.remove('on-cat','on-dog'); });
  $$('[data-set-pet]').forEach(b => b.addEventListener('click', () => setPet(b.dataset.setPet)));
  $$('[data-pick]').forEach(a => a.addEventListener('click', () => setPet(a.dataset.pick)));

  /* ---------- Products ---------- */
  const productsEl = $('#products');
  function renderProducts(animate) {
    const draw = () => {
      productsEl.innerHTML = PICKS[pet].map(id => {
        const p = P[id];
        return `<article class="prod">
          <div class="prod__img">${p.tag ? `<span class="prod__tag">${p.tag}</span>` : ''}${svg(p.art)}</div>
          <div class="prod__body">
            <span class="prod__cat">${p.cat}</span>
            <h3 class="prod__name">${p.name}</h3>
            <div class="prod__row">
              <span class="price">${rand(p.price)}<small>incl. VAT</small></span>
              <button class="btn btn--sm btn--ink" data-add="${id}">Add to basket</button>
            </div>
          </div></article>`;
      }).join('');
      decorate(productsEl);
      productsEl.classList.add('swapping');
      requestAnimationFrame(() => requestAnimationFrame(() => productsEl.classList.remove('swapping')));
    };
    if (animate && !reduce && productsEl.children.length) {
      productsEl.classList.add('swapping');
      setTimeout(draw, 300);
    } else draw();
  }

  const aislesEl = $('#aisles');
  function renderAisles() {
    aislesEl.innerHTML = AISLES[pet].map(a => `<a class="aisle" href="${a.href || '#picks'}">
        <span class="aisle__arrow">→</span>
        <div><h3>${a.t}</h3></div>
        <p>${a.n}</p>
        <div class="aisle__art">${svg(a.a)}</div></a>`).join('');
  }

  /* ---------- FAQ stacks ---------- */
  const FAQ = [
    { label:'Delivery', cards:[
      ['Where do you deliver?', 'Nationwide, anywhere in South Africa. From Joburg to the Cape, the Karoo and beyond.'],
      ['How much is delivery?', 'A flat R130 on every order, no matter how big the box or how far it travels.'],
      ['How long will it take?', 'Standard orders arrive in 2–4 working days, depending on stock and how far you are from a major centre.'] ]},
    { label:'Shopping', cards:[
      ['Is everything really tested?', 'Yes. We try and test every product we can on our own pets before it goes in the shop.'],
      ['Not sure what to buy?', 'Send us a message. We\'ll happily help you pick the right toy, harness or bed for your pet\'s personality.'],
      ['Do you stock for other pets?', 'Not right now. We focus on cats and dogs, but you\'re welcome to send us a request.'] ]},
    { label:'Safe & secure', cards:[
      ['Is it safe to buy here?', 'Yes. The site is self-managed and hosted locally, and payments are encrypted through PayFast.'],
      ['What about my data?', 'We follow POPIA. Your details are only used to get your order to you.'],
      ['What if something\'s faulty?', 'Get in touch and we\'ll guide you through our returns process for defective products.'] ]},
    { label:'Behaviour', cards:[
      ['Who runs the consults?', 'Our founder Giulia Barr. She has a BSc(Hons) and is a registered animal behaviourist.'],
      ['Where do sessions happen?', 'At your home, where the behaviour actually happens, so the plan fits your real routine.'],
      ['Which option should I book?', 'Start with an Initial Assessment (R950). For ongoing support the Package Deal (R3 750) is the best value.'] ]}
  ];
  const stacksEl = $('#stacks');
  const pawUse = '<svg viewBox="0 0 40 40"><use href="#paw"/></svg>';
  stacksEl.innerHTML = FAQ.map((s, si) => `<div class="stack">
      <div class="stack__label"><span>${s.label}</span><span class="stack__count">1 / ${s.cards.length}</span></div>
      <div class="stack__pile">${s.cards.map((c, i) => `
        <div class="fcard" data-pos="${i}" tabindex="${i === 0 ? 0 : -1}" role="button" aria-label="${c[0]}. Flip for answer">
          <div class="fcard__inner">
            <div class="fcard__face fcard__front"><span class="q-mark">?</span><h3>${c[0]}</h3><span class="tap">${pawUse} Tap to flip</span></div>
            <div class="fcard__face fcard__back"><span class="q-small">${c[0]}</span><p>${c[1]}</p><button class="next" type="button">Next card →</button></div>
          </div></div>`).join('')}</div></div>`).join('');

  $$('.stack').forEach(stack => {
    const cards = $$('.fcard', stack);
    const n = cards.length; let seen = 1;
    const count = $('.stack__count', stack);
    const top = () => cards.find(c => c.dataset.pos === '0');
    stack.addEventListener('click', e => {
      const card = e.target.closest('.fcard'); if (!card || card.dataset.pos !== '0') return;
      if (e.target.closest('.next')) {
        e.stopPropagation();
        card.classList.add('leaving');
        setTimeout(() => {
          card.classList.remove('leaving','flipped');
          cards.forEach(c => { c.dataset.pos = String((+c.dataset.pos - 1 + n) % n); c.tabIndex = c.dataset.pos === '0' ? 0 : -1; });
          seen = seen % n + 1; count.textContent = `${seen} / ${n}`;
          top().focus({ preventScroll:true });
        }, 380);
        return;
      }
      card.classList.toggle('flipped');
    });
    stack.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('fcard')) { e.preventDefault(); e.target.click(); }
    });
  });

  /* ---------- Sticker drag ---------- */
  $$('.sticker').forEach(st => {
    let sx, sy, ox = 0, oy = 0, drag = false;
    const base = '';
    st.addEventListener('pointerdown', e => { drag = true; sx = e.clientX - ox; sy = e.clientY - oy; st.setPointerCapture(e.pointerId); st.style.zIndex = 5; st.style.transition = 'box-shadow .3s'; });
    st.addEventListener('pointermove', e => { if (!drag) return; ox = e.clientX - sx; oy = e.clientY - sy;
      st.style.transform = `translate(${ox}px,${oy}px) ${base === 'none' ? '' : base} scale(1.06)`; });
    const end = () => { if (!drag) return; drag = false; st.style.transition = '';
      st.style.transform = `translate(${ox}px,${oy}px) ${base === 'none' ? '' : base}`; };
    st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
  });

  /* ---------- Gift card ---------- */
  let giftAmt = 500;
  const gAmt = $('#gcardAmt');
  $$('.amounts button').forEach(b => b.addEventListener('click', () => {
    $$('.amounts button').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-checked','false'); });
    b.classList.add('on'); b.setAttribute('aria-checked','true');
    giftAmt = +b.dataset.amt; gAmt.textContent = rand(giftAmt);
    gAmt.classList.remove('pop'); void gAmt.offsetWidth; gAmt.classList.add('pop');
  }));
  $('#giftAdd').addEventListener('click', e => addToCart('gift-' + giftAmt, e.currentTarget));
  const gcard = $('#gcard');
  if (!isTouch && !reduce) {
    gcard.parentElement.addEventListener('mousemove', e => {
      const r = gcard.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      gcard.style.transform = `rotate(-5deg) rotateY(${x * 16}deg) rotateX(${-y * 14}deg)`;
    });
    gcard.parentElement.addEventListener('mouseleave', () => gcard.style.transform = '');
  }

  /* ---------- Cart ---------- */
  const cart = new Map();
  const cartEl = $('#cart');
  const getItem = id => {
    if (id.startsWith('gift-')) { const a = +id.slice(5); return { name:`eGift card · ${rand(a)}`, price:a, gift:true, meta:'Emailed instantly' }; }
    return P[id];
  };
  function addToCart(id, srcEl) {
    const it = getItem(id); if (!it) return;
    cart.set(id, (cart.get(id) || 0) + 1);
    flyPaw(srcEl);
    renderCart();
    toast(`${it.name} added 🐾`);
    setTimeout(openCart, reduce ? 0 : 520);
  }
  function renderCart() {
    const list = $('#cartItems');
    let count = 0, sub = 0, hasGoods = false;
    list.innerHTML = [...cart.entries()].map(([id, q]) => {
      const it = getItem(id); count += q; sub += it.price * q;
      if (!it.svc && !it.gift) hasGoods = true;
      const img = it.svc ? `<div class="ci__img ci__img--svc">${it.svc}</div>` : it.gift ? `<div class="ci__img">${svg('gift')}</div>` : `<div class="ci__img">${svg(it.art)}</div>`;
      return `<li class="ci">${img}
        <div><div class="ci__name">${it.name}</div><div class="ci__meta">${it.meta || it.cat}</div>
          <div class="qty"><button data-q="-1" data-id="${id}" aria-label="Decrease">−</button><span>${q}</span><button data-q="1" data-id="${id}" aria-label="Increase">+</button></div></div>
        <div class="ci__right"><span class="ci__price">${rand(it.price * q)}</span><button class="ci__rm" data-rm="${id}">Remove</button></div></li>`;
    }).join('');
    const del = hasGoods ? 130 : 0;
    $$('[data-cart-count]').forEach(el => el.textContent = count);
    $('#cartWord').textContent = count === 1 ? 'item' : 'items';
    $('#sumSub').textContent = rand(sub);
    $('#sumDel').textContent = hasGoods ? rand(del) : (count ? 'Not needed' : rand(0));
    $('#sumTot').textContent = rand(sub + del);
    cartEl.classList.toggle('has-items', count > 0);
    $('#extraConsult').classList.toggle('hide', [...cart.keys()].some(k => k.startsWith('svc-')));
    $('#extraGift').classList.toggle('hide', [...cart.keys()].some(k => k.startsWith('gift-')));
    renderUpsell();
    const cb = $('.cart-btn'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
  }
  function renderUpsell() {
    const ids = UPSELL[pet].filter(id => !cart.has(id)).slice(0, 6);
    $('#upsell').innerHTML = ids.map(id => { const p = P[id]; return `<div class="uc">
        <div class="uc__img">${svg(p.art)}</div><div class="uc__name">${p.name}</div>
        <div class="uc__row"><b>${rand(p.price)}</b><button class="uc__add" data-add="${id}" aria-label="Add ${p.name}">+</button></div></div>`; }).join('');
  }
  $$('[data-up]').forEach(b => b.addEventListener('click', () => $('#upsell').scrollBy({ left: +b.dataset.up * 162, behavior:'smooth' })));

  const openCart = () => { body.classList.add('cart-open'); cartEl.setAttribute('aria-hidden','false'); };
  const closeCart = () => { body.classList.remove('cart-open'); cartEl.setAttribute('aria-hidden','true'); };
  $$('[data-open-cart]').forEach(b => b.addEventListener('click', openCart));
  $$('[data-close-cart]').forEach(b => b.addEventListener('click', closeCart));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) { addToCart(add.dataset.add, add); return; }
    const q = e.target.closest('[data-q]');
    if (q) { const id = q.dataset.id; const v = (cart.get(id) || 0) + +q.dataset.q; v <= 0 ? cart.delete(id) : cart.set(id, v); renderCart(); return; }
    const rm = e.target.closest('[data-rm]');
    if (rm) { cart.delete(rm.dataset.rm); renderCart(); }
  });
  $('#checkout').addEventListener('click', () => toast(cart.size ? 'This is a design preview: checkout goes to PayFast on the live site' : 'Your basket is empty, add something first'));

  function flyPaw(src) {
    if (reduce || !src || !hasGsap) return;
    const r = src.getBoundingClientRect(), t = $('.cart-btn').getBoundingClientRect();
    const f = document.createElementNS('http://www.w3.org/2000/svg','svg');
    f.setAttribute('viewBox','0 0 40 40'); f.classList.add('fly'); f.innerHTML = '<use href="#paw"/>';
    f.style.left = r.left + r.width / 2 - 20 + 'px'; f.style.top = r.top + r.height / 2 - 20 + 'px';
    document.body.appendChild(f);
    gsap.to(f, { duration:.7, ease:'power2.in', x:t.left + t.width/2 - (r.left + r.width/2), y:t.top + t.height/2 - (r.top + r.height/2), rotation:360, scale:.5, onComplete:() => f.remove() });
    gsap.fromTo(f, { y:0 }, { y:'-=60', duration:.3, ease:'power1.out', yoyo:true, repeat:1, overwrite:false });
  }

  let tt;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2400); }

  /* ---------- Header state ---------- */
  const hdr = $('#hdr');
  const onScrollHdr = () => hdr.classList.toggle('scrolled', scrollY > 40);

  /* ---------- Paw trail + progress rail ---------- */
  const trail = $('#trail');
  const sections = $$('[data-trail]');
  const rail = $('#rail');
  rail.innerHTML = sections.map(s => `<a href="#${s.id}" aria-label="${s.dataset.trail}"><svg viewBox="0 0 40 40"><use href="#paw"/></svg><span>${s.dataset.trail}</span></a>`).join('');
  const railLinks = $$('a', rail);
  let paws = [], stops = [];

  function buildTrail() {
    if (innerWidth < 760) { trail.innerHTML = ''; paws = []; stops = []; return; }
    const main = $('main');
    const docH = main.offsetHeight + main.offsetTop;
    trail.style.height = docH + 'px';
    trail.innerHTML = '';
    const mobile = innerWidth < 760;
    const heroEl = $('#hero');
    const start = { x: innerWidth / 2, y: heroEl.offsetTop + heroEl.offsetHeight - 10 };
    const pts = [start];
    sections.forEach(s => {
      const stop = $('.trail-stop', s);
      if (!stop) return;
      const r = stop.getBoundingClientRect();
      let x = r.left + scrollX - (mobile ? 0 : 36);
      x = mobile ? Math.max(14, Math.min(x, 22)) : Math.max(28, x);
      const y = r.top + scrollY + r.height / 2;
      pts.push({ x, y, stop:true });
    });
    paws = []; stops = [];
    const step = mobile ? 34 : 46;
    let side = 1;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      const dx = b.x - a.x, dy = b.y - a.y;
      const len = Math.hypot(dx, dy);
      const n = Math.max(2, Math.floor(len / step));
      // gentle S-curve via control point offset
      const cx = (a.x + b.x) / 2 + (i % 2 ? 1 : -1) * Math.min(220, innerWidth * .18), cy = (a.y + b.y) / 2;
      for (let k = 1; k < n - 1; k++) {
        const t = k / n;
        const x = (1-t)*(1-t)*a.x + 2*(1-t)*t*cx + t*t*b.x;
        const y = (1-t)*(1-t)*a.y + 2*(1-t)*t*cy + t*t*b.y;
        const tx = 2*(1-t)*(cx - a.x) + 2*t*(b.x - cx), ty = 2*(1-t)*(cy - a.y) + 2*t*(b.y - cy);
        const ang = Math.atan2(ty, tx) * 180 / Math.PI + 90;
        const nx = -ty / Math.hypot(tx, ty), ny = tx / Math.hypot(tx, ty);
        side *= -1;
        const off = side * (mobile ? 6 : 9);
        const px = Math.max(4, Math.min(innerWidth - 26, x + nx * off));
        const el = document.createElementNS('http://www.w3.org/2000/svg','svg');
        el.setAttribute('viewBox','0 0 40 40'); el.classList.add('p'); el.innerHTML = '<use href="#paw"/>';
        el.style.left = px - 11 + 'px'; el.style.top = y + ny * off - 11 + 'px';
        el.style.transform = `rotate(${ang}deg) scale(.6)`;
        el.dataset.rot = ang;
        trail.appendChild(el); paws.push({ el, y: y + ny * off });
      }
      const st = document.createElement('div');
      st.className = 'stop'; st.innerHTML = pawUse;
      st.style.left = b.x + 'px'; st.style.top = b.y + 'px';
      trail.appendChild(st); stops.push({ el: st, y: b.y });
    }
    // hide trail behind cards: keep in gutter on desktop by z-index; paws on content are subtle
    updateTrail();
  }

  function updateTrail() {
    const line = scrollY + innerHeight * .72;
    paws.forEach(p => {
      const on = p.y < line;
      if (on !== p.el.classList.contains('on')) {
        p.el.classList.toggle('on', on);
        p.el.style.transform = `rotate(${p.el.dataset.rot}deg) scale(${on ? 1 : .6})`;
      }
    });
    stops.forEach(s => s.el.classList.toggle('on', s.y < line));
    // rail
    const mid = scrollY + innerHeight * .4;
    let cur = -1;
    sections.forEach((s, i) => { if (s.offsetTop <= mid) cur = i; });
    railLinks.forEach((a, i) => { a.classList.toggle('done', i < cur); a.classList.toggle('cur', i === cur); });
    rail.classList.toggle('show', scrollY > innerHeight * .5);
  }

  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { onScrollHdr(); updateTrail(); ticking = false; });
  }, { passive:true });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(buildTrail, 200); });

  /* ---------- Reveal + report-card stamps ---------- */
  function reveals() {
    if (!hasGsap || reduce) return;
    gsap.registerPlugin(ScrollTrigger);
    const targets = ['.sec-head','.aisle-grid','.report__card','.teacher','.stickers','.gcard','.gift__copy','.stack','.cta__box'];
    targets.forEach(sel => $$(sel).forEach(el => {
      el.classList.add('rv');
      gsap.to(el, { opacity:1, y:0, duration:.9, ease:'power3.out', scrollTrigger:{ trigger:el, start:'top 88%', once:true } });
    }));
    // hero entrance
    gsap.from('.half__content > *', { y:30, opacity:0, duration:.9, stagger:.08, ease:'power3.out', delay:.1 });
    gsap.from('.half__art', { y:60, opacity:0, duration:1.1, ease:'back.out(1.4)', delay:.3, clearProps:'transform,opacity' });
    gsap.from('.hero__badge', { scale:0, duration:.8, ease:'back.out(2)', delay:.6 });
    // stickers slap on
    gsap.from('.sticker', { scale:1.6, opacity:0, duration:.5, stagger:.07, ease:'back.out(2)', scrollTrigger:{ trigger:'.stickers', start:'top 80%', once:true } });
    // grades stamp
    ScrollTrigger.create({ trigger:'.report__table', start:'top 70%', once:true, onEnter:() =>
      $$('.grade').forEach((g, i) => setTimeout(() => g.classList.add('stamp'), i * 160)) });
    // parallax on hero art
    gsap.to('.half__art svg', { yPercent:-10, ease:'none', scrollTrigger:{ trigger:'#hero', start:'top top', end:'bottom top', scrub:true } });
    ScrollTrigger.addEventListener('refresh', buildTrail);
  }

  /* ---------- Init ---------- */
  decorate(document);
  setPet('cat', { force:true });
  renderCart();
  onScrollHdr();
  reveals();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildTrail);
  addEventListener('load', () => { buildTrail(); if (hasGsap && window.ScrollTrigger) ScrollTrigger.refresh(); });
  buildTrail();
})();
