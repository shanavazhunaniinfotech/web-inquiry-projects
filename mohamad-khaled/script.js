/* HOVR — CRO homepage concept */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) document.documentElement.classList.add('reduced');

  /* ---------- mount product renders ---------- */
  const tpl = $('#hovrTpl');
  $$('.js-hovr').forEach(el => el.appendChild(tpl.content.cloneNode(true)));

  /* ---------- toast ---------- */
  const toastEl = $('.js-toast'); let tt;
  const toast = msg => { toastEl.textContent = msg; toastEl.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('is-on'), 2600); };

  /* ---------- header ---------- */
  const header = $('.header');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* daily dispatch cutoff: weekdays 2pm (real, resets every day) */
  const pad = n => String(n).padStart(2, '0');
  const nextCutoff = () => {
    const d = new Date(); const t = new Date(d); t.setHours(14, 0, 0, 0);
    while (t <= d || t.getDay() % 6 === 0) { t.setDate(t.getDate() + 1); t.setHours(14, 0, 0, 0); }
    return t;
  };
  const shipDay = t => {
    const now = new Date(), tom = new Date(now); tom.setDate(now.getDate() + 1);
    if (t.toDateString() === now.toDateString()) return 'today';
    if (t.toDateString() === tom.toDateString()) return 'tomorrow';
    return t.toLocaleDateString('en-US', { weekday: 'long' });
  };
  const tick = () => {
    const t = nextCutoff(), d = t - new Date();
    const h = Math.floor(d / 36e5), m = Math.floor(d % 36e5 / 6e4), s = Math.floor(d % 6e4 / 1e3);
    const txt = h >= 24 ? `${Math.floor(h / 24)}d ${h % 24}h ${pad(m)}m` : `${h}h ${pad(m)}m ${pad(s)}s`;
    $$('.js-dispatch').forEach(e => e.textContent = txt);
    $$('.js-shipday').forEach(e => e.textContent = shipDay(t));
  };
  tick(); setInterval(tick, 1000);

  /* ---------- delivery ETA ---------- */
  const addBiz = (date, n) => { const d = new Date(date); while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n--; } return d; };
  const fmt = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  $('.js-eta').textContent = `${fmt(addBiz(new Date(), 5))} – ${fmt(addBiz(new Date(), 9))}`;

  /* ---------- catalogue ---------- */
  const LAMP = {
    light:   { id: 'lamp-light',   name: 'HOVR Glow',    sub: 'With 3 light moods', price: 69.95, compare: 129.95 },
    nolight: { id: 'lamp-nolight', name: 'HOVR Classic', sub: 'Without light',      price: 59.95, compare: 109.95 }
  };
  const EXTRAS = {
    note:   { id: 'note',   name: 'Collector Display Note', sub: 'Gold-foil, made to float', price: 9.95,  compare: 14.95, img: 'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?w=400&q=60&auto=format&fit=crop', tag: 'Top add-on' },
    giftbox:{ id: 'giftbox',name: 'Luxe Gift Box + Card',   sub: 'Ribbon and handwritten card', price: 6.95, compare: 9.95, img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&q=60&auto=format&fit=crop', tag: 'Gifting' },
    frame:  { id: 'frame',  name: 'Spare Floating Frame',   sub: 'Swap notes in seconds', price: 12.95, compare: 19.95, emoji: '🖼️' },
    remote: { id: 'remote', name: 'Light Mode Remote',      sub: 'Switch moods from the sofa', price: 7.95, compare: 11.95, emoji: '🎛️' }
  };
  const FREE_SHIP = 79, PROTECT = 2.95;
  const bundleOff = q => q >= 3 ? .15 : q === 2 ? .10 : 0;

  /* ---------- buy box ---------- */
  const state = { variant: 'light', qty: 1, addon: false };
  const updateBox = () => {
    const v = LAMP[state.variant];
    const unit = v.price * (1 - bundleOff(state.qty));
    const total = unit * state.qty + (state.addon ? EXTRAS.note.price : 0);
    const compare = v.compare * state.qty;
    $$('.js-price').forEach(e => e.textContent = money(v.price));
    $$('.js-compare').forEach(e => e.textContent = money(v.compare));
    $('.js-save').textContent = 'Save ' + money(compare - unit * state.qty).replace('.00', '');
    $('.js-total').textContent = money(total);
    const mini = $('.sticky-atc__p b'); if (mini) mini.textContent = v.name;
  };
  $$('input[name="variant"]').forEach(r => r.addEventListener('change', () => { state.variant = r.value; updateBox(); }));
  $$('input[name="qty"]').forEach(r => r.addEventListener('change', () => { state.qty = +r.value; updateBox(); }));
  $('#addonNote').addEventListener('change', e => { state.addon = e.target.checked; updateBox(); });
  updateBox();

  /* ---------- gallery ---------- */
  $$('.gallery__thumbs button').forEach(b => b.addEventListener('click', () => {
    $$('.gallery__thumbs button').forEach(x => x.classList.toggle('is-on', x === b));
    $$('.gallery__slide').forEach(s => s.classList.toggle('is-on', s.dataset.slide === b.dataset.go));
  }));

  /* ---------- cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('hovr-cart') || '[]'); } catch (e) { cart = []; }
  let protect = localStorage.getItem('hovr-protect') === '1';
  const lookup = id => Object.values(LAMP).find(p => p.id === id) || Object.values(EXTRAS).find(p => p.id === id);
  const unitPrice = line => { const p = lookup(line.id); return line.id.startsWith('lamp') ? p.price * (1 - bundleOff(line.qty)) : p.price; };
  const save = () => { localStorage.setItem('hovr-cart', JSON.stringify(cart)); localStorage.setItem('hovr-protect', protect ? '1' : '0'); };
  const add = (id, qty = 1) => { const l = cart.find(x => x.id === id); l ? l.qty += qty : cart.push({ id, qty }); save(); render(); };

  const cartEl = $('.cart');
  const render = () => {
    const count = cart.reduce((a, l) => a + l.qty, 0);
    $$('.js-count').forEach(e => e.textContent = count);
    $('.js-count-txt').textContent = `(${count})`;
    cartEl.classList.toggle('is-empty', !cart.length);

    $('.js-items').innerHTML = cart.map(l => {
      const p = lookup(l.id), u = unitPrice(l), off = l.id.startsWith('lamp') ? bundleOff(l.qty) : 0;
      const img = p.img ? `<img src="${p.img}" alt="">` : (p.emoji || 'HOVR');
      return `<li class="citem" data-id="${l.id}">
        <div class="citem__img">${img}</div>
        <div><h5>${p.name}</h5><small>${p.sub}${off ? ` · <span style="color:var(--lime)">Bundle −${off * 100}%</span>` : ''}</small>
          <div class="qtyc"><button data-q="-1" aria-label="Decrease">−</button><span>${l.qty}</span><button data-q="1" aria-label="Increase">+</button></div></div>
        <div class="citem__r"><b>${money(u * l.qty)}</b><s>${money(p.compare * l.qty)}</s><button class="citem__rm" data-rm>Remove</button></div>
      </li>`;
    }).join('');

    const sub = cart.reduce((a, l) => a + unitPrice(l) * l.qty, 0) + (cart.length && protect ? PROTECT : 0);
    const compareSum = cart.reduce((a, l) => a + lookup(l.id).compare * l.qty, 0);
    $$('.js-sub').forEach(e => e.textContent = money(sub));
    const savedAmt = compareSum - cart.reduce((a, l) => a + unitPrice(l) * l.qty, 0);
    $('.js-saved').textContent = savedAmt > 0 ? `🎉 You're saving ${money(savedAmt)} today` : '';

    const left = FREE_SHIP - (sub - (protect ? PROTECT : 0));
    $('.js-shipmsg').innerHTML = !cart.length ? `Spend <b>${money(FREE_SHIP)}</b> for <b>free shipping</b>`
      : left > 0 ? `You're <b>${money(left)}</b> away from <b>free shipping</b>` : `🎉 You've unlocked <b>free shipping</b>`;
    $('.js-shipbar').style.width = Math.min(100, Math.max(0, (FREE_SHIP - Math.max(left, 0)) / FREE_SHIP * 100) * (cart.length ? 1 : 0)) + '%';

    // upsells: only show what's not in cart; lamp shows too if cart has only extras
    const ups = Object.values(EXTRAS).filter(p => !cart.find(l => l.id === p.id));
    if (!cart.some(l => l.id.startsWith('lamp'))) ups.unshift({ ...LAMP.light, img: null, emoji: '✨', tag: 'Best-seller' });
    $('.js-upsells').innerHTML = ups.map(p => `<div class="ucard">
        <div class="ucard__img">${p.img ? `<img src="${p.img}" alt="" loading="lazy">` : p.emoji}${p.tag ? `<span class="ucard__tag">${p.tag}</span>` : ''}</div>
        <div class="ucard__b"><b>${p.name}</b><span>${money(p.price)}<s>${money(p.compare)}</s></span><button data-up="${p.id}">+ Add</button></div></div>`).join('');
    $('.upsell').style.display = ups.length ? '' : 'none';
    $('.js-protect').checked = protect;
  };

  $('.js-items').addEventListener('click', e => {
    const li = e.target.closest('.citem'); if (!li) return;
    const l = cart.find(x => x.id === li.dataset.id);
    if (e.target.dataset.q) { l.qty += +e.target.dataset.q; if (l.qty < 1) cart = cart.filter(x => x !== l); }
    if (e.target.hasAttribute('data-rm')) cart = cart.filter(x => x !== l);
    save(); render();
  });
  $('.js-upsells').addEventListener('click', e => {
    const b = e.target.closest('[data-up]'); if (!b) return;
    add(b.dataset.up); toast('Added to your cart ✓');
  });
  $('.js-protect').addEventListener('change', e => { protect = e.target.checked; save(); render(); });

  const openCart = () => { document.body.classList.add('cart-open'); cartEl.setAttribute('aria-hidden', 'false'); };
  const closeCart = () => { document.body.classList.remove('cart-open'); cartEl.setAttribute('aria-hidden', 'true'); };
  $$('[data-open-cart]').forEach(b => b.addEventListener('click', openCart));
  $$('[data-close-cart]').forEach(b => b.addEventListener('click', closeCart));
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeExit(); setPanel(false); } });

  $$('.js-atc').forEach(b => b.addEventListener('click', () => {
    add(LAMP[state.variant].id, state.qty);
    if (state.addon) add('note');
    const cb = $('.cart-btn'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
    openCart();
  }));
  $('.js-checkout').addEventListener('click', () => toast(cart.length ? 'Demo: this goes to Shopify checkout on the live store' : 'Your cart is empty'));
  render();

  /* ---------- how it works ---------- */
  const labels = ['Step 01 · Slide in your note', 'Step 02 · Hold it above the base', 'Step 03 · Let go. It floats.'];
  const visual = $('.how__visual');
  const setStep = i => {
    visual.dataset.step = i;
    $$('.step').forEach(s => s.classList.toggle('is-on', +s.dataset.step === i));
    $('.js-steplabel').textContent = labels[i];
  };
  $$('.step').forEach(s => s.addEventListener('click', () => setStep(+s.dataset.step)));

  /* ---------- mood ---------- */
  const moodTxt = { warm: 'Warm 2700K glow for evenings, cosy and golden.', cool: 'Crisp 6000K white. Clean on camera and sharp on a work desk.', rgb: 'Colour-cycling RGB that matches any gaming setup.' };
  $$('.mood__tabs button').forEach(b => b.addEventListener('click', () => {
    const m = b.dataset.mood;
    document.body.dataset.mood = m;
    $$('.mood__tabs button').forEach(x => x.classList.toggle('is-on', x === b));
    $$('.mood__bg img').forEach(i => i.classList.toggle('is-on', i.dataset.bg === m));
    $('.js-mooddesc').textContent = moodTxt[m];
  }));

  /* ---------- reviews filter ---------- */
  $$('.rfilter button').forEach(b => b.addEventListener('click', () => {
    $$('.rfilter button').forEach(x => x.classList.toggle('is-on', x === b));
    $$('.rcard').forEach(c => c.classList.toggle('is-hidden', b.dataset.f !== 'all' && !c.dataset.tags.includes(b.dataset.f)));
  }));

  /* ---------- sticky add-to-cart ---------- */
  const sticky = $('.sticky-atc');
  const heroEl = $('.hero'), pbox = $('.pbox'), footer = $('.footer');
  const vis = { hero: true, pbox: false, footer: false };
  const updSticky = () => sticky.classList.toggle('is-on', !vis.hero && !vis.pbox && !vis.footer);
  new IntersectionObserver(es => es.forEach(e => {
    const k = e.target === heroEl ? 'hero' : e.target === pbox ? 'pbox' : 'footer';
    vis[k] = e.isIntersecting; updSticky();
  }), { threshold: 0.05 }).observe(heroEl);
  const io2 = new IntersectionObserver(es => es.forEach(e => { vis[e.target === pbox ? 'pbox' : 'footer'] = e.isIntersecting; updSticky(); }), { threshold: 0.05 });
  io2.observe(pbox); io2.observe(footer);

  /* ---------- exit intent (desktop, once per session, not if cart has items) ---------- */
  const exitEl = $('.exit');
  const openExit = () => { exitEl.classList.add('is-on'); exitEl.setAttribute('aria-hidden', 'false'); sessionStorage.setItem('hovr-exit', '1'); };
  function closeExit() { exitEl.classList.remove('is-on'); exitEl.setAttribute('aria-hidden', 'true'); }
  const armedAt = Date.now();
  document.addEventListener('mouseout', e => {
    if (e.relatedTarget || e.clientY > 10) return;
    if (Date.now() - armedAt < 8000 || sessionStorage.getItem('hovr-exit') || cart.length || document.body.classList.contains('cro-on')) return;
    if (matchMedia('(pointer:fine)').matches) openExit();
  });
  $('.exit__x').addEventListener('click', closeExit);
  exitEl.addEventListener('click', e => { if (e.target === exitEl) closeExit(); });
  $('.js-code').addEventListener('click', () => { navigator.clipboard?.writeText('FLOAT10'); toast('Code FLOAT10 copied ✓'); });
  $('.exit__go').addEventListener('click', () => { closeExit(); toast('FLOAT10 will be applied at checkout'); location.hash = 'shop'; });

  /* ---------- newsletter ---------- */
  $('.news').addEventListener('submit', e => { e.preventDefault(); toast('Welcome! Your 10% code: FLOAT10'); e.target.reset(); });

  /* ---------- CRO notes mode ---------- */
  const CRO = [
    ['Announcement bar', 'Leads with the offer (45% off) and a <em>real daily dispatch cutoff</em> that resets every weekday at 2pm. That is honest urgency, not a fake looping timer. Free shipping starts at $79, just above one lamp, so people add an add-on to reach it (<em>higher order value</em>).'],
    ['Hero: the 5-second test', 'In 5 seconds a visitor knows what it is, why it is cool and what the deal is. The rating sits <em>above</em> the headline so trust comes first. There is one main CTA, and "Free shipping · 90-day returns" right under it handles risk before anyone has to ask. The animated product shows it floats even before videos are added.'],
    ['Trust marquee', 'Answers the three biggest first-time-buyer worries straight after the first CTA: shipping cost, returns and checkout safety.'],
    ['4 benefits, not features', 'Four short cards are easy to scan on mobile. Each one answers a silent question: Is it real? Will my note fit? Will it suit my room? Is it hard?'],
    ['Buy box on the homepage', 'Most ad traffic for one-product stores lands on the homepage, so every extra click loses buyers. Customers can buy here with no product page in between. Classic vs Glow (tagged <em>Most popular</em>) steers people to the higher-margin model. "Gift one" bundles, the add-on checkbox, the delivery date and payment icons all lift <em>conversion rate and order value</em>.'],
    ['How it works (scroll story)', 'Takes away the doubt "Is it hard to set up?". On desktop the steps play as you scroll, like a product video. It works now and will be even stronger with the client\'s own clips.'],
    ['Interactive light moods', 'Tapping changes the whole section\'s mood. Interaction keeps people on the page longer, and it shows off the <em>Glow model</em>, which is the higher-priced variant.'],
    ['Made for every space', 'Helps visitors picture it in <em>their own</em> room (gamers, office, home, shops). Imagining owning something is a strong buying trigger.'],
    ['Comparison table', 'Handles the "I can get one cheaper elsewhere" objection and justifies the price before reviews back it up.'],
    ['Reviews with filters', 'Placed right after the price justification, when visitors are most sceptical. The rating breakdown, photo reviews and filters (gift, setup) let each visitor find someone like them. On the live store this is powered by Judge.me or Loox.'],
    ['Gifting angle', 'A big share of buyers are buying a gift. This section speaks to them directly, repeats the dispatch countdown and points to the "Gift one" bundle.'],
    ['90-day guarantee', 'Risk reversal right before the final ask. 90 days is longer than competitors and removes the last reason to wait.'],
    ['FAQ', 'Handles the remaining objections (noise, power cuts, setup) and offers live chat, so a question never turns into a lost sale.'],
    ['Final CTA', 'People who scroll to the bottom are high intent. We repeat the price, the saving and the deadline with one big button.'],
    ['Footer email capture', 'Not everyone buys on the first visit. 10% off for an email captures them for abandoned-cart and browse flows in Klaviyo or Shopify Email.'],
  ];
  const EXTRA_NOTES = [
    ['Sticky add-to-cart', 'Appears once the hero is out of view, so the buy button is always one tap away (hidden near the buy box and footer).'],
    ['Premium side cart', 'Opens instantly so the visitor stays on the page. It has a free-shipping progress bar, one-tap upsells, bundle savings shown, optional shipping protection, trust badges and payment icons. Every element raises <em>order value</em>.'],
    ['Exit-intent offer', 'Desktop only, once per session, and never if the cart has items. It gives a last-chance code to visitors who are about to leave without being annoying.'],
  ];
  const sections = $$('[data-cro]');
  sections.forEach(sec => {
    const i = +sec.dataset.cro - 1, [t, d] = CRO[i];
    const pin = document.createElement('div');
    pin.className = 'cro-pin';
    pin.innerHTML = `<b>${i + 1}</b><div><strong>${t}</strong><span>${d.replace(/<[^>]+>/g, '').split('. ')[0]}.</span></div>`;
    pin.addEventListener('click', () => { setPanel(true); const li = $(`.js-crolist li[data-i="${i}"]`); li?.scrollIntoView({ block: 'center', behavior: 'smooth' }); li?.animate([{ background: '#ffe6d6' }, { background: 'transparent' }], { duration: 1600 }); });
    sec.appendChild(pin);
  });
  $('.js-crolist').innerHTML = CRO.map(([t, d], i) => `<li data-i="${i}"><b class="n">${i + 1}</b><div><strong>${t}</strong><p>${d}</p></div></li>`).join('') +
    EXTRA_NOTES.map(([t, d]) => `<li data-x><b class="n">+</b><div><strong>${t}</strong><p>${d}</p></div></li>`).join('');
  $('.cro-toggle small').textContent = `${CRO.length + EXTRA_NOTES.length} CRO decisions`;
  $$('.js-crolist li[data-i]').forEach(li => li.addEventListener('click', () => {
    const sec = sections.find(s => +s.dataset.cro - 1 === +li.dataset.i);
    if (innerWidth < 760) setPanel(false);
    sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  const crobtn = $('.cro-toggle');
  function setPanel(on) { document.body.classList.toggle('cro-panel-on', on); $('.cro-panel').setAttribute('aria-hidden', String(!on)); }
  crobtn.addEventListener('click', () => {
    const on = !document.body.classList.contains('cro-on');
    document.body.classList.toggle('cro-on', on); crobtn.setAttribute('aria-pressed', String(on));
    $('.cro-toggle__t').textContent = on ? 'Hide CRO notes' : 'Why this layout?';
    setPanel(on);
  });
  $('.cro-panel__x').addEventListener('click', () => setPanel(false));
  if (location.search.includes('notes')) crobtn.click();

  /* ---------- GSAP motion ---------- */
  const startMotion = () => {
    if (!window.gsap || reduced) { $$('.reveal').forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; }); return; }
    gsap.registerPlugin(ScrollTrigger);

    // hero intro
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero__h1 .line>span', { yPercent: 110, duration: 1.2, stagger: .12 })
      .from('.rating-pill', { y: 20, opacity: 0, duration: .8 }, '-=.9')
      .from('.hero__sub, .hero__ctas, .hero__micro', { y: 24, opacity: 0, duration: .9, stagger: .08 }, '-=.8')
      .from('.stage__product', { y: 80, opacity: 0, scale: .9, duration: 1.4 }, .1)
      .from('.chip', { opacity: 0, scale: .8, duration: .8, stagger: .12 }, '-=.9');

    // reveals
    ScrollTrigger.batch('.reveal', { start: 'top 88%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: .08 }) });

    // hero parallax on scroll
    gsap.to('.stage__product', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // review bars fill
    gsap.from('.rsum__bars em', { width: 0, duration: 1.4, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.rsum', start: 'top 85%' } });

    // pinned how-it-works on desktop
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1081px)', () => {
      ScrollTrigger.create({
        trigger: '.how', start: 'top top', end: '+=1400', pin: true, pinSpacing: true,
        onUpdate: self => { const i = Math.min(2, Math.floor(self.progress * 3)); if (+visual.dataset.step !== i) setStep(i); }
      });
    });
    mm.add('(max-width: 1080px)', () => {
      let i = 0; const id = setInterval(() => { i = (i + 1) % 3; setStep(i); }, 2600);
      return () => clearInterval(id);
    });

    // mouse tilt on hero product
    const stage = $('.stage');
    if (matchMedia('(pointer:fine)').matches) {
      const rx = gsap.quickTo('.stage__product', 'rotationX', { duration: .8, ease: 'power3' });
      const ry = gsap.quickTo('.stage__product', 'rotationY', { duration: .8, ease: 'power3' });
      const cx = gsap.quickTo('.chip', 'x', { duration: 1.2, ease: 'power3' });
      $('.hero').addEventListener('mousemove', e => {
        const r = stage.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        rx(-y * 10); ry(x * 14); cx(x * 24);
      });
      // magnetic buttons
      $$('.magnetic').forEach(b => {
        const mx = gsap.quickTo(b, 'x', { duration: .5, ease: 'power3' }), my = gsap.quickTo(b, 'y', { duration: .5, ease: 'power3' });
        b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .18); my((e.clientY - r.top - r.height / 2) * .25); });
        b.addEventListener('mouseleave', () => { mx(0); my(0); });
      });
    }
    addEventListener('load', () => ScrollTrigger.refresh());
  };
  if (window.gsap) startMotion(); else addEventListener('load', startMotion);
})();
