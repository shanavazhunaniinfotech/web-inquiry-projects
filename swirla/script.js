/* SWIRLA — CRO homepage concept */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- products ---------------- */
  const P = {
    starter: { name: 'Swirla Starter Set', sub: 'Swirla + 4 heads + wall hook', price: 69.99, was: 89.99, img: 'img/swirla-closeup.webp' },
    plus:    { name: 'Starter + Spare Head Pack', sub: '8 heads total', price: 79.99, was: 84.98, img: 'img/heads-flatlay.webp' },
    duo:     { name: 'Swirla Duo', sub: 'Gift one, keep one', price: 129.99, was: 139.98, img: 'img/swirla-full.webp' },
    pack:    { name: 'Replacement Head Pack', sub: 'All 4 heads, one-time', price: 14.99, img: 'img/head-pack.webp' },
    sub:     { name: 'Fresh Heads Subscription', sub: 'Head Pack every 3 months', price: 12.74, was: 14.99, img: 'img/head-pack.webp', badge: 'Save 15%' },
    'head-0':{ name: 'Big round head', sub: 'Floors, tiles & tubs', price: 4.99, img: 'img/head-big-round.webp' },
    'head-1':{ name: 'Grout point head', sub: 'Lines & corners', price: 4.99, img: 'img/head-grout-point.webp' },
    'head-2':{ name: 'Soft glass pad', sub: 'Doors, mirrors & chrome', price: 4.99, img: 'img/head-glass-pad.webp' },
    'head-3':{ name: 'Scour pad', sub: 'Soap scum & stovetops', price: 4.99, img: 'img/head-scour-pad.webp' }
  };
  const FREE_SHIP = 49, FREE_GIFT = 99;

  /* ---------------- cart state ---------------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('swirla-cart') || '[]').filter(i => P[i.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('swirla-cart', JSON.stringify(cart)); } catch (e) {} };

  const cartEl = $('#cart'), overlay = $('#overlay');
  const openCart = () => { cartEl.classList.add('is-on'); overlay.classList.add('is-on'); cartEl.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); };
  const closeCart = () => { cartEl.classList.remove('is-on'); overlay.classList.remove('is-on'); cartEl.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); };

  function add(id, qty = 1, open = true) {
    if (!P[id]) return;
    if (id === 'sub' && cart.find(i => i.id === 'sub')) { render(); if (open) openCart(); return; }
    const f = cart.find(i => i.id === id);
    f ? f.qty += qty : cart.push({ id, qty });
    save(); render();
    const c = $('#cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    if (open) openCart(); else toast('Added: ' + P[id].name);
  }
  const setQty = (id, q) => { const f = cart.find(i => i.id === id); if (!f) return; f.qty = q; if (f.qty <= 0) cart = cart.filter(i => i.id !== id); save(); render(); };

  function render() {
    const list = $('#cartItems');
    const count = cart.reduce((a, i) => a + i.qty, 0);
    const subtotal = cart.reduce((a, i) => a + P[i.id].price * i.qty, 0);
    const saved = cart.reduce((a, i) => a + ((P[i.id].was || P[i.id].price) - P[i.id].price) * i.qty, 0);
    $('#cartCount').textContent = count;
    $('#cartHeadCount').textContent = `(${count})`;

    list.innerHTML = cart.map(i => {
      const p = P[i.id];
      return `<li class="ci">
        <img src="${p.img}" alt="">
        <div><b>${p.name}</b><small>${p.sub}${i.id === 'sub' ? ' · cancel anytime' : ''}</small><br>
          <div class="ci__qty"><button data-q="${i.id}" data-d="-1" aria-label="Decrease">−</button><span>${i.qty}</span><button data-q="${i.id}" data-d="1" aria-label="Increase">+</button></div></div>
        <div class="ci__r"><b>${money(p.price * i.qty)}</b>${p.was ? `<s>${money(p.was * i.qty)}</s>` : ''}<button class="ci__rm" data-rm="${i.id}">Remove</button></div>
      </li>`;
    }).join('') + (subtotal >= FREE_GIFT ? `<li class="ci"><img src="img/head-big-round.webp" alt=""><div><b>Free Big round head 🎁</b><small>Unlocked at $${FREE_GIFT}</small></div><div class="ci__r"><b>FREE</b><s>$4.99</s></div></li>` : '');

    $('#cartEmpty').classList.toggle('is-on', !cart.length);
    $('#cartSub').style.display = cart.length ? '' : 'none';
    $('#cartSubToggle').checked = !!cart.find(i => i.id === 'sub');

    // progress bar: two tiers
    const pct = Math.min(subtotal / FREE_GIFT, 1) * 100;
    $('#shipBar').style.width = pct + '%';
    $('#shipTruck').style.left = Math.max(pct, 3) + '%';
    const msg = $('#shipMsg');
    if (subtotal === 0) msg.innerHTML = `Free shipping on orders over <b>$${FREE_SHIP}</b>`;
    else if (subtotal < FREE_SHIP) msg.innerHTML = `You're <b>${money(FREE_SHIP - subtotal)}</b> away from free shipping`;
    else if (subtotal < FREE_GIFT) msg.innerHTML = `🎉 Free shipping unlocked! Add <b>${money(FREE_GIFT - subtotal)}</b> for a free spare head`;
    else msg.innerHTML = `🎉 You unlocked <b>free shipping + a free spare head</b>`;
    $('#perk1').classList.toggle('ok', subtotal >= FREE_SHIP);
    $('#perk2').classList.toggle('ok', subtotal >= FREE_GIFT);

    $('#cartSubtotal').textContent = money(subtotal);
    $('#cartSave').textContent = money(saved + (subtotal >= FREE_GIFT ? 4.99 : 0));
    $('#cartSaveRow').style.display = saved > 0 || subtotal >= FREE_GIFT ? '' : 'none';
    $('#checkout').disabled = !cart.length;
    $('#checkout').style.opacity = cart.length ? 1 : .5;

    // smart upsells: what's not in the cart yet
    const hasMain = cart.some(i => ['starter', 'plus', 'duo'].includes(i.id));
    const pool = hasMain ? ['pack', 'head-1', 'head-2', 'head-3', 'starter'] : ['starter', 'pack', 'head-1', 'head-3'];
    const ups = pool.filter(id => !cart.find(i => i.id === id) && !(id === 'starter' && hasMain)).slice(0, 3);
    $('#upsells').innerHTML = ups.map(id => {
      const p = P[id];
      const why = id === 'pack' ? 'Most added' : id === 'head-1' ? 'For grout' : id === 'starter' ? 'Bestseller' : id === 'head-2' ? 'For glass' : 'For stovetops';
      return `<div class="up"><img src="${p.img}" alt=""><div><b>${p.name}</b><small>${money(p.price)}</small><br><span class="tag tag--lilac">${why}</span></div><button data-upadd="${id}" aria-label="Add ${p.name}">+</button></div>`;
    }).join('');
    $('.upsell').style.display = ups.length ? '' : 'none';
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); add(a.dataset.add); }
    const q = e.target.closest('[data-q]');
    if (q) { const f = cart.find(i => i.id === q.dataset.q); f && setQty(f.id, f.qty + +q.dataset.d); }
    const rm = e.target.closest('[data-rm]');
    if (rm) setQty(rm.dataset.rm, 0);
    const up = e.target.closest('[data-upadd]');
    if (up) add(up.dataset.upadd, 1, true);
  });
  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  overlay.addEventListener('click', () => { closeCart(); closeNotes(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeNotes(); } });
  $('#cartSubToggle').addEventListener('change', e => { e.target.checked ? add('sub', 1, true) : setQty('sub', 0); });
  $('#checkout').addEventListener('click', () => toast('Concept only: this button goes to Shopify checkout'));

  /* ---------------- toast ---------------- */
  let tt;
  function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('is-on'), 2400); }

  /* ---------------- shop box ---------------- */
  const qtyIn = $('#qty');
  const bundle = () => $('input[name=bundle]:checked').value;
  const updTotal = () => {
    const q = Math.max(1, parseInt(qtyIn.value) || 1); qtyIn.value = q;
    let t = P[bundle()].price * q;
    if ($('#subToggle').checked) t += P.sub.price;
    $('#shopTotal').textContent = money(t);
  };
  $('#qMinus').addEventListener('click', () => { qtyIn.value = Math.max(1, (+qtyIn.value || 1) - 1); updTotal(); });
  $('#qPlus').addEventListener('click', () => { qtyIn.value = Math.min(9, (+qtyIn.value || 1) + 1); updTotal(); });
  qtyIn.addEventListener('input', updTotal);
  $$('input[name=bundle]').forEach(r => r.addEventListener('change', updTotal));
  $('#subToggle').addEventListener('change', updTotal);
  $('#shopAdd').addEventListener('click', () => {
    add(bundle(), Math.max(1, +qtyIn.value || 1), false);
    if ($('#subToggle').checked) add('sub', 1, false);
    openCart();
  });
  $$('.shop__thumbs button').forEach(b => b.addEventListener('click', () => {
    $$('.shop__thumbs button').forEach(x => x.classList.remove('is-active')); b.classList.add('is-active');
    const m = $('#shopMain'); m.style.opacity = 0;
    setTimeout(() => { m.src = b.dataset.src; m.style.opacity = 1; }, 200);
  }));

  // ships-today cutoff (2pm local)
  const cut = () => {
    const now = new Date(), c = new Date(now); c.setHours(14, 0, 0, 0);
    let diff = c - now, when = 'today';
    if (diff <= 0) { c.setDate(c.getDate() + 1); diff = c - now; when = 'tomorrow'; }
    const h = Math.floor(diff / 36e5), m = Math.floor(diff % 36e5 / 6e4);
    $('#cutoff').textContent = `${h}h ${m}m`;
    $('#cutoff').nextElementSibling.textContent = when;
  };
  cut(); setInterval(cut, 30000);

  /* ---------------- heads selector ---------------- */
  const HEADS = [
    { name: 'Big round', tag: 'Wide surfaces', img: 'img/head-big-round.webp', desc: 'Covers floors, tiles and tubs fast. Click it on and let it spin across wide surfaces.', p: 70, s: 55 },
    { name: 'Grout point', tag: 'Detail work', img: 'img/head-grout-point.webp', desc: 'A pointed head for the lines between tiles and the tight corners a round brush can\'t reach.', p: 85, s: 40 },
    { name: 'Soft glass pad', tag: 'Gentle shine', img: 'img/head-glass-pad.webp', desc: 'Soft enough for shower doors, mirrors and chrome. Streak-free shine without scratches.', p: 35, s: 95 },
    { name: 'Scour pad', tag: 'Tough grime', img: 'img/head-scour-pad.webp', desc: 'For soap scum on the tub and baked-on spots on the stovetop. Check your cooktop care guide first.', p: 95, s: 30 }
  ];
  let hi = 0, hTimer;
  function setHead(i, user) {
    hi = i;
    const h = HEADS[i];
    $$('.htab').forEach((t, k) => { t.classList.toggle('is-active', k === i); t.setAttribute('aria-selected', k === i); });
    const img = $('#headImg');
    img.classList.add('swap');
    setTimeout(() => { img.src = h.img; img.alt = h.name + ' head'; img.classList.remove('swap'); }, 300);
    $('#headName').textContent = h.name; $('#headTag').textContent = h.tag; $('#headDesc').textContent = h.desc;
    $('#mPower').style.setProperty('--v', h.p + '%'); $('#mSoft').style.setProperty('--v', h.s + '%');
    $('#headAdd').dataset.add = 'head-' + i;
    if (user) clearInterval(hTimer);
  }
  $$('.htab').forEach(t => t.addEventListener('click', () => setHead(+t.dataset.head, true)));
  // auto-cycle until the visitor interacts
  const headsSec = $('#heads');
  new IntersectionObserver(([e]) => {
    clearInterval(hTimer);
    if (e.isIntersecting && !reduce && !headsSec.dataset.touched) hTimer = setInterval(() => setHead((hi + 1) % 4), 3800);
  }, { threshold: .4 }).observe(headsSec);
  headsSec.addEventListener('pointerdown', () => { headsSec.dataset.touched = 1; clearInterval(hTimer); });

  /* ---------------- calculator ---------------- */
  const rB = $('#rBath'), rF = $('#rFreq');
  const calc = () => {
    $('#oBath').textContent = rB.value; $('#oFreq').textContent = rF.value;
    const hrs = Math.round(rB.value * rF.value * 12 * 0.5);
    $('#hours').textContent = hrs; $('#days').textContent = Math.max(1, Math.round(hrs / 4));
  };
  rB.addEventListener('input', calc); rF.addEventListener('input', calc); calc();

  /* ---------------- announcement rotator ---------------- */
  const ann = $$('.announce__track span'); let ai = 0;
  ann[0].classList.add('is-on');
  setInterval(() => {
    const cur = ann[ai]; cur.classList.remove('is-on'); cur.classList.add('is-out');
    setTimeout(() => cur.classList.remove('is-out'), 650);
    ai = (ai + 1) % ann.length; ann[ai].classList.add('is-on');
  }, 4200);

  /* ---------------- header / menu / sticky bar ---------------- */
  const header = $('#header'), sticky = $('#stickyBuy'), heroBuy = $('.hero__buy'), shop = $('#shop');
  let heroGone = false, shopIn = false;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', scrollY > 10);
    sticky.classList.toggle('is-on', heroGone && !shopIn);
  };
  new IntersectionObserver(([e]) => { heroGone = !e.isIntersecting && e.boundingClientRect.top < 0; onScroll(); }).observe(heroBuy);
  new IntersectionObserver(([e]) => { shopIn = e.isIntersecting; onScroll(); }, { threshold: .15 }).observe(shop);
  addEventListener('scroll', onScroll, { passive: true });
  const burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', () => { const on = nav.classList.toggle('is-on'); burger.classList.toggle('is-on', on); burger.setAttribute('aria-expanded', on); });
  $$('#nav a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('is-on'); burger.classList.remove('is-on'); }));

  /* ---------------- newsletter ---------------- */
  $('#news').addEventListener('submit', e => { e.preventDefault(); e.target.hidden = true; $('#newsOk').hidden = false; });

  /* ---------------- reveal + counters ---------------- */
  $$('.reveal').forEach(el => {
    const sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
    el.style.setProperty('--d', (sibs.indexOf(el) * 0.08) + 's');
  });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.to, t0 = performance.now();
    const step = t => { const k = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    reduce ? el.textContent = to : requestAnimationFrame(step);
    cio.unobserve(el);
  }), { threshold: .5 });
  $$('.count').forEach(el => cio.observe(el));

  /* ---------------- smooth scroll + GSAP motion ---------------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href'); if (id.length < 2) return;
      const t = $(id); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: -80 });
    }));
  }
  if (window.gsap && !reduce) {
    gsap.registerPlugin(window.ScrollTrigger);
    if (lenis) lenis.on('scroll', ScrollTrigger.update);
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero__title .line>span', { yPercent: 110, duration: 1.2, stagger: .12 })
      .from('.rating-pill', { y: 20, opacity: 0, duration: .8 }, 0)
      .from('.hero__sub, .hero__ticks, .hero__buy', { y: 30, opacity: 0, duration: 1, stagger: .1 }, .3)
      .from('.hero__card', { clipPath: 'inset(100% 0 0 0 round 34px)', duration: 1.4 }, .1)
      .from('.hero__card img', { scale: 1.3, duration: 1.8 }, .1)
      .from('.chip', { scale: .6, opacity: 0, duration: .8, stagger: .12, ease: 'back.out(1.8)' }, .8);
    gsap.to('.chip--1', { y: -14, duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.chip--2', { y: 12, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.chip--3', { y: -10, duration: 2.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    if (window.ScrollTrigger) {
      gsap.to('.hero__card img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.fromTo('.final>img', { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from('.footer__giant', { yPercent: 30, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });
    }
    // magnetic buttons (desktop)
    if (matchMedia('(pointer:fine)').matches) $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .18, y: (e.clientY - r.top - r.height / 2) * .3, duration: .4 }); });
      b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' }));
    });
  }

  /* ---------------- design notes ---------------- */
  const NOTES = [
    ['Announcement bar', 'Rotates the 3 biggest buying reasons (holiday gift offer, free shipping, free returns) before the visitor even scrolls. Offers can be swapped for Black Friday, Christmas, etc.'],
    ['Hero: product + price + buy button above the fold', 'In 3 seconds the visitor knows what it is (headline), why it matters (no kneeling, no scrubbing), what it costs ($69.99) and how to buy. Your strong line "Scrub\'s dead. Swirla\'s here." stays. Star rating and 3 quick ticks remove early doubt. The 2nd button "See it spin" catches people not ready to buy yet.'],
    ['Old way vs Swirla way', 'People buy relief from a pain. We name the pain (kneeling, sore wrists, 45 minutes) then show Swirla fixing it, with real photos of it working on a stovetop and tub as proof.'],
    ['Interactive head selector', 'The 4 heads are Swirla\'s biggest difference. Letting people tap their own problem (grout, glass, stovetop) makes them picture using it. It also sells spare heads ($4.99) right there.'],
    ['How it works in 3 steps', 'Shows it\'s easy: click, glide, rinse. Fewer "will this be complicated?" doubts means more add to carts.'],
    ['Feature bento', 'The key specs (reach, cordless USB-C, tilting head, waterproof, wall hook) in quick, scannable cards. Spec numbers marked * are placeholders until you confirm them.'],
    ['Comparison table', 'Shoppers compare anyway, usually on Amazon. We do it for them on our page so they don\'t leave the site to research.'],
    ['Time-back calculator', 'An interactive tool keeps people on the page longer and turns the benefit into a personal number ("40 hours back a year"), which makes $69.99 feel small.'],
    ['Reviews', 'Social proof placed right before the offer, where doubt is highest. These are sample reviews for layout only. On the live store we connect a reviews app (e.g. Judge.me) with real photo reviews.'],
    ['The offer box (main buy section)', '3 bundles with a "Most popular" middle option raise average order value. The Duo targets holiday gifting. Live total, trust badges, payment icons and a "ships today" timer push the decision. Bundle prices and the $89.99 compare-at price are suggestions for you to confirm.'],
    ['Subscribe & save toggle', 'You asked for head subscriptions. Placing the toggle right under the bundles turns a one-time sale into repeat income (works with Shopify Subscriptions / Recharge / Seal).'],
    ['Fresh Heads subscription section', 'Explains WHY to subscribe (bristles wear down) and removes the fear (skip or cancel anytime, reminder email).'],
    ['Guarantee', 'Your 14-day free returns, made big. Risk reversal is one of the strongest conversion levers for a new brand nobody has heard of yet.'],
    ['FAQ', 'Answers the last questions before checkout (charging, water, scratching, subscription). Uses your current FAQ answers.'],
    ['Final call to action', 'One last clean push for people who scrolled the whole page. Nobody reaches the bottom without a buy button.'],
    ['Footer + email capture', '10% off for email catches visitors who aren\'t ready today, so you can win them back with emails later.'],
    ['Mobile sticky Add to cart', 'Most traffic is mobile. Once the hero scrolls away, a small bar keeps "Add to cart" one tap away.']
  ];
  const notesEl = $('#notes'), notesBtn = $('#notesBtn');
  $$('[data-note]').forEach(sec => {
    const n = +sec.dataset.note, d = NOTES[n - 1]; if (!d) return;
    if (getComputedStyle(sec).position === 'static') sec.style.position = 'relative';
    const pin = document.createElement('button');
    pin.className = 'pin'; pin.type = 'button'; pin.setAttribute('aria-label', 'Design note ' + n);
    pin.innerHTML = `${n}<span class="pin__tip"><b>${d[0]}</b>${d[1]}</span>`;
    sec.appendChild(pin);
  });
  $('#notesList').innerHTML = NOTES.map((d, i) => `<li data-go="${i + 1}"><span class="n">${i + 1}</span><div><b>${d[0]}</b><p>${d[1]}</p></div></li>`).join('');
  $('#notesList').addEventListener('click', e => {
    const li = e.target.closest('[data-go]'); if (!li) return;
    const t = $(`[data-note="${li.dataset.go}"]`); if (!t) return;
    if (window.innerWidth < 900) closeNotes();
    document.body.classList.add('show-notes');
    lenis ? lenis.scrollTo(t, { offset: -90 }) : t.scrollIntoView({ behavior: 'smooth' });
  });
  function openNotes() { notesEl.classList.add('is-on'); notesEl.setAttribute('aria-hidden', 'false'); document.body.classList.add('show-notes'); notesBtn.setAttribute('aria-pressed', 'true'); }
  function closeNotes() { notesEl.classList.remove('is-on'); notesEl.setAttribute('aria-hidden', 'true'); }
  notesBtn.addEventListener('click', () => {
    if (notesEl.classList.contains('is-on')) { closeNotes(); document.body.classList.remove('show-notes'); notesBtn.setAttribute('aria-pressed', 'false'); }
    else openNotes();
  });
  $('#notesClose').addEventListener('click', closeNotes);
  if (/[?&]notes=1/.test(location.search)) openNotes();

  render();
})();
