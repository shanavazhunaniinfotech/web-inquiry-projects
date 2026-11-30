/* FragranceNet · Golden Hour counter — interactions */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- glass sweep masks follow each bottle's own silhouette ---------- */
  $$('.cut').forEach(f => {
    const inner = document.createElement('span'); inner.className = 'cut__in';
    while (f.firstChild) inner.appendChild(f.firstChild);
    f.appendChild(inner);
    const img = $('img', f);
    if (img) f.querySelector('.glass')?.style.setProperty('--m', `url("${img.getAttribute('src')}")`);
  });

  /* ---------- header ---------- */
  const hdr = $('#hdr');
  addEventListener('scroll', () => hdr.classList.toggle('is-scrolled', scrollY > 20), { passive: true });
  $('#burger').addEventListener('click', () => $('#nav').classList.toggle('open'));
  $$('#nav a').forEach(a => a.addEventListener('click', () => $('#nav').classList.remove('open')));

  /* ---------- catalogue (used by quiz + occasions) ---------- */
  const P = {
    eros:   { brand: 'Versace', name: 'Eros EDT 3.4 oz', img: 'img/eros.webp', was: 118, now: 64.99 },
    one:    { brand: 'Dolce & Gabbana', name: 'The One EDP 3.3 oz', img: 'img/the-one.webp', was: 130, now: 71.25 },
    opium:  { brand: 'Yves Saint Laurent', name: 'Black Opium EDP 3.0 oz', img: 'img/black-opium.webp', was: 155, now: 98.50 },
    no5:    { brand: 'Chanel', name: 'N°5 EDP 3.4 oz', img: 'img/no5.webp', was: 165, now: 139.00 },
    acqua:  { brand: 'Giorgio Armani', name: 'Acqua di Giò EDT 3.4 oz', img: 'img/acqua.webp', was: 120, now: 69.95 },
    candy:  { brand: 'Prada', name: 'Candy EDP 2.7 oz', img: 'img/candy.webp', was: 140, now: 72.40 },
    bleu:   { brand: 'Chanel', name: 'Bleu de Chanel EDP 3.4 oz', img: 'img/bleu.webp', was: 165, now: 142.00 },
    coco:   { brand: 'Chanel', name: 'Coco Noir EDP 3.4 oz', img: 'img/coco.webp', was: 170, now: 145.00 },
    gold:   { brand: 'Gift set', name: 'Golden Hour EDP 3-piece set', img: 'img/laurissi.webp', was: 128, now: 54.99 },
    clear:  { brand: 'Tom Ford', name: 'Private Blend travel spray', img: 'img/clear.webp', was: 95, now: 58.00 }
  };
  const card = (k, cls, match) => {
    const p = P[k], save = Math.round((1 - p.now / p.was) * 100);
    return `<div class="${cls}">${match ? `<span class="qcard__match">${match}% match</span>` : ''}
      <div class="${cls}__img"><img src="${p.img}" alt="${p.brand} ${p.name}"></div>
      <small>${p.brand}</small><b>${p.name}</b>
      <p class="${cls}__p"><strong>${money(p.now)}</strong><s>${money(p.was)}</s> save ${save}%</p>
      <button class="btn btn--dark addbag" data-name="${p.brand} ${p.name}" data-price="${p.now}" data-img="${p.img}">Add to bag</button></div>`;
  };

  /* ---------- Fragrance Finder ---------- */
  const steps = $$('.qstep'), crumbs = $$('.finder__steps li'), bar = $('#quizBar'), back = $('#qBack');
  let step = 0; const ans = {};
  const go = n => {
    step = n;
    steps.forEach((s, i) => s.classList.toggle('is-on', i === n));
    crumbs.forEach((c, i) => c.classList.toggle('on', i <= n));
    bar.style.width = (8 + n * 30.67) + '%';
    back.hidden = n === 0 || n === 3;
  };
  const results = {
    fresh:  { t: 'Fresh, bright & effortless', d: 'Citrus-first scents with bergamot and clean musks. Easy to wear, hard to forget.', her: ['acqua', 'no5', 'candy'], him: ['acqua', 'eros', 'bleu'] },
    floral: { t: 'Romantic florals', d: 'Rose, jasmine and peony on a soft, powdery base, like flowers at golden hour.', her: ['no5', 'candy', 'opium'], him: ['one', 'acqua', 'bleu'] },
    sweet:  { t: 'Warm, sweet & magnetic', d: 'Vanilla, amber and tonka that settle close to the skin and last into the night.', her: ['opium', 'candy', 'coco'], him: ['eros', 'one', 'bleu'] },
    woody:  { t: 'Woody & smouldering', d: 'Oud, cedar and spice with real depth. A signature for people who want to be remembered.', her: ['coco', 'opium', 'clear'], him: ['one', 'clear', 'bleu'] }
  };
  $$('.opt').forEach(o => o.addEventListener('click', () => {
    ans[o.dataset.k] = o.dataset.v;
    if (step < 2) return go(step + 1);
    const r = results[ans.mood || 'fresh'];
    const list = ans.who === 'him' ? r.him : ans.who === 'her' ? r.her : [r.her[0], r.him[1], r.her[2]];
    const when = { day: 'for every day', night: 'for evenings out', weekend: 'for slow weekends', gift: 'to give' }[ans.when] || '';
    $('#qTitle').innerHTML = `${r.t} <em>${when}</em>`;
    $('#qDesc').textContent = r.d;
    $('#qRow').innerHTML = list.map((k, i) => card(k, 'qcard', [96, 91, 87][i])).join('');
    go(3);
    if (window.gsap && !reduce) gsap.from('#qRow .qcard', { y: 40, opacity: 0, stagger: .12, duration: .7, ease: 'power3.out' });
  }));
  back.addEventListener('click', () => go(Math.max(0, step - 1)));
  $('#qAgain').addEventListener('click', () => go(0));

  /* ---------- Occasions ---------- */
  const occ = {
    office:  { w: 'Office', k: ['acqua', 'no5', 'bleu'] },
    date:    { w: 'Date Night', k: ['opium', 'eros', 'coco'] },
    weekend: { w: 'Weekend', k: ['candy', 'acqua', 'one'] },
    gift:    { w: 'Gifting', k: ['gold', 'candy', 'clear'] }
  };
  const setOcc = key => {
    $$('.occ__btn').forEach(b => b.classList.toggle('is-on', b.dataset.occ === key));
    $('#occWord').textContent = occ[key].w;
    $('#occCards').innerHTML = occ[key].k.map(k => card(k, 'ocard')).join('');
    if (window.gsap && !reduce) {
      gsap.fromTo('#occWord', { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: .7, ease: 'power3.out' });
      gsap.from('#occCards .ocard', { y: 30, opacity: 0, rotate: 2, stagger: .08, duration: .6, ease: 'power3.out' });
    }
  };
  $$('.occ__btn').forEach(b => b.addEventListener('click', () => setOcc(b.dataset.occ)));
  setOcc('office');

  /* ---------- Side cart ---------- */
  const FREE = 59;
  const cart = [];
  const cartEl = $('#cart'), scrim = $('#scrim');
  const open = () => { cartEl.classList.add('on'); scrim.classList.add('on'); cartEl.setAttribute('aria-hidden', 'false'); };
  const close = () => { cartEl.classList.remove('on'); scrim.classList.remove('on'); cartEl.setAttribute('aria-hidden', 'true'); };
  $('#bagBtn').addEventListener('click', open);
  $('#cartClose').addEventListener('click', close);
  scrim.addEventListener('click', close);
  addEventListener('keydown', e => e.key === 'Escape' && close());

  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2200); };

  const render = () => {
    const n = cart.reduce((a, i) => a + i.q, 0), sub = cart.reduce((a, i) => a + i.q * i.price, 0);
    $('#bagCount').textContent = n; $('#cartN').textContent = `(${n})`;
    $('#cartSub').textContent = money(sub);
    $('#cartPts').textContent = Math.floor(sub * 10).toLocaleString() + ' pts';
    const left = FREE - sub;
    $('#shipMsg').innerHTML = left > 0 ? `You’re <b>${money(left)}</b> away from free shipping` : `<b>You’ve unlocked free shipping.</b> Enjoy!`;
    $('#shipBar').style.width = Math.min(100, sub / FREE * 100) + '%';
    $('#cartItems').innerHTML = cart.length ? cart.map((i, x) => `
      <div class="ci"><div class="ci__img"><img src="${i.img}" alt=""></div>
        <div><b>${i.name}</b><div class="ci__qty"><button data-q="${x}" data-d="-1" aria-label="Less">−</button><span>${i.q}</span><button data-q="${x}" data-d="1" aria-label="More">+</button></div></div>
        <div><div class="ci__price">${money(i.q * i.price)}</div><button class="ci__rm" data-rm="${x}">Remove</button></div></div>`).join('')
      : `<div class="cart__empty"><b>Your bag is waiting</b>Take the Fragrance Finder or pick a bottle from the counter.</div>`;
  };
  document.addEventListener('click', e => {
    const add = e.target.closest('.addbag');
    if (add) {
      const { name, price, img } = add.dataset;
      const f = cart.find(i => i.name === name);
      f ? f.q++ : cart.push({ name, price: +price, img, q: 1 });
      render(); open(); toast(`${name} added to your bag`);
      const b = $('#bagBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
      return;
    }
    const q = e.target.closest('[data-q]');
    if (q) { const i = cart[q.dataset.q]; i.q += +q.dataset.d; if (i.q < 1) cart.splice(q.dataset.q, 1); render(); return; }
    const rm = e.target.closest('[data-rm]');
    if (rm) { cart.splice(rm.dataset.rm, 1); render(); }
  });
  render();

  /* ---------- counters ---------- */
  const countUp = el => {
    const to = +el.dataset.to, o = { v: 0 };
    if (!window.gsap || reduce) { el.textContent = to.toLocaleString(); return; }
    gsap.to(o, { v: to, duration: 2, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.v).toLocaleString() });
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); io.unobserve(e.target); } }), { threshold: .4 });
  $$('.count').forEach(c => io.observe(c));

  /* ---------- GSAP motion ---------- */
  if (!window.gsap || reduce) return;
  gsap.registerPlugin(ScrollTrigger);

  // hero entrance
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  tl.from('.hero__h .ln>span', { yPercent: 110, duration: 1.1, stagger: .12 })
    .from('.hero .eyebrow, .hero__p, .hero__cta, .hero__proof', { y: 24, opacity: 0, duration: .9, stagger: .08 }, '-=.7')
    .from('.arch', { clipPath: 'inset(100% 0 0 0 round 300px 300px 24px 24px)', duration: 1.3, ease: 'expo.out' }, .2)
    .from('.cut--hero', { y: 120, rotate: 12, opacity: 0, duration: 1.4, ease: 'expo.out' }, .5)
    .from('.ghostword', { x: -60, opacity: 0, duration: 1.4 }, .6)
    .from('.hero .ing, .hero .ingframe', { scale: 0, opacity: 0, duration: .9, stagger: .1, ease: 'back.out(1.6)' }, .9)
    .from('.pricetag', { rotate: -35, opacity: 0, duration: 1.2, ease: 'elastic.out(1,.5)' }, 1.1)
    .from('.goldrules path', { strokeDasharray: 2000, strokeDashoffset: 2000, duration: 2, ease: 'power2.inOut' }, 0);

  // hero mouse parallax on floating pieces
  const stage = $('.hero__stage');
  stage.addEventListener('mousemove', e => {
    const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    $$('[data-depth]', stage).forEach(el => gsap.to(el, { x: x * 40 * el.dataset.depth, y: y * 30 * el.dataset.depth, duration: 1, ease: 'power3.out', overwrite: 'auto' }));
  });

  // section headings
  $$('.h2').forEach(h => gsap.from(h, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));

  // counter displays: bottles rise, ghost word slides
  $$('.display').forEach((d, i) => {
    gsap.from($('.cut', d), { y: 160, opacity: 0, duration: 1.3, ease: 'expo.out', delay: i * .12, scrollTrigger: { trigger: d, start: 'top 80%' } });
    gsap.fromTo($('.display__word', d), { xPercent: -50, x: 120 }, { xPercent: -50, x: -120, ease: 'none', scrollTrigger: { trigger: d, scrub: 1, start: 'top bottom', end: 'bottom top' } });
    gsap.from($$('.ing, .ingframe', d), { scale: 0, opacity: 0, duration: .9, stagger: .1, ease: 'back.out(1.7)', delay: .3 + i * .12, scrollTrigger: { trigger: d, start: 'top 75%' } });
  });

  // NOTE PYRAMID builds on scroll (base → heart → top, then the hand-drawn outline)
  const paths = $$('.pyr__svg .draw');
  paths.forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
  const ptl = gsap.timeline({ scrollTrigger: { trigger: '#pyr', start: 'top 75%', end: 'center 45%', scrub: 1 } });
  ptl.to('.pyr__svg .d0', { strokeDashoffset: 0, duration: 2, ease: 'none' })
     .from('.pyr__svg .d0', { fillOpacity: 0, duration: .6 }, 1.2)
     .from('.tier--base .tier__lbl', { opacity: 0, y: 20, duration: .4 }, .6)
     .from('.tier--base .chip', { y: 60, opacity: 0, scale: .4, stagger: .12, duration: .6, ease: 'back.out(1.8)' }, .7)
     .to('.pyr__svg .d2', { strokeDashoffset: 0, duration: .6 }, 1.2)
     .from('.tier--heart .tier__lbl', { opacity: 0, y: 20, duration: .4 }, 1.4)
     .from('.tier--heart .chip', { y: 60, opacity: 0, scale: .4, stagger: .12, duration: .6, ease: 'back.out(1.8)' }, 1.5)
     .to('.pyr__svg .d1', { strokeDashoffset: 0, duration: .6 }, 2)
     .from('.tier--top .tier__lbl', { opacity: 0, y: 20, duration: .4 }, 2.2)
     .from('.tier--top .chip', { y: 60, opacity: 0, scale: .4, stagger: .12, duration: .6, ease: 'back.out(1.8)' }, 2.3)
     .to('.pyr__svg .d3', { strokeDashoffset: 0, duration: .6 }, 2.7)
     .from('.pyr__hand', { opacity: 0, y: 10, duration: .4 }, 3);

  // brand drawers slide out like a counter drawer
  gsap.from('.drawer', { y: 50, opacity: 0, stagger: .06, duration: .8, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.drawers', start: 'top 82%' } });

  // finder collage + gifts parallax
  gsap.to('.fc--cut', { y: -50, rotate: -8, ease: 'none', scrollTrigger: { trigger: '.finder', scrub: 1 } });
  gsap.to('.gift__photo img', { scale: 1.15, ease: 'none', scrollTrigger: { trigger: '.gifts', scrub: 1 } });
  gsap.from('.travel__minis img', { y: 80, opacity: 0, stagger: .12, duration: 1, ease: 'expo.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.gift--travel', start: 'top 75%' } });
  gsap.from('.purpl__card', { rotate: -30, x: -60, opacity: 0, duration: 1.2, ease: 'expo.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.purpl', start: 'top 80%' } });
})();
