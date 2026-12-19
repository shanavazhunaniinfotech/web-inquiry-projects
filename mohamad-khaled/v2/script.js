/* HOVR V2 — light editorial CRO homepage */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* mount product renders */
  const tpl = $('#hovrTpl');
  $$('.js-hovr').forEach(el => el.appendChild(tpl.content.cloneNode(true)));

  /* toast */
  const toastEl = $('.js-toast'); let tt;
  const toast = m => { toastEl.textContent = m; toastEl.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('is-on'), 2600); };

  /* nav shadow */
  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 30);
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

  /* ETA */
  const addBiz = (date, n) => { const d = new Date(date); while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n--; } return d; };
  const fmt = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  $('.js-eta').textContent = `${fmt(addBiz(new Date(), 5))} – ${fmt(addBiz(new Date(), 9))}`;

  /* catalogue */
  const LAMP = {
    light:   { id: 'lamp-light',   name: 'HOVR Glow',    sub: 'With 3 light moods', price: 69.95, compare: 129.95 },
    nolight: { id: 'lamp-nolight', name: 'HOVR Classic', sub: 'Without light',      price: 59.95, compare: 109.95 }
  };
  const EXTRAS = {
    note:    { id: 'note',    name: 'Collector Display Note', sub: 'Gold-foil, made to float', price: 9.95,  compare: 14.95, img: 'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?w=200&q=60&auto=format&fit=crop', tag: 'Top add-on' },
    giftbox: { id: 'giftbox', name: 'Luxe Gift Box + Card',   sub: 'Ribbon and handwritten card', price: 6.95, compare: 9.95, img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=200&q=60&auto=format&fit=crop' },
    frame:   { id: 'frame',   name: 'Spare Floating Frame',   sub: 'Swap notes in seconds', price: 12.95, compare: 19.95, emoji: '🖼️' },
    remote:  { id: 'remote',  name: 'Light Mode Remote',      sub: 'Switch moods from the sofa', price: 7.95, compare: 11.95, emoji: '🎛️' }
  };
  const FREE_SHIP = 79, PROTECT = 2.95;
  const bundleOff = q => q >= 3 ? .15 : q === 2 ? .10 : 0;

  /* mood (shared by bento + configurator) */
  const moodTxt = { warm: 'Warm 2700K glow, cosy and golden.', cool: 'Crisp 6000K white. Clean on camera and sharp on a desk.', rgb: 'Colour-cycling RGB that matches any gaming setup.' };
  const moodName = { warm: 'Warm light', cool: 'Cool light', rgb: 'RGB light' };
  const setMood = m => {
    document.body.dataset.mood = m;
    $$('.seg button').forEach(b => b.classList.toggle('is-on', b.dataset.mood === m));
    $('.js-moodtxt').textContent = moodTxt[m];
    updateBox();
  };
  $$('.seg button').forEach(b => b.addEventListener('click', () => setMood(b.dataset.mood)));

  /* configurator */
  const state = { variant: 'light', qty: 1, addon: false };
  function updateBox() {
    const v = LAMP[state.variant];
    const unit = v.price * (1 - bundleOff(state.qty));
    const total = unit * state.qty + (state.addon ? EXTRAS.note.price : 0);
    const cmp = v.compare * state.qty + (state.addon ? EXTRAS.note.compare : 0);
    document.body.dataset.light = state.variant === 'light' ? 'on' : 'off';
    $('.js-total').textContent = money(total);
    $('.js-totalcmp').textContent = money(cmp);
    $('.js-save').textContent = 'You save ' + money(cmp - total);
    $('.js-offpct').textContent = '-' + Math.round((1 - total / cmp) * 100) + '%';
    $('.js-prevlabel').textContent = state.variant === 'light' ? `${v.name} · ${moodName[document.body.dataset.mood]}` : `${v.name} · No light`;
    $('.js-vname').textContent = v.name;
    $('.js-sprice').textContent = money(v.price);
    $('.js-scmp').textContent = money(v.compare);
  }
  $$('input[name="variant"]').forEach(r => r.addEventListener('change', () => { state.variant = r.value; updateBox(); }));
  $$('input[name="qty"]').forEach(r => r.addEventListener('change', () => { state.qty = +r.value; updateBox(); }));
  $('#addonNote').addEventListener('change', e => { state.addon = e.target.checked; updateBox(); });
  updateBox();

  /* cart */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('hovr2-cart') || '[]'); } catch (e) { cart = []; }
  let protect = localStorage.getItem('hovr2-protect') === '1';
  const lookup = id => Object.values(LAMP).find(p => p.id === id) || Object.values(EXTRAS).find(p => p.id === id);
  const unitPrice = l => { const p = lookup(l.id); return l.id.startsWith('lamp') ? p.price * (1 - bundleOff(l.qty)) : p.price; };
  const save = () => { localStorage.setItem('hovr2-cart', JSON.stringify(cart)); localStorage.setItem('hovr2-protect', protect ? '1' : '0'); };
  const add = (id, qty = 1) => { const l = cart.find(x => x.id === id); l ? l.qty += qty : cart.push({ id, qty }); save(); render(); };
  const cartEl = $('.cart');

  function render() {
    const count = cart.reduce((a, l) => a + l.qty, 0);
    $$('.js-count').forEach(e => e.textContent = count);
    $('.js-count-txt').textContent = count;
    cartEl.classList.toggle('is-empty', !cart.length);
    $('.js-items').innerHTML = cart.map(l => {
      const p = lookup(l.id), u = unitPrice(l), off = l.id.startsWith('lamp') ? bundleOff(l.qty) : 0;
      return `<li class="citem" data-id="${l.id}">
        <div class="citem__img">${p.img ? `<img src="${p.img}" alt="">` : (p.emoji || 'HOVR')}</div>
        <div><h5>${p.name}</h5><small>${p.sub}${off ? ` · <b style="color:#2f7a00;font-weight:500">Bundle −${off * 100}%</b>` : ''}</small>
          <div class="qtyc"><button data-q="-1" aria-label="Decrease">−</button><span>${l.qty}</span><button data-q="1" aria-label="Increase">+</button></div></div>
        <div class="citem__r"><b>${money(u * l.qty)}</b><s>${money(p.compare * l.qty)}</s><button class="citem__rm" data-rm>Remove</button></div></li>`;
    }).join('');
    const items = cart.reduce((a, l) => a + unitPrice(l) * l.qty, 0);
    const sub = items + (cart.length && protect ? PROTECT : 0);
    const cmp = cart.reduce((a, l) => a + lookup(l.id).compare * l.qty, 0);
    $$('.js-sub').forEach(e => e.textContent = money(sub));
    $('.js-saved').textContent = cmp - items > 0 ? `You're saving ${money(cmp - items)} today` : '';
    const left = FREE_SHIP - items;
    $('.js-shipmsg').innerHTML = !cart.length ? `Spend <b>${money(FREE_SHIP)}</b> for free shipping`
      : left > 0 ? `Add <b>${money(left)}</b> more for <b>free shipping</b>` : `You've unlocked <b>free shipping</b> ✓`;
    $('.js-shipbar').style.width = (cart.length ? Math.min(100, items / FREE_SHIP * 100) : 0) + '%';
    const ups = Object.values(EXTRAS).filter(p => !cart.find(l => l.id === p.id));
    if (!cart.some(l => l.id.startsWith('lamp'))) ups.unshift({ ...LAMP.light, emoji: '✨', tag: 'Best-seller' });
    $('.js-upsells').innerHTML = ups.map(p => `<div class="ucard">
      <div class="ucard__img">${p.img ? `<img src="${p.img}" alt="" loading="lazy">` : p.emoji}</div>
      <div><b>${p.name}${p.tag ? `<em>${p.tag}</em>` : ''}</b><span>${money(p.price)}<s>${money(p.compare)}</s></span></div>
      <button data-up="${p.id}">Add</button></div>`).join('');
    $('.upsell').style.display = ups.length ? '' : 'none';
    $('.js-protect').checked = protect;
  }
  $('.js-items').addEventListener('click', e => {
    const li = e.target.closest('.citem'); if (!li) return;
    const l = cart.find(x => x.id === li.dataset.id);
    if (e.target.dataset.q) { l.qty += +e.target.dataset.q; if (l.qty < 1) cart = cart.filter(x => x !== l); }
    if (e.target.hasAttribute('data-rm')) cart = cart.filter(x => x !== l);
    save(); render();
  });
  $('.js-upsells').addEventListener('click', e => { const b = e.target.closest('[data-up]'); if (b) { add(b.dataset.up); toast('Added to your bag ✓'); } });
  $('.js-protect').addEventListener('change', e => { protect = e.target.checked; save(); render(); });

  const openCart = () => { document.body.classList.add('cart-open'); cartEl.setAttribute('aria-hidden', 'false'); };
  const closeCart = () => { document.body.classList.remove('cart-open'); cartEl.setAttribute('aria-hidden', 'true'); };
  $$('[data-open-cart]').forEach(b => b.addEventListener('click', openCart));
  $$('[data-close-cart]').forEach(b => b.addEventListener('click', closeCart));
  $$('.js-atc').forEach(b => b.addEventListener('click', () => {
    add(LAMP[state.variant].id, state.qty);
    if (state.addon) add('note');
    const cb = $('.nav__cart'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
    openCart();
  }));
  $('.js-checkout').addEventListener('click', () => toast(cart.length ? 'Demo: this goes to Shopify checkout on the live store' : 'Your bag is empty'));
  render();

  /* sticky ATC */
  const sticky = $('.sticky');
  const vis = { hero: true, config: false, footer: false };
  const map = new Map([[$('.hero'), 'hero'], [$('.config'), 'config'], [$('.footer'), 'footer']]);
  const io = new IntersectionObserver(es => { es.forEach(e => vis[map.get(e.target)] = e.isIntersecting); const on = !vis.hero && !vis.config && !vis.footer; sticky.classList.toggle('is-on', on); document.body.classList.toggle('sticky-on', on); }, { threshold: .05 });
  map.forEach((_, el) => io.observe(el));

  /* exit intent */
  const exitEl = $('.exit');
  const closeExit = () => { exitEl.classList.remove('is-on'); exitEl.setAttribute('aria-hidden', 'true'); };
  const armed = Date.now();
  document.addEventListener('mouseout', e => {
    if (e.relatedTarget || e.clientY > 10) return;
    if (Date.now() - armed < 8000 || sessionStorage.getItem('hovr2-exit') || cart.length || document.body.classList.contains('cro-on')) return;
    if (matchMedia('(pointer:fine)').matches) { exitEl.classList.add('is-on'); exitEl.setAttribute('aria-hidden', 'false'); sessionStorage.setItem('hovr2-exit', '1'); }
  });
  $('.exit__x').addEventListener('click', closeExit);
  $('.exit__no').addEventListener('click', closeExit);
  exitEl.addEventListener('click', e => { if (e.target === exitEl) closeExit(); });
  $('.js-code').addEventListener('click', () => { navigator.clipboard?.writeText('FLOAT10'); toast('Code FLOAT10 copied ✓'); });
  $('.exit__go').addEventListener('click', () => { closeExit(); toast('FLOAT10 will be applied at checkout'); location.hash = 'configure'; });

  $('.news').addEventListener('submit', e => { e.preventDefault(); toast('Welcome! Your 10% code: FLOAT10'); e.target.reset(); });

  /* CRO notes */
  const CRO = [
    ['Offer strip', 'A slim, calm bar with the offer and a <em>real</em> daily dispatch cutoff that resets every weekday at 2pm. It creates urgency without the "cheap dropship store" feel.'],
    ['Hero: the product IS the headline', 'The floating lamp sits <em>inside</em> the headline ("Money, [product] suspended."), so the eye lands on the product first. Faces, the rating, the price, the saving and risk-free points all sit around a single black CTA. The spec bar (2 cm · 0 dB · 3 moods · 60 s) answers the "is it good?" question in numbers.'],
    ['Trust row', 'The five promises that remove first-purchase fear, placed right where the first scroll lands.'],
    ['Bento grid', 'An Apple-style bento packs 6 selling points into one screen: an interactive light switcher, a lifestyle photo, "real levitation", a review, any-currency and gift-ready. Different tile sizes make it <em>scannable</em>, and the interaction builds engagement.'],
    ['Horizontal how-it-works', 'A pinned sideways scroll feels like a product film. It removes the "is it hard to set up?" doubt in three cards, and the progress bar keeps people scrolling.'],
    ['Live configurator (buy box)', 'Instead of a plain product block, visitors "build" their HOVR and the preview updates live with model, light mood and quantity. People value what they help create (<em>IKEA effect</em>). "Most popular" steers to the higher-margin Glow, "Gift one" lifts order value, and the total always shows the saving.'],
    ['HOVR vs knock-offs', 'Two clear columns, ours bold and theirs muted. It justifies the price before the visitor goes shopping around elsewhere.'],
    ['Two-row review wall', 'Moving rows of reviews feel like endless proof. The big "4.8" and the rating bars give instant credibility. On the live store this is powered by Judge.me or Loox with verified reviews.'],
    ['Gift + guarantee duo', 'A big share of buyers are buying a gift, so we speak to them directly with the dispatch countdown. The guarantee sits right next to it, so risk reversal comes just before the final ask.'],
    ['FAQ', 'The heading stays visible on desktop while the answers open in clean cards, with a live chat link so no question turns into a lost sale.'],
    ['Final CTA', 'A huge "Float yours." with the product floating over the words. People who scroll this far are high intent, so we give them one button, the price and the deadline.'],
    ['Footer + 10% email capture', 'Captures visitors who don\'t buy yet for abandoned-cart and browse emails. The oversized wordmark finishes the premium brand feel.'],
  ];
  const EXTRA = [
    ['Floating side cart', 'A rounded card-style cart with a free-shipping progress bar, one-tap upsells, bundle savings, optional shipping protection and trust lines. Built to raise <em>order value</em>.'],
    ['Sticky buy bar', 'A small glass pill appears once the hero is gone, so buying is always one tap away (hidden near the configurator).'],
    ['Polite exit offer', 'Desktop only, once per visit, and never if the bag has items. It has a plain "No thanks" with no guilt-tripping.'],
  ];
  const secs = $$('[data-cro]');
  secs.forEach(sec => {
    const i = +sec.dataset.cro - 1, [t, d] = CRO[i];
    const pin = document.createElement('div');
    pin.className = 'cro-pin';
    pin.innerHTML = `<b>${i + 1}</b><div><strong>${t}</strong><span>${d.replace(/<[^>]+>/g, '').split('. ')[0]}.</span></div>`;
    pin.addEventListener('click', () => { setPanel(true); $(`.js-crolist li[data-i="${i}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
    sec.appendChild(pin);
  });
  $('.js-crolist').innerHTML = CRO.map(([t, d], i) => `<li data-i="${i}"><b class="n">${i + 1}</b><div><strong>${t}</strong><p>${d}</p></div></li>`).join('') +
    EXTRA.map(([t, d]) => `<li><b class="n">+</b><div><strong>${t}</strong><p>${d}</p></div></li>`).join('');
  $('.cro-toggle small').textContent = `${CRO.length + EXTRA.length} decisions`;
  $$('.js-crolist li[data-i]').forEach(li => li.addEventListener('click', () => {
    if (innerWidth < 760) setPanel(false);
    secs.find(s => +s.dataset.cro - 1 === +li.dataset.i).scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  const crobtn = $('.cro-toggle');
  function setPanel(on) { document.body.classList.toggle('cro-panel-on', on); $('.cro-panel').setAttribute('aria-hidden', String(!on)); }
  crobtn.addEventListener('click', () => {
    const on = !document.body.classList.contains('cro-on');
    document.body.classList.toggle('cro-on', on); crobtn.setAttribute('aria-pressed', String(on));
    $('.cro-toggle__t').textContent = on ? 'Hide notes' : 'Why this layout?';
    setPanel(on);
  });
  $('.cro-panel__x').addEventListener('click', () => setPanel(false));
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeExit(); setPanel(false); } });
  if (location.search.includes('notes')) crobtn.click();

  /* motion */
  const motion = () => {
    if (!window.gsap || reduced) { $$('.reveal').forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; }); return; }
    gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hl>span', { yPercent: 110, duration: 1.3, stagger: .1 }, .1)
      .from('.hero__product', { scale: .6, opacity: 0, duration: 1.6 }, 0)
      .from('.proof, .hero__sub, .hero__cta, .hero__specs', { y: 24, opacity: 0, duration: 1, stagger: .08 }, .5);

    ScrollTrigger.batch('.reveal', { start: 'top 88%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: .08 }) });
    gsap.from('.rbars em', { width: 0, duration: 1.4, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.rbars', start: 'top 88%' } });

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1081px)', () => {
      // hero words drift apart as you scroll
      gsap.to('.hl--l', { xPercent: -14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hl--r', { xPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero__product .js-hovr', { y: 80, scale: 1.1, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      // horizontal how-it-works
      const track = $('.how__track');
      const dist = () => track.scrollWidth - innerWidth;
      gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: '.how', start: 'top top', end: () => '+=' + dist(), pin: '.how__pin', scrub: 1, invalidateOnRefresh: true,
          onUpdate: s => { $('.js-howbar').style.width = (s.progress * 100) + '%'; } }
      });
      // final headline scale
      gsap.from('.final__h', { scale: .8, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'center center', scrub: true } });
    });

    if (matchMedia('(pointer:fine)').matches) {
      $$('.magnetic').forEach(b => {
        const mx = gsap.quickTo(b, 'x', { duration: .5, ease: 'power3' }), my = gsap.quickTo(b, 'y', { duration: .5, ease: 'power3' });
        b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .15); my((e.clientY - r.top - r.height / 2) * .25); });
        b.addEventListener('mouseleave', () => { mx(0); my(0); });
      });
      const prod = $('.hero__product .hovr');
      const rx = gsap.quickTo(prod, 'rotationX', { duration: .8 }), ry = gsap.quickTo(prod, 'rotationY', { duration: .8 });
      $('.hero').addEventListener('mousemove', e => { rx(-(e.clientY / innerHeight - .5) * 10); ry((e.clientX / innerWidth - .5) * 16); });
    }
    addEventListener('load', () => ScrollTrigger.refresh());
  };
  if (window.gsap) motion(); else addEventListener('load', motion);
})();
