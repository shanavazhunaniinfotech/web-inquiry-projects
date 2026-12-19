/* SAUNA OK — V2 inner pages: shop, product, about, guide, help */
(function () {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const S = window.SOK;
  if (!S) return;
  const { P, byId, img, money, stars, cardHTML, add, toast } = S;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = window.gsap && !reduce;
  const qs = new URLSearchParams(location.search);
  const kind = p => p.tags.includes('oil') ? 'oil' : p.tags.includes('tool') ? 'tool' : p.tags.includes('handpan') ? 'handpan' : p.tags.includes('cotton') ? 'cotton' : 'felt';

  /* ---------- product copy (from saunaok.com, tidied) ---------- */
  const LEAD = {
    original: 'Protect your head and brain, be professional and increase your sauna time. Our bestselling gray banya hat in thick, natural wool felt.',
    unisex: 'Designed for easy use and to increase your sauna and banya time. Protect your head and brain with a 100% natural sauna hat.',
    cotton: 'Our most amazing soft sauna hat. Premium comfort, heat protection and spa-level relaxation, made in the USA.',
    boss: 'For the one who runs the sauna. A bold, embroidered wool felt hat with the Sauna Boss design.',
    miss: 'A great, cool gift and a better life at the sauna. Embroidered wool felt with a fun Miss Sauna design.',
    ombre: 'Comfort, protection and elegant style. A brown-to-cream ombré design with gold embroidery, in soft insulating felt.',
    style: 'Handmade in the USA from 100% cotton, with a bold pattern. Soft, breathable and made for long sessions.',
    white: 'A premium felt sauna and steam hat. Heat-resistant felt helps regulate head temperature while you enjoy your session.',
    handmade: 'A handmade 100% cotton sauna hat. Ultra-soft, breathable and made in the USA.',
    mix: 'Get 2 of our most beautiful handmade, 100% cotton sauna hats. One for you, one to share.',
    happy: 'For people with good vibes who want to improve their health. Helps you stay in the sauna longer and protects your head from overheating.',
    flower: 'Add color and personality to your sauna. A white felt hat with a playful flower shape and a handmade-style felt flower.',
    noworries: 'Our No Worries banya hat in embroidered wool felt. Sit back, stay longer and feel better.',
    ilove: 'Show your love for the sauna. A charcoal wool felt hat with I Love Sauna embroidery.',
    classic: 'Bold style, traditional comfort and dependable heat insulation. Classic gray felt with red stitching, a matching loop and gold embroidery.',
    euca: 'Bring the refreshing power of eucalyptus into your sauna. A strong, clean aroma that creates a revitalizing spa feel.',
    pepper: 'Therapeutic grade. Refresh your body and mind with the cooling, invigorating aroma of peppermint, perfect for saunas and steam rooms.',
    teatree: 'Refresh and purify your wellness routine with a clean, herbal aroma and natural purifying properties.',
    grape: 'A fresh, elegant and naturally uplifting aroma. It works perfectly as a natural perfume.',
    guasha: 'Make the sauna part of your skincare. An ergonomic gua sha for relaxation and muscle recovery on the neck, face and body.',
    lift: 'A new level of sauna skincare. The cool stainless steel surface glides smoothly to sculpt, relax and refresh your skin.',
    handpan: 'A handcrafted 432Hz handpan for meditation, yoga, sauna sessions and sound healing. Calm, harmonic tones for deep relaxation.'
  };
  const POINTS = {
    felt: ['100% natural wool felt', 'Protects head, ears and hair from direct heat', 'Breathable and absorbs sweat', 'One size fits most adults'],
    cotton: ['100% cotton, handmade in the USA', 'Ultra-soft and breathable', 'Protects hair and scalp from the heat', 'Gentle hand wash, air dry'],
    oil: ['100% pure natural extract', '2–3 drops in water on the sauna stones', 'Great in a diffuser too', '10 ml glass bottle'],
    tool: ['Made for use after the sauna', 'Smooth, skin-friendly finish', 'Easy to clean', 'Pairs with our essential oils'],
    handpan: ['Tuned to 432Hz', 'Handcrafted steel instrument', 'For meditation, yoga and sound healing', 'Comes ready to play']
  };
  const DETAILS = {
    felt: ['Material: natural wool felt', 'Fits: one size fits most adults', 'Use: dry sauna, banya, steam room and cold plunge'],
    cotton: ['Material: 100% cotton', 'Made: by hand in the USA', 'Use: dry sauna, steam room and cold plunge'],
    oil: ['Contents: 100% pure essential oil', 'Size: 10 ml', 'Use: sauna stones, diffuser, or diluted for massage'],
    tool: ['Use: after your sauna, on clean skin', 'Tip: add a drop of oil for an easy glide', 'Care: rinse and dry after each use'],
    handpan: ['Tuning: 432Hz', 'Material: steel', 'Use: meditation, yoga, sound healing and relaxation']
  };
  const HOW = {
    felt: ['Dip and wring', 'Dip the hat in cool water and wring it out before you go in.'],
    cotton: ['Dip and wring', 'Wet the hat with cool water and wring it out before you go in.'],
    oil: ['Add to water', 'Add 2–3 drops to a ladle of water and pour it gently on the hot stones.'],
    tool: ['Start clean', 'After your sauna, apply a drop of oil to clean, warm skin.'],
    handpan: ['Find a quiet spot', 'Sit comfortably and rest the handpan on your lap.']
  };
  const HOW2 = {
    felt: [['Pull it down', 'Cover your ears and the top of your head. Sit back and stay longer.'], ['Rinse and air dry', 'After use, rinse in cool water, reshape and let it air dry.']],
    cotton: [['Relax', 'Soft cotton keeps your hair and scalp protected the whole session.'], ['Gentle wash', 'Hand wash in cool water with mild soap and air dry.']],
    oil: [['Breathe deep', 'Sit back and breathe slowly. Enjoy the steam and the aroma.'], ['Close the cap', 'Keep the bottle closed, away from heat and out of reach of children.']],
    tool: [['Glide upward', 'Use light, upward strokes along the jaw, cheeks and neck.'], ['Rinse and store', 'Rinse with water, dry and store it clean.']],
    handpan: [['Tap gently', 'Use your fingertips to tap the notes softly. Let each tone ring.'], ['Breathe with it', 'Slow your breathing to the sound for a calm, deep reset.']]
  };
  const LIFE = { felt: ['hero-poster', 'u-sauna'], cotton: ['hero-poster', 'u-sauna'], oil: ['u-oil', 'u-diffuser'], tool: ['u-flatlay'], handpan: ['u-meditate'] };
  const PAIR = { felt: 'euca', cotton: 'pepper', oil: 'original', tool: 'euca', handpan: 'original' };

  /* ---------- active nav ---------- */
  const page = document.body.dataset.page;
  $$(`[data-nav="${page}"]`).forEach(a => a.setAttribute('aria-current', 'page'));

  /* ---------- back to top ---------- */
  const toTop = $('.js-totop');
  if (toTop) toTop.addEventListener('click', () => window.sokLenis ? window.sokLenis.scrollTo(0, { duration: 1.4 }) : window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  /* ============ SHOP ============ */
  const grid = $('.js-shop-grid');
  if (grid) {
    const CATS = {
      all: { t: 'Shop <em>all</em>', l: 'Every hat, oil and tool for a better sauna. Natural materials only.', f: () => true },
      men: { t: 'Hats for <em>men</em>', l: 'Classic banya hats in natural wool felt. Built for long, hot sessions.', f: p => p.tags.includes('men') },
      women: { t: 'Hats for <em>women</em>', l: 'Protect your hair and colour from the heat, and look good doing it.', f: p => p.tags.includes('women') },
      cotton: { t: '100% <em>cotton</em>', l: 'Soft, breathable hats, handmade in the USA.', f: p => p.tags.includes('cotton') },
      oil: { t: 'Essential <em>oils</em>', l: '100% pure oils for the stones, the steam room and your home.', f: p => p.tags.includes('oil') },
      tool: { t: 'Face &amp; body <em>tools</em>', l: 'Post-sauna skincare tools for a fresh, healthy glow.', f: p => p.tags.includes('tool') },
      handpan: { t: 'Sound <em>healing</em>', l: 'Handpan instruments for meditation, yoga and deep relaxation.', f: p => p.tags.includes('handpan') }
    };
    let cat = CATS[qs.get('c')] ? qs.get('c') : 'all';
    let sort = 'featured';
    const order = P.map(p => p.id);
    const render = (animate) => {
      const c = CATS[cat];
      $('.js-shop-title').innerHTML = c.t;
      $('.js-shop-lead').textContent = c.l;
      $$('.shop-cat').forEach(b => { const on = b.dataset.c === cat; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
      let list = P.filter(c.f);
      if (sort === 'low') list.sort((a, b) => a.price - b.price);
      else if (sort === 'high') list.sort((a, b) => b.price - a.price);
      else if (sort === 'rated') list.sort((a, b) => b.rating - a.rating || b.rc - a.rc);
      else list.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
      $('.js-shop-count').innerHTML = `<b>${list.length}</b> ${list.length === 1 ? 'product' : 'products'}`;
      const cards = list.map(cardHTML);
      if (cards.length > 4 && (cat === 'all' || cat === 'men' || cat === 'women')) cards.splice(5, 0, $('#promo-tpl').innerHTML);
      grid.innerHTML = cards.join('') || '<p class="shop-empty">Nothing here yet.</p>';
      if (animate && G) gsap.fromTo(grid.children, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .04, ease: 'expo.out', clearProps: 'transform,opacity' });
    };
    $$('.shop-cat').forEach(b => b.addEventListener('click', () => {
      cat = b.dataset.c;
      const u = new URL(location.href);
      cat === 'all' ? u.searchParams.delete('c') : u.searchParams.set('c', cat);
      history.replaceState(null, '', u);
      render(true);
    }));
    $('.js-sort').addEventListener('change', e => { sort = e.target.value; render(true); });
    render(false);
  }

  /* ============ PRODUCT ============ */
  const buy = $('.js-buy');
  if (buy) {
    const p = byId[qs.get('p')] || byId.original;
    const k = kind(p);
    document.title = `${p.name} | SAUNA OK`;
    $$('.js-p-name').forEach(e => e.textContent = p.name);
    $('.js-p-meta').textContent = p.meta;
    $('.js-p-rating').innerHTML = `<span class="stars">${stars(p.rating)}</span> ${p.rating.toFixed(1)} · <a href="#reviews">${p.rc} reviews</a>`;
    const save = p.compare ? Math.round((1 - p.price / p.compare) * 100) : 0;
    $('.js-p-price').innerHTML = `${money(p.price)}${p.compare ? ` <s>${money(p.compare)}</s> <span class="badge badge--sale">Save ${save}%</span>` : ''}`;
    $('.js-p-lead').textContent = LEAD[p.id] || p.meta;
    $('.js-p-points').innerHTML = POINTS[k].map(x => `<li>${x}</li>`).join('');
    $('.js-p-details').innerHTML = DETAILS[k].map(x => `<li>${x}</li>`).join('');
    $('.js-p-crumb').textContent = p.name;
    const catLink = $('.js-p-cat');
    const catMap = { felt: ['men', 'Sauna hats'], cotton: ['cotton', '100% cotton'], oil: ['oil', 'Essential oils'], tool: ['tool', 'Face & body tools'], handpan: ['handpan', 'Sound healing'] };
    catLink.href = '../shop/?c=' + catMap[k][0]; catLink.textContent = catMap[k][1];

    // gallery
    const pics = [p.img, p.alt, ...LIFE[k]].filter(Boolean);
    const main = $('.js-gal-main'), th = $('.js-gal-thumbs');
    main.insertAdjacentHTML('beforeend', pics.map((n, i) => `<img src="${img(n)}" alt="${i ? '' : p.name}" class="${i ? '' : 'is-on'}" ${i ? 'loading="lazy"' : ''}>`).join(''));
    th.innerHTML = pics.map((n, i) => `<button class="${i ? '' : 'is-on'}" data-i="${i}" aria-label="Show image ${i + 1}"><img src="${img(n)}" alt="" loading="lazy"></button>`).join('');
    if (p.badge) $('.js-gal-badges').innerHTML = `<span class="badge${p.badge === 'Bestseller' ? ' badge--dark' : ''}">${p.badge}</span>`;
    let gi = 0;
    const show = i => {
      gi = (i + pics.length) % pics.length;
      $$('img', main).forEach((m, j) => m.classList.toggle('is-on', j === gi));
      $$('button', th).forEach((b, j) => b.classList.toggle('is-on', j === gi));
    };
    th.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) show(+b.dataset.i); });
    $('.js-gal-prev').addEventListener('click', () => show(gi - 1));
    $('.js-gal-next').addEventListener('click', () => show(gi + 1));
    let tx = null;
    main.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    main.addEventListener('touchend', e => { if (tx === null) return; const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 40) show(gi + (d < 0 ? 1 : -1)); tx = null; });

    // quantity + add
    let qty = 1;
    const qEl = $('.js-qty');
    $$('[data-qty]').forEach(b => b.addEventListener('click', () => { qty = Math.max(1, Math.min(20, qty + +b.dataset.qty)); qEl.textContent = qty; }));
    const addQty = () => { for (let i = 0; i < qty; i++) add(p.id, { silent: i < qty - 1 }); };
    $$('.js-p-add').forEach(b => b.addEventListener('click', addQty));
    $('.js-p-now').addEventListener('click', () => toast('Demo only. This goes straight to Shopify checkout on the live store'));

    // bundle
    const mate = byId[PAIR[k]];
    const both = p.price + mate.price;
    $('.js-bundle').innerHTML = `<img src="${img(p.img)}" alt=""><span class="bundle__plus">+</span><img src="${img(mate.img)}" alt="">
      <div class="bundle__txt"><b>${mate.short || mate.name}</b><s>${money(both)}</s><strong>${money(both * .9)}</strong> together</div>`;
    $('.js-bundle-add').addEventListener('click', () => { add(p.id, { disc: 10, silent: true }); add(mate.id, { disc: 10 }); });

    // how to
    $('.js-how').innerHTML = [HOW[k], ...HOW2[k]].map(([h, t]) => `<div class="howto__card"><i></i><h3>${h}</h3><p>${t}</p></div>`).join('');

    // reviews heading
    $('.js-r-score').textContent = p.rating.toFixed(1);
    $('.js-r-count').textContent = `Based on ${p.rc} reviews`;

    // related
    const rel = P.filter(x => x.id !== p.id && kind(x) === k).concat(P.filter(x => x.id !== p.id && kind(x) !== k)).slice(0, 4);
    $('.js-related').innerHTML = rel.map(cardHTML).join('');

    // mobile buy bar
    $('.js-pbar-img').src = img(p.img);
    $('.js-pbar-price').textContent = money(p.price);
    const pbar = $('.pbar'), mainBtn = $('.buy__row .btn');
    const foot = $('.footer');
    const onScroll = () => {
      const past = mainBtn.getBoundingClientRect().bottom < 0;
      const end = foot.getBoundingClientRect().top < window.innerHeight;
      const on = past && !end && window.innerWidth <= 760;
      pbar.classList.toggle('is-on', on);
      pbar.setAttribute('aria-hidden', !on);
      document.body.classList.toggle('has-pbar', on);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ============ GUIDE: table of contents ============ */
  const toc = $$('.toc a');
  if (toc.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      toc.forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-40% 0px -55% 0px' });
    $$('.art section[id]').forEach(s => io.observe(s));
  }
  // product cards inside the guide
  $$('.js-cards').forEach(w => { w.innerHTML = w.dataset.ids.split(',').map(id => cardHTML(byId[id])).join(''); });

  /* ============ HELP: contact form ============ */
  const form = $('.js-contact');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const em = $('input[type=email]', form);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value)) { em.focus(); toast('Please enter a valid email'); return; }
    form.classList.add('is-sent');
    form.innerHTML = '<h2>Thank you!</h2><p>Your message is on its way. We usually reply within one business day.</p>';
  });

  /* ============ reels (about) ============ */
  const reels = $$('.js-reel');
  if (reels.length && 'IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { v.preload = 'auto'; const pr = v.play(); if (pr) pr.catch(() => {}); } else v.pause(); }), { threshold: .35 });
    reels.forEach(v => io.observe(v));
  }
  const rbox = $('#reelbox'), rvid = rbox && $('.reelbox__video', rbox);
  let rLast = null;
  const rClose = () => { if (!rbox || rbox.hidden) return; rvid.pause(); rvid.removeAttribute('src'); rvid.load(); rbox.hidden = true; document.body.style.overflow = ''; window.sokLenis && window.sokLenis.start(); rLast && rLast.focus(); };
  $$('.js-reel-open').forEach(b => b.addEventListener('click', () => {
    if (!rbox) return;
    rLast = b; rvid.src = b.dataset.full; rvid.muted = false; rbox.hidden = false; document.body.style.overflow = 'hidden';
    window.sokLenis && window.sokLenis.stop();
    const pr = rvid.play(); if (pr) pr.catch(() => {});
    $('.js-reelbox-close', rbox).focus();
  }));
  if (rbox) {
    $('.js-reelbox-close', rbox).addEventListener('click', rClose);
    rbox.addEventListener('click', e => { if (e.target === rbox) rClose(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') rClose(); });
  }

  /* ============ motion ============ */
  if (!G) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('.phero .crumbs, .phero__title, .shop-cats, .hp-cards', { y: 30, opacity: 0, duration: 1, stagger: .08, ease: 'expo.out', clearProps: 'transform,opacity' });
  gsap.from('.gal, .buy > *', { y: 30, opacity: 0, duration: 1, stagger: .05, ease: 'expo.out', clearProps: 'transform,opacity' });
  const up = (sel, trig) => { const els = $$(sel); if (!els.length) return; gsap.from(els, { y: 50, opacity: 0, duration: 1, stagger: .08, ease: 'expo.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: trig || els[0], start: 'top 88%' } }); };
  up('.howto__card', '.howto__grid');
  up('.rcard', '.prev__list');
  up('.ab-time > div', '.ab-time');
  up('.ab-val', '.ab-vals__grid');
  up('.policy__item', '.policy');
  up('.reel', '.v2ig__row');
  up('.v2foot__grid > *', '.v2foot__grid');
  gsap.from('.ab-hero__img', { clipPath: 'inset(100% 0 0 0 round 260px 260px 28px 28px)', duration: 1.6, ease: 'expo.inOut' });
  gsap.from('.ab-hero__seal', { scale: 0, rotate: -120, duration: 1.2, delay: .6, ease: 'back.out(1.7)' });
  gsap.from('.v2foot__cta', { y: 70, opacity: 0, duration: 1.3, ease: 'expo.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.v2foot__cta', start: 'top 88%' } });
})();
