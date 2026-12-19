/* SWIRLA — Design 2 */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenis = null;

  /* ---------------- products ---------------- */
  const P = {
    starter: { name: 'Swirla Starter Set', sub: 'Swirla + 4 heads + wall hook', price: 69.99, was: 89.99, img: '../img/swirla-closeup.webp' },
    plus: { name: 'Starter + Head Pack', sub: '8 heads total', price: 79.99, was: 84.98, img: '../img/heads-flatlay.webp' },
    duo: { name: 'Swirla Duo', sub: 'Gift one, keep one', price: 129.99, was: 139.98, img: '../img/lifestyle.webp' },
    pack: { name: 'Replacement Head Pack', sub: 'All 4 heads', price: 14.99, img: '../img/head-pack.webp' },
    sub: { name: 'Fresh Heads Subscription', sub: 'Every 3 months · cancel anytime', price: 12.74, was: 14.99, img: '../img/head-pack.webp' },
    'head-0': { name: 'Big round head', sub: 'Floors, tile & tubs', price: 4.99, img: '../img/head-big-round.webp' },
    'head-1': { name: 'Grout point head', sub: 'Lines & corners', price: 4.99, img: '../img/head-grout-point.webp' },
    'head-2': { name: 'Soft glass pad', sub: 'Glass, mirrors & chrome', price: 4.99, img: '../img/head-glass-pad.webp' },
    'head-3': { name: 'Scour pad', sub: 'Soap scum & stovetops', price: 4.99, img: '../img/head-scour-pad.webp' }
  };
  const FREE_SHIP = 49, FREE_GIFT = 99, KEY = 'swirla-cart-v2';

  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || '[]').filter(i => P[i.id]); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };

  const cartEl = $('#cart'), overlay = $('#overlay');
  const openCart = () => { cartEl.classList.add('is-on'); overlay.classList.add('is-on'); cartEl.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); };
  const closeCart = () => { cartEl.classList.remove('is-on'); overlay.classList.remove('is-on'); cartEl.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); };

  function add(id, qty = 1, open = true) {
    if (!P[id]) return;
    if (id === 'sub' && cart.find(i => i.id === 'sub')) { if (open) openCart(); return; }
    const f = cart.find(i => i.id === id);
    f ? f.qty += qty : cart.push({ id, qty });
    save(); render();
    const c = $('#cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    if (open) openCart();
  }
  const setQty = (id, q) => { const f = cart.find(i => i.id === id); if (!f) return; f.qty = q; if (q <= 0) cart = cart.filter(i => i.id !== id); save(); render(); };

  function render() {
    const count = cart.reduce((a, i) => a + i.qty, 0);
    const subtotal = cart.reduce((a, i) => a + P[i.id].price * i.qty, 0);
    const saved = cart.reduce((a, i) => a + ((P[i.id].was || P[i.id].price) - P[i.id].price) * i.qty, 0);
    const gift = subtotal >= FREE_GIFT;
    $('#cartCount').textContent = count;
    $('#cartHeadCount').textContent = count;
    $('#cartItems').innerHTML = cart.map(i => {
      const p = P[i.id];
      return `<li class="it"><img src="${p.img}" alt=""><div><b>${p.name}</b><small>${p.sub}</small><br><div class="it__q"><button data-q="${i.id}" data-d="-1" aria-label="Decrease">−</button><span>${i.qty}</span><button data-q="${i.id}" data-d="1" aria-label="Increase">+</button></div></div><div class="it__r"><b>${money(p.price * i.qty)}</b>${p.was ? `<s>${money(p.was * i.qty)}</s>` : ''}<button class="it__rm" data-rm="${i.id}">Remove</button></div></li>`;
    }).join('') + (gift ? `<li class="it"><img src="../img/head-big-round.webp" alt=""><div><b>Free Big round head 🎁</b><small>Unlocked at $${FREE_GIFT}</small></div><div class="it__r"><b>FREE</b><s>$4.99</s></div></li>` : '');
    $('#cartEmpty').classList.toggle('is-on', !cart.length);
    $('#cartSub').style.display = cart.length ? '' : 'none';
    $('#cartSubToggle').checked = !!cart.find(i => i.id === 'sub');

    // bar: 0-49 fills first half, 49-99 second half
    const pct = subtotal <= FREE_SHIP ? subtotal / FREE_SHIP * 50 : 50 + Math.min((subtotal - FREE_SHIP) / (FREE_GIFT - FREE_SHIP), 1) * 50;
    $('#shipBar').style.width = pct + '%';
    $('#perk1').classList.toggle('ok', subtotal >= FREE_SHIP);
    $('#perk2').classList.toggle('ok', gift);
    const m = $('#shipMsg');
    if (!subtotal) m.innerHTML = `Free shipping on orders over <b>$${FREE_SHIP}</b>`;
    else if (subtotal < FREE_SHIP) m.innerHTML = `You're <b>${money(FREE_SHIP - subtotal)}</b> away from free shipping`;
    else if (!gift) m.innerHTML = `Free shipping unlocked ✓ Add <b>${money(FREE_GIFT - subtotal)}</b> for a free spare head`;
    else m.innerHTML = `🎉 <b>Free shipping + free spare head</b> unlocked`;

    $('#cartSubtotal').textContent = money(subtotal);
    $('#cartSave').textContent = money(saved + (gift ? 4.99 : 0));
    $('#cartSaveRow').style.display = saved > 0 || gift ? '' : 'none';
    $('#checkout').style.opacity = cart.length ? 1 : .5;

    const hasMain = cart.some(i => ['starter', 'plus', 'duo'].includes(i.id));
    const pool = hasMain ? ['pack', 'head-1', 'head-2', 'head-3', 'duo'] : ['starter', 'pack', 'head-1', 'head-3'];
    const tags = { pack: 'Most added', 'head-1': 'For grout', 'head-2': 'For glass', 'head-3': 'For stovetops', starter: 'Bestseller', duo: 'Gift idea' };
    const ups = pool.filter(id => !cart.find(i => i.id === id) && !(id === 'starter' && hasMain)).slice(0, 4);
    $('#upsells').innerHTML = ups.map(id => `<div class="up"><span class="up__tag">${tags[id]}</span><img src="${P[id].img}" alt=""><b>${P[id].name}</b><small>${money(P[id].price)}</small><button data-upadd="${id}">+ Add</button></div>`).join('');
    $('#upsWrap').style.display = ups.length ? '' : 'none';
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]'); if (a) { e.preventDefault(); add(a.dataset.add); }
    const q = e.target.closest('[data-q]'); if (q) { const f = cart.find(i => i.id === q.dataset.q); f && setQty(f.id, f.qty + +q.dataset.d); }
    const rm = e.target.closest('[data-rm]'); if (rm) setQty(rm.dataset.rm, 0);
    const up = e.target.closest('[data-upadd]'); if (up) add(up.dataset.upadd);
  });
  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  overlay.addEventListener('click', () => { closeCart(); closeNotes(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeNotes(); } });
  $('#cartSubToggle').addEventListener('change', e => e.target.checked ? add('sub') : setQty('sub', 0));
  $('#checkout').addEventListener('click', () => toast('Concept only: this goes to Shopify checkout'));

  let tt;
  function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('is-on'), 2400); }

  /* ---------------- buy section ---------------- */
  const qty = $('#qty');
  const setVal = () => $('input[name=set]:checked').value;
  const upd = () => {
    const q = Math.max(1, Math.min(9, parseInt(qty.value) || 1)); qty.value = q;
    $('#buyTotal').textContent = money(P[setVal()].price * q + ($('#subToggle').checked ? P.sub.price : 0));
    $$('.set').forEach(s => { const on = s.querySelector('input').checked; s.querySelector('.set__pick').textContent = on ? 'Selected ✓' : 'Select'; });
  };
  $('#qMinus').addEventListener('click', () => { qty.value = (+qty.value || 1) - 1; upd(); });
  $('#qPlus').addEventListener('click', () => { qty.value = (+qty.value || 1) + 1; upd(); });
  qty.addEventListener('input', upd);
  $$('input[name=set]').forEach(r => r.addEventListener('change', upd));
  $('#subToggle').addEventListener('change', upd);
  $('#buyAdd').addEventListener('click', () => { add(setVal(), +qty.value || 1, false); if ($('#subToggle').checked) add('sub', 1, false); openCart(); });

  const cut = () => {
    const now = new Date(), c = new Date(now); c.setHours(14, 0, 0, 0);
    let when = 'today'; if (c <= now) { c.setDate(c.getDate() + 1); when = 'tomorrow'; }
    const d = c - now; $('#cutoff').textContent = `${Math.floor(d / 36e5)}h ${Math.floor(d % 36e5 / 6e4)}m`;
    $('#cutoff').nextElementSibling.textContent = when;
  };
  cut(); setInterval(cut, 30000);

  /* ---------------- scrub canvas ---------------- */
  const stage = $('#scrubStage'), cv = $('#scrubCanvas'), ctx = cv.getContext('2d', { willReadFrequently: true });
  const cursor = $('#scrubCursor');
  let W, H, dpr, last = null, done = false, total = 0;
  function dirty() {
    const r = stage.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    // base grime
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#9C8A6A'); g.addColorStop(.5, '#B3A07C'); g.addColorStop(1, '#8D7B5C');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // dark tile grout lines still showing through
    ctx.strokeStyle = 'rgba(70,55,35,.55)'; ctx.lineWidth = 4;
    for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(i * W / 4, 0); ctx.lineTo(i * W / 4, H); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, i * H / 4); ctx.lineTo(W, i * H / 4); ctx.stroke(); }
    // blotches & soap scum
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 70; i++) {
      const x = rnd() * W, y = rnd() * H, rr = 10 + rnd() * 60;
      const bg = ctx.createRadialGradient(x, y, 0, x, y, rr);
      const dark = rnd() > .4;
      bg.addColorStop(0, dark ? 'rgba(80,60,35,.55)' : 'rgba(235,228,210,.5)'); bg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.fill();
    }
    for (let i = 0; i < 900; i++) { ctx.fillStyle = rnd() > .5 ? 'rgba(60,45,25,.35)' : 'rgba(255,250,235,.3)'; ctx.fillRect(rnd() * W, rnd() * H, 1.5 + rnd() * 2, 1.5 + rnd() * 2); }
    done = false; stage.classList.remove('is-done'); setPct(0);
  }
  const brush = () => Math.max(34, W * .09);
  function scrubAt(x, y) {
    ctx.globalCompositeOperation = 'destination-out';
    const from = last || { x, y }, dist = Math.hypot(x - from.x, y - from.y), steps = Math.max(1, dist / 6);
    for (let i = 0; i <= steps; i++) {
      const px = from.x + (x - from.x) * i / steps, py = from.y + (y - from.y) * i / steps;
      const rg = ctx.createRadialGradient(px, py, 0, px, py, brush());
      rg.addColorStop(0, 'rgba(0,0,0,.9)'); rg.addColorStop(.7, 'rgba(0,0,0,.6)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(px, py, brush(), 0, 7); ctx.fill();
    }
    last = { x, y };
  }
  function setPct(p) { $('#scrubPct').textContent = p; $('#scrubBar').style.width = p + '%'; }
  let checkT = 0;
  function measure() {
    const d = ctx.getImageData(0, 0, cv.width, cv.height).data; let clear = 0, n = 0;
    for (let i = 3; i < d.length; i += 4 * 24) { n++; if (d[i] < 60) clear++; }
    const p = Math.min(100, Math.round(clear / n * 100));
    setPct(p);
    if (p >= 80 && !done) { done = true; stage.classList.add('is-done'); ctx.clearRect(0, 0, W, H); setPct(100); }
  }
  const pos = e => { const r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  stage.addEventListener('pointerenter', () => stage.classList.add('is-active'));
  stage.addEventListener('pointerleave', () => { stage.classList.remove('is-active'); last = null; });
  stage.addEventListener('pointerdown', e => { if (e.target.closest('.scrub__done')) return; stage.classList.add('is-active', 'is-touched'); last = null; });
  stage.addEventListener('pointermove', e => {
    if (e.target.closest('.scrub__done')) return;
    const { x, y } = pos(e);
    cursor.style.transform = `translate(${x}px,${y}px)`;
    // mouse scrubs on hover; touch / pen scrubs while pressed
    if (done || (e.pointerType !== 'mouse' && !e.pressure)) return;
    stage.classList.add('is-touched');
    scrubAt(x, y); total++;
    const now = performance.now(); if (now - checkT > 180) { checkT = now; measure(); }
  });
  $('#scrubReset').addEventListener('click', () => { last = null; dirty(); });
  let rw; addEventListener('resize', () => { clearTimeout(rw); rw = setTimeout(() => { if (!done) dirty(); }, 250); });
  dirty();

  /* ---------------- anatomy hotspots ---------------- */
  const setHs = i => {
    $$('#anatList li').forEach(l => l.classList.toggle('is-on', +l.dataset.hs === i));
    $$('.hs').forEach(h => h.classList.toggle('is-on', +h.dataset.hs === i));
  };
  $$('[data-hs]').forEach(el => { el.addEventListener('mouseenter', () => setHs(+el.dataset.hs)); el.addEventListener('click', () => setHs(+el.dataset.hs)); });
  let hsi = 0, hsTimer = setInterval(() => { if (!reduce) setHs(hsi = (hsi + 1) % 4); }, 3200);
  $('.anat').addEventListener('pointerenter', () => clearInterval(hsTimer));

  /* ---------------- reveal / counters / timeline ---------------- */
  $$('.reveal').forEach(el => { const s = [...el.parentElement.children].filter(c => c.classList.contains('reveal')); el.style.setProperty('--d', s.indexOf(el) * .08 + 's'); });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; const el = e.target, to = +el.dataset.to, t0 = performance.now();
    const st = t => { const k = Math.min((t - t0) / 1500, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(st); };
    reduce ? el.textContent = to : requestAnimationFrame(st); cio.unobserve(el);
  }), { threshold: .5 });
  $$('.count').forEach(el => cio.observe(el));

  /* ---------------- header / sticky / menu ---------------- */
  const header = $('#header'), sticky = $('#stickyBuy');
  let heroGone = false, buyIn = false;
  const upSticky = () => { header.classList.toggle('is-scrolled', scrollY > 20); sticky.classList.toggle('is-on', heroGone && !buyIn); };
  new IntersectionObserver(([e]) => { heroGone = !e.isIntersecting && e.boundingClientRect.top < 0; upSticky(); }).observe($('.buycard'));
  new IntersectionObserver(([e]) => { buyIn = e.isIntersecting; upSticky(); }, { threshold: .1 }).observe($('#buy'));
  addEventListener('scroll', upSticky, { passive: true });
  const burger = $('#burger'), links = $('#navLinks');
  burger.addEventListener('click', () => { const on = links.classList.toggle('is-on'); burger.classList.toggle('is-on', on); burger.setAttribute('aria-expanded', on); });
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => { links.classList.remove('is-on'); burger.classList.remove('is-on'); }));
  $('#news').addEventListener('submit', e => { e.preventDefault(); e.target.hidden = true; $('#newsOk').hidden = false; });

  /* ---------------- motion ---------------- */
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); if (id.length < 2) return; const t = $(id); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: -90 }); }));
  }
  const desk = matchMedia('(min-width: 901px)').matches;
  if (window.gsap && !reduce) {
    const ST = window.ScrollTrigger; if (ST) { gsap.registerPlugin(ST); lenis && lenis.on('scroll', ST.update); }
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero__h .ln>span', { yPercent: 110, duration: 1.3, stagger: .12 })
      .from('.arch', { clipPath: 'inset(100% 0 0 0 round 400px 400px 36px 36px)', duration: 1.5 }, .2)
      .from('.arch img', { scale: 1.35, duration: 2 }, .2)
      .from('.seal', { scale: 0, rotate: -180, duration: 1.2, ease: 'back.out(1.6)' }, .8)
      .from('.hero__l > *, .buycard', { y: 30, opacity: 0, duration: 1, stagger: .08 }, .5)
      .from('.arch__tag', { scale: .5, opacity: 0, stagger: .15, duration: .8, ease: 'back.out(2)' }, 1.1);
    if (ST) {
      gsap.to('.hero__h', { yPercent: -14, opacity: .4, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.arch img', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      if (desk) {
        const track = $('#headsTrack');
        const dist = () => track.scrollWidth - innerWidth;
        gsap.to(track, {
          x: () => -dist(), ease: 'none',
          scrollTrigger: { trigger: '.heads', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .6, invalidateOnRefresh: true,
            onUpdate: s => { $('#headsBar').style.width = s.progress * 100 + '%'; } }
        });
      }
      gsap.from('.foot__word', { yPercent: 35, ease: 'none', scrollTrigger: { trigger: '.foot', start: 'top bottom', end: 'bottom bottom', scrub: true } });
      gsap.from('.final h2', { scale: .85, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'center center', scrub: true } });
    }
    if (matchMedia('(pointer:fine)').matches) $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .15, y: (e.clientY - r.top - r.height / 2) * .3, duration: .4 }); });
      b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }));
    });
  }
  if (!desk || !window.gsap) {
    // mobile: progress bar follows the native swipe
    const track = $('#headsTrack');
    track.addEventListener('scroll', () => { $('#headsBar').style.width = (track.scrollLeft / (track.scrollWidth - track.clientWidth)) * 100 + '%'; }, { passive: true });
  }

  /* ---------------- design notes ---------------- */
  const NOTES = [
    ['Moving offer strip', 'A slow marquee shows all 4 buying reasons at once (gift offer, free shipping, free returns, subscription). Easy to swap for Black Friday or Christmas.'],
    ['Hero: big promise, product, price, buy', 'Your line "Scrub\'s dead. Swirla\'s here." becomes the hero, gallery style. The product sits in an arch like a premium tech launch. The buy card on the right gives price, rating and Add to cart above the fold, with stock, returns and payment trust right under the button.'],
    ['"Scrub this tile" interactive demo', 'The signature moment. Visitors clean a dirty tile with a spinning Swirla cursor. Playing with the product makes people feel the result, keeps them on the page longer, and ends with an Add to cart when the tile is spotless.'],
    ['4 heads, horizontal scroll', 'The page turns sideways (swipe on mobile) to show each head like a product launch: what it cleans, and a $4.99 spare button. It ends with "All 4 come in the box" and a buy button.'],
    ['Product anatomy with hotspots', 'Points on the real product photo explain the handle, tilting head, waterproof motor and click-on heads. Answers "is it well made?" without a wall of text. Starred numbers are placeholders to confirm.'],
    ['How it works', 'Three big photos with three short steps. Shows it\'s easy before we ask for money.'],
    ['Honest comparison', 'Swirla in the middle, lifted and coloured, between a hand brush and a corded spin brush. Shoppers compare anyway; this stops them leaving to research on Amazon.'],
    ['Reviews wall', 'One big featured quote plus two rows of moving reviews. Placed right before the offer, where doubt is highest. Sample reviews for layout; real ones connect from a reviews app (e.g. Judge.me).'],
    ['Choose your Swirla (main offer)', '3 big picture cards. The middle "Most popular" set raises average order value; the Duo targets gifting. Live total, free shipping, returns and a ships-today timer remove the last doubts. Prices and the $89.99 compare-at are suggestions to confirm.'],
    ['Subscribe & save toggle', 'Sits right in the checkout bar, so adding repeat head deliveries is one tap. Turns one-time buyers into monthly income (Shopify Subscriptions / Recharge / Seal).'],
    ['Subscription timeline', 'Shows exactly what happens: today, month 3, month 6, month 9. Clear and honest, with skip or cancel anytime, so people feel safe subscribing.'],
    ['Guarantee + FAQ side by side', 'The 14-day promise stays in view (sticky) while people read the answers. Risk reversal next to objections is a strong closer.'],
    ['Final call to action', 'A bold violet "Let it spin." with a spinning head behind it. Last push for people who read everything.'],
    ['Footer email capture', '10% off for an email catches visitors not ready today, so you can win them back with emails.'],
    ['Mobile sticky Add to cart', 'Once the hero buy card scrolls away, a slim bar keeps "Add to cart" one tap away on phones.']
  ];
  const notesEl = $('#notes'), notesBtn = $('#notesBtn');
  $$('[data-note]').forEach(sec => {
    const n = +sec.dataset.note, d = NOTES[n - 1]; if (!d) return;
    if (getComputedStyle(sec).position === 'static') sec.style.position = 'relative';
    const pin = document.createElement('button'); pin.type = 'button'; pin.className = 'pin'; pin.setAttribute('aria-label', 'Design note ' + n);
    pin.innerHTML = `${n}<span class="pin__tip"><b>${d[0]}</b>${d[1]}</span>`; sec.appendChild(pin);
  });
  $('#notesList').innerHTML = NOTES.map((d, i) => `<li data-go="${i + 1}"><span class="n">${i + 1}</span><div><b>${d[0]}</b><p>${d[1]}</p></div></li>`).join('');
  $('#notesList').addEventListener('click', e => {
    const li = e.target.closest('[data-go]'); if (!li) return; const t = $(`[data-note="${li.dataset.go}"]`); if (!t) return;
    if (innerWidth < 900) closeNotes();
    lenis ? lenis.scrollTo(t, { offset: -90 }) : t.scrollIntoView({ behavior: 'smooth' });
  });
  function openNotes() { notesEl.classList.add('is-on'); notesEl.setAttribute('aria-hidden', 'false'); document.body.classList.add('show-notes'); notesBtn.setAttribute('aria-pressed', 'true'); }
  function closeNotes() { notesEl.classList.remove('is-on'); notesEl.setAttribute('aria-hidden', 'true'); }
  notesBtn.addEventListener('click', () => { if (notesEl.classList.contains('is-on')) { closeNotes(); document.body.classList.remove('show-notes'); notesBtn.setAttribute('aria-pressed', 'false'); } else openNotes(); });
  $('#notesClose').addEventListener('click', closeNotes);
  if (/[?&]notes=1/.test(location.search)) openNotes();

  upd(); render();
})();
