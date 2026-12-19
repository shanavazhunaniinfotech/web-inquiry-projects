/* HOVR V2 — product page */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* mount product renders */
  const tpl = $('#hovrTpl');
  $$('.js-hovr').forEach(el => el.appendChild(tpl.content.cloneNode(true)));
  $$('.pcard--off .js-hovr').forEach(el => el.classList.add('is-off'));

  /* toast */
  const toastEl = $('.js-toast'); let tt;
  const toast = m => { toastEl.textContent = m; toastEl.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('is-on'), 2600); };

  /* nav */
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
  $$('.js-eta').forEach(e => e.textContent = `${fmt(addBiz(new Date(), 5))} – ${fmt(addBiz(new Date(), 9))}`);

  /* catalogue */
  const LAMP = {
    light:   { id: 'lamp-light',   name: 'HOVR Glow',    sub: 'With light', price: 69.95, compare: 129.95 },
    nolight: { id: 'lamp-nolight', name: 'HOVR Classic', sub: 'No light',   price: 59.95, compare: 109.95 }
  };
  const EXTRAS = {
    note:    { id: 'note',    name: 'Collector Display Note', sub: 'Gold-foil, made to float',          price: 9.95,  compare: 14.95, img: 'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?w=500&q=60&auto=format&fit=crop', tag: 'Top add-on' },
    giftbox: { id: 'giftbox', name: 'Gift Box',               sub: 'Arrives wrapped and ready to give', price: 6.95,  compare: 9.95,  img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=500&q=60&auto=format&fit=crop', tag: 'Gifting' },
    frame:   { id: 'frame',   name: 'Spare Frame',            sub: 'Display a second note or swap between favourites', price: 12.95, compare: 19.95, emoji: '🖼️' },
    remote:  { id: 'remote',  name: 'Light Remote',           sub: 'Switch light modes from the sofa',  price: 7.95,  compare: 11.95, emoji: '🎛️' }
  };
  const FREE_SHIP = 79, PROTECT = 2.95;
  const bundleOff = q => q >= 3 ? .15 : q === 2 ? .10 : 0;

  /* buy panel */
  const state = { variant: 'light', qty: 1, note: false, gift: false };
  const moodName = { warm: 'Warm light', cool: 'Cool light', rgb: 'RGB light' };
  const stage = $('.js-stage'), panel = $('.panel');
  function updateBox() {
    const v = LAMP[state.variant];
    const unit = v.price * (1 - bundleOff(state.qty));
    const total = unit * state.qty + (state.note ? EXTRAS.note.price : 0) + (state.gift ? EXTRAS.giftbox.price : 0);
    const cmp = v.compare * state.qty + (state.note ? EXTRAS.note.compare : 0) + (state.gift ? EXTRAS.giftbox.compare : 0);
    const off = state.variant === 'nolight';
    stage.classList.toggle('is-off', off);
    $$('.pslide .js-hovr', stage).forEach(h => h.classList.toggle('is-off', off));
    panel.classList.toggle('is-classic', off);
    $('.js-total').textContent = money(total);
    $('.js-totalcmp').textContent = money(cmp);
    $('.js-save').textContent = 'You save ' + money(cmp - total);
    $('.js-offpct').textContent = '-' + Math.round((1 - total / cmp) * 100) + '%';
    $('.js-prevlabel').textContent = off ? `${v.name} · No light` : `${v.name} · ${moodName[document.body.dataset.mood]}`;
    $('.js-vname').textContent = v.name;
    $('.js-sprice').textContent = money(v.price);
    $('.js-scmp').textContent = money(v.compare);
  }
  $$('.seg button').forEach(b => b.addEventListener('click', () => {
    document.body.dataset.mood = b.dataset.mood;
    $$('.seg button').forEach(x => x.classList.toggle('is-on', x === b));
    updateBox();
  }));
  $$('input[name="variant"]').forEach(r => r.addEventListener('change', () => { state.variant = r.value; updateBox(); }));
  $$('input[name="qty"]').forEach(r => r.addEventListener('change', () => { state.qty = +r.value; updateBox(); }));
  $('#addonNote').addEventListener('change', e => { state.note = e.target.checked; updateBox(); });
  $('#addonGift').addEventListener('change', e => { state.gift = e.target.checked; updateBox(); });
  updateBox();

  $$('[data-pick]').forEach(b => b.addEventListener('click', () => {
    const r = $(`input[name="variant"][value="${b.dataset.pick}"]`);
    r.checked = true; r.dispatchEvent(new Event('change'));
    $('#buy').scrollIntoView({ behavior: 'smooth' });
    toast(`${LAMP[b.dataset.pick].name} selected ✓`);
  }));

  /* gallery */
  const slides = $$('.pslide'), thumbs = $$('.pthumbs button');
  let cur = 0;
  const go = i => {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('is-on', k === cur));
    thumbs.forEach((t, k) => t.classList.toggle('is-on', k === cur));
    $('.js-count-slide').textContent = `${cur + 1} / ${slides.length}`;
  };
  thumbs.forEach(b => b.addEventListener('click', () => go(+b.dataset.go)));
  $('.js-prev').addEventListener('click', () => go(cur - 1));
  $('.js-next').addEventListener('click', () => go(cur + 1));
  let sx = null;
  stage.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); sx = null; });
  $('.play').addEventListener('click', () => toast('Demo: the client\'s product video plays here'));

  /* cart (shared with the V2 homepage) */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('hovr2-cart') || '[]'); } catch (e) { cart = []; }
  let protect = localStorage.getItem('hovr2-protect') === '1';
  const lookup = id => Object.values(LAMP).find(p => p.id === id) || Object.values(EXTRAS).find(p => p.id === id);
  cart = cart.filter(l => lookup(l.id));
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

    $('.js-xsell').innerHTML = Object.values(EXTRAS).map(p => {
      const inCart = cart.some(l => l.id === p.id);
      return `<article class="xcard${inCart ? ' is-in' : ''}">
        <div class="xcard__img">${p.img ? `<img src="${p.img}" alt="" loading="lazy">` : p.emoji}${p.tag ? `<span class="xcard__tag">${p.tag}</span>` : ''}</div>
        <div class="xcard__b"><b>${p.name}</b><small>${p.sub}</small>
          <div class="xcard__row"><span class="xcard__p">+${money(p.price)}<s>${money(p.compare)}</s></span>
          <button class="pill pill--ink" data-up="${p.id}">${inCart ? '✓ In your bag' : 'Add'}</button></div></div></article>`;
    }).join('');
  }
  $('.js-items').addEventListener('click', e => {
    const li = e.target.closest('.citem'); if (!li) return;
    const l = cart.find(x => x.id === li.dataset.id);
    if (e.target.dataset.q) { l.qty += +e.target.dataset.q; if (l.qty < 1) cart = cart.filter(x => x !== l); }
    if (e.target.hasAttribute('data-rm')) cart = cart.filter(x => x !== l);
    save(); render();
  });
  const onUp = e => {
    const b = e.target.closest('[data-up]'); if (!b) return;
    if (b.closest('.xcard.is-in')) { openCart(); return; }
    add(b.dataset.up); toast('Added to your bag ✓');
  };
  $('.js-upsells').addEventListener('click', onUp);
  $('.js-xsell').addEventListener('click', onUp);
  $('.js-protect').addEventListener('change', e => { protect = e.target.checked; save(); render(); });

  const openCart = () => { document.body.classList.add('cart-open'); cartEl.setAttribute('aria-hidden', 'false'); };
  const closeCart = () => { document.body.classList.remove('cart-open'); cartEl.setAttribute('aria-hidden', 'true'); };
  $$('[data-open-cart]').forEach(b => b.addEventListener('click', openCart));
  $$('[data-close-cart]').forEach(b => b.addEventListener('click', closeCart));
  const bump = () => { const cb = $('.nav__cart'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump'); };
  $$('.js-atc').forEach(b => b.addEventListener('click', () => {
    add(LAMP[state.variant].id, state.qty);
    if (state.note) add('note');
    if (state.gift) add('giftbox');
    bump(); openCart();
  }));
  $('.js-giftadd').addEventListener('click', () => {
    if (!cart.some(l => l.id.startsWith('lamp'))) add(LAMP[state.variant].id, 1);
    if (!cart.some(l => l.id === 'giftbox')) add('giftbox');
    bump(); openCart();
  });
  $('.js-checkout').addEventListener('click', () => toast(cart.length ? 'Demo: this goes to Shopify checkout on the live store' : 'Your bag is empty'));
  render();

  /* sticky buy bar */
  const sticky = $('.sticky'), mainAtc = $('.js-atc-main'), footer = $('.footer');
  const vis = { atc: true, footer: false };
  const upd = () => { const on = !vis.atc && !vis.footer; sticky.classList.toggle('is-on', on); document.body.classList.toggle('sticky-on', on); };
  new IntersectionObserver(es => es.forEach(e => { vis.atc = e.isIntersecting || e.boundingClientRect.top > 0; upd(); })).observe(mainAtc);
  new IntersectionObserver(es => es.forEach(e => { vis.footer = e.isIntersecting; upd(); })).observe(footer);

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
  $('.exit__go').addEventListener('click', () => { closeExit(); toast('FLOAT10 will be applied at checkout'); location.hash = 'buy'; });
  $('.news').addEventListener('submit', e => { e.preventDefault(); toast('Welcome! Your 10% code: FLOAT10'); e.target.reset(); });

  /* CRO notes */
  const CRO = [
    ['Offer strip', 'The offer and a <em>real daily dispatch cutoff</em> that resets every weekday at 2pm. Honest urgency, not a fake timer. The time must match the store\'s real dispatch time.'],
    ['Everything to buy, together at the top', 'Paid traffic lands here, so the gallery, price and every choice sit side by side. The preview updates live as the visitor picks Classic or Glow, a light mood and a quantity. People value what they help build. "Money that floats." sells the feeling, and the product name stays clear for search. The gallery has a slot for the client\'s spin video. Under the button: free shipping, returns, the ships-today countdown and the delivery date.'],
    ['Trust row', 'Five promises that remove first-purchase fear, right where the first scroll lands.'],
    ['The product story', 'One big, calm sentence explains what it is, like a magazine. It gives visitors who want to understand it before buying a reason to keep reading.'],
    ['4 benefits', 'Four tiles in different styles, each answering a silent question: Does it really float? Does it look good at night? Is it hard? Is it a good gift?'],
    ['Classic or Glow', 'Both versions side by side, light off and light on, so the difference is obvious. "Most popular" steers people to Glow, the <em>higher-priced</em> version. Each button selects that version and scrolls back up.'],
    ['Horizontal how-it-works', 'A pinned sideways scroll that feels like a product film. Three steps remove the "is it hard to set up?" worry, and the magnet tip prevents the most common support question.'],
    ['What\'s in the box + specs', 'Detail-checkers look for this before they pay. Showing exactly what arrives reduces refund requests.'],
    ['Us vs cheap copies', 'Two clear columns, ours bold and theirs muted. It justifies the price before the visitor goes shopping around.'],
    ['Review wall', 'A moving row of reviews feels like endless proof, and the big "4.8" gives instant credibility. On the live store this comes from Judge.me or Loox.'],
    ['Complete the setup', 'A cross-sell row for the add-ons. One tap adds them and the bag updates. This raises <em>average order value</em>.'],
    ['Gift + guarantee', 'A big share of buyers are buying a gift, so one button adds the lamp and the gift box together. The guarantee sits right next to it, so risk reversal comes just before the final ask.'],
    ['FAQ', 'The eight real questions people ask before buying, in plain language, with a chat link so no question turns into a lost sale.'],
    ['Final CTA', 'A huge "Float yours." with the product floating over the words, one button, the price and the dispatch countdown.'],
  ];
  const EXTRA = [
    ['Sticky buy bar', 'A glass pill appears once the main button scrolls away, so buying is always one tap away. It hides over the footer.'],
    ['Floating side cart', 'Shared with the homepage, so the bag follows the visitor. Free-shipping bar, one-tap upsells, bundle savings and optional shipping protection, all built to raise <em>order value</em>.'],
    ['Polite exit offer', 'Desktop only, once per visit, never if the bag has items, with a plain "No thanks".'],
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
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCart(); closeExit(); setPanel(false); }
    if (document.activeElement?.closest?.('.preview') && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) go(cur + (e.key === 'ArrowRight' ? 1 : -1));
  });
  if (location.search.includes('notes')) crobtn.click();

  /* motion */
  const motion = () => {
    if (!window.gsap || reduced) { $$('.reveal').forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; }); return; }
    gsap.registerPlugin(ScrollTrigger);
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .from('.preview__stage', { y: 40, opacity: 0, scale: .97, duration: 1.2 })
      .from('.panel', { y: 40, opacity: 0, duration: 1.1 }, .1);
    ScrollTrigger.batch('.reveal', { start: 'top 88%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: .08 }) });
    gsap.from('.rbars em', { width: 0, duration: 1.4, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.rbars', start: 'top 88%' } });
    gsap.to('.story__img img', { yPercent: 6, scale: 1.06, ease: 'none', scrollTrigger: { trigger: '.story__img', start: 'top bottom', end: 'bottom top', scrub: true } });
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1081px)', () => {
      const track = $('.how__track');
      const dist = () => track.scrollWidth - innerWidth;
      gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: '.how', start: 'top top', end: () => '+=' + dist(), pin: '.how__pin', scrub: 1, invalidateOnRefresh: true,
          onUpdate: s => { $('.js-howbar').style.width = (s.progress * 100) + '%'; } }
      });
      gsap.from('.final__h', { scale: .8, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'center center', scrub: true } });
    });
    if (matchMedia('(pointer:fine)').matches) {
      $$('.magnetic').forEach(b => {
        const mx = gsap.quickTo(b, 'x', { duration: .5, ease: 'power3' }), my = gsap.quickTo(b, 'y', { duration: .5, ease: 'power3' });
        b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .12); my((e.clientY - r.top - r.height / 2) * .2); });
        b.addEventListener('mouseleave', () => { mx(0); my(0); });
      });
      const h = $('.pslide[data-slide="0"] .hovr');
      const rx = gsap.quickTo(h, 'rotationX', { duration: .8 }), ry = gsap.quickTo(h, 'rotationY', { duration: .8 });
      stage.addEventListener('mousemove', e => { const r = stage.getBoundingClientRect(); rx(-((e.clientY - r.top) / r.height - .5) * 10); ry(((e.clientX - r.left) / r.width - .5) * 14); });
    }
    addEventListener('load', () => ScrollTrigger.refresh());
  };
  if (window.gsap) motion(); else addEventListener('load', motion);
})();
