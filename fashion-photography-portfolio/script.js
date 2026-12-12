/* Maison Obscura — interactions */
(function () {
  const root = document.documentElement;
  const body = document.body;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Fallback if GSAP failed to load ---------- */
  if (!window.gsap || !window.ScrollTrigger) {
    root.classList.remove('js');
    const l = $('.loader'); if (l) l.remove();
    body.classList.remove('is-loading');
    initCart(); initClocks(); initMenu();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduced) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const target = id === '#top' ? 0 : $(id);
      if (target === null) return;
      e.preventDefault();
      body.classList.remove('menu-open');
      if (lenis) lenis.scrollTo(target, { duration: 1.6 });
      else window.scrollTo({ top: target === 0 ? 0 : target.offsetTop, behavior: 'smooth' });
    });
  });

  /* ---------- Split helpers ---------- */
  $$('.split').forEach((el) => {
    const txt = el.textContent;
    el.innerHTML = txt.split('').map((c) => `<span class="ch">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
  });

  function splitWords(el) {
    const nodes = Array.from(el.childNodes);
    el.innerHTML = '';
    nodes.forEach((n) => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { el.appendChild(document.createTextNode(' ')); return; }
          const s = document.createElement('span'); s.className = 'w'; s.textContent = part; el.appendChild(s);
        });
      } else if (n.tagName === 'EM') {
        n.textContent.split(/\s+/).filter(Boolean).forEach((part, i, arr) => {
          const s = document.createElement('em'); s.className = 'w'; s.textContent = part; el.appendChild(s);
          if (i < arr.length - 1) el.appendChild(document.createTextNode(' '));
        });
      } else {
        n.classList && n.classList.add('w');
        el.appendChild(n);
      }
    });
  }
  $$('.js-words').forEach(splitWords);

  /* ---------- Loader → hero intro ---------- */
  const loaderTl = gsap.timeline({ onComplete: startSite });
  const counter = { v: 0 };
  const countEl = $('.js-count');
  loaderTl
    .to(counter, {
      v: 100, duration: 2.4, ease: 'power2.inOut',
      onUpdate: () => { countEl.textContent = String(Math.round(counter.v)).padStart(3, '0'); }
    }, 0)
    .to('.loader__frames img', { clipPath: 'inset(0% 0 0 0)', duration: 0.7, ease: 'expo.inOut', stagger: 0.5 }, 0.1)
    .to('.loader__frames', { scale: 1.08, duration: 2.4, ease: 'none' }, 0)
    .to('.loader__top, .loader__bottom', { opacity: 0, duration: 0.4 }, 2.5)
    .to('.loader__frames', { scale: 0.6, opacity: 0, duration: 0.7, ease: 'expo.in' }, 2.5)
    .to('.loader', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, 2.9)
    .add(() => heroIntro(), 2.95);

  function heroIntro() {
    gsap.timeline()
      .to('.hero__img-wrap', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'expo.inOut' }, 0)
      .to('.hero__img', { scale: 1.05, duration: 2.6, ease: 'expo.out' }, 0)
      .to('.hero__lines span', { scaleY: 1, duration: 1.6, ease: 'expo.inOut', stagger: 0.12 }, 0.3)
      .from('.hero__title .ch', { yPercent: 115, rotate: 6, duration: 1.4, ease: 'expo.out', stagger: 0.045 }, 0.7)
      .from('.hero__row sup', { opacity: 0, duration: 0.6 }, 1.4)
      .to('.hero__inset img', { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'expo.inOut' }, 1.1)
      .from('.hero__inset-cap', { opacity: 0, y: 10, duration: 0.8 }, 1.8)
      .from('.hero__top > *, .hero__bottom > *, .hero__side', { opacity: 0, y: 20, duration: 1, ease: 'power3.out', stagger: 0.08 }, 1.2)
      .from('.hero__bottom', { borderTopColor: 'rgba(239,233,223,0)', duration: 1 }, 1.2)
      .from('.nav', { yPercent: -100, opacity: 0, duration: 1, ease: 'expo.out' }, 1.2);
  }

  function startSite() {
    $('.loader').remove();
    body.classList.remove('is-loading');
    if (lenis) lenis.start();
    ScrollTrigger.refresh();
  }

  /* ---------- Cursor ---------- */
  if (finePointer) {
    const cur = $('.cursor'), dot = $('.cursor-dot'), label = $('.cursor__label');
    const cx = gsap.quickTo(cur, 'x', { duration: 0.5, ease: 'power3' });
    const cy = gsap.quickTo(cur, 'y', { duration: 0.5, ease: 'power3' });
    const dx = gsap.quickTo(dot, 'x', { duration: 0.08 });
    const dy = gsap.quickTo(dot, 'y', { duration: 0.08 });
    let shown = false;
    window.addEventListener('mousemove', (e) => { if (!shown) { shown = true; gsap.to([cur, dot], { opacity: 1, duration: 0.4 }); } cx(e.clientX); cy(e.clientY); dx(e.clientX); dy(e.clientY); });
    document.addEventListener('mouseover', (e) => {
      const t = e.target.closest('[data-cursor], a, button');
      cur.classList.remove('is-hover', 'is-view');
      if (!t) return;
      const type = t.getAttribute('data-cursor');
      if (type === 'view') { cur.classList.add('is-view'); label.textContent = 'View'; }
      else { cur.classList.add('is-hover'); }
    });
    document.addEventListener('mouseleave', () => gsap.to([cur, dot], { opacity: 0, duration: 0.3 }));
    document.addEventListener('mouseenter', () => gsap.to([cur, dot], { opacity: 1, duration: 0.3 }));
    body.style.cursor = 'none';
    const st = document.createElement('style');
    st.textContent = 'a,button,[data-cursor]{cursor:none}';
    document.head.appendChild(st);

    /* Magnetic buttons */
    $$('[data-magnetic]').forEach((el) => {
      const mx = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1,0.4)' });
      const my = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1,0.4)' });
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.35);
        my((e.clientY - r.top - r.height / 2) * 0.35);
      });
      el.addEventListener('mouseleave', () => { mx(0); my(0); });
    });

    /* Hero mouse depth */
    const hero = $('.hero');
    const ix = gsap.quickTo('.hero__inset', 'x', { duration: 1.2, ease: 'power3' });
    const iy = gsap.quickTo('.hero__inset', 'y', { duration: 1.2, ease: 'power3' });
    const hx = gsap.quickTo('.hero__img', 'x', { duration: 1.6, ease: 'power3' });
    hero.addEventListener('mousemove', (e) => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
      ix(nx * -40); iy(ny * -30); hx(nx * 18);
    });
  }

  /* ---------- Nav hide/show ---------- */
  let lastY = 0;
  const nav = $('.nav');
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (self) => {
      const y = self.scroll();
      if (y > 300 && y > lastY && !body.classList.contains('menu-open')) nav.classList.add('is-hidden');
      else nav.classList.remove('is-hidden');
      lastY = y;
    }
  });

  /* ---------- Hero scroll parallax ---------- */
  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    .to('.hero__img-wrap', { yPercent: 18, ease: 'none' }, 0)
    .to('.hero__title', { yPercent: -40, opacity: 0.2, ease: 'none' }, 0)
    .to('.hero__inset', { yPercent: -80, ease: 'none' }, 0);

  /* ---------- Section labels: draw line ---------- */
  $$('.sec-label').forEach((l) => {
    gsap.from(l.querySelector('.sec-label__line'), { scaleX: 0, duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: l, start: 'top 90%' } });
    gsap.from(l.querySelectorAll('span:not(.sec-label__line)'), { y: 14, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: l, start: 'top 90%' } });
  });

  /* ---------- Manifesto words ---------- */
  gsap.to('.manifesto__text .w', {
    opacity: 1, stagger: 0.04, ease: 'none',
    scrollTrigger: { trigger: '.manifesto__text', start: 'top 80%', end: 'bottom 45%', scrub: true }
  });
  $$('.stat__num').forEach((n) => {
    const end = +n.dataset.count, o = { v: 0 };
    gsap.to(o, { v: end, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 90%' }, onUpdate: () => { n.textContent = Math.round(o.v); } });
  });

  /* ---------- Horizontal campaigns ---------- */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const track = $('.work__track');
    const getDist = () => track.scrollWidth - window.innerWidth;
    const prog = $('.js-work-progress');
    const tween = gsap.to(track, {
      x: () => -getDist(), ease: 'none',
      scrollTrigger: {
        trigger: '.work', start: 'top top', end: () => '+=' + getDist(), pin: '.work__pin', scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (self) => {
          gsap.set('.js-work-bar', { scaleX: self.progress });
          prog.textContent = String(Math.min(6, Math.floor(self.progress * 6) + 1)).padStart(2, '0') + ' — 06';
        }
      }
    });
    $$('.campaign').forEach((c) => {
      gsap.fromTo(c.querySelector('img'), { xPercent: -8, scale: 1.18 }, { xPercent: 8, scale: 1.18, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
      gsap.from(c.querySelector('.campaign__img'), { clipPath: 'inset(0 0 0 100%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: c, containerAnimation: tween, start: 'left 92%' } });
      gsap.from(c.querySelector('.campaign__meta'), { y: 30, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: c, containerAnimation: tween, start: 'left 80%' } });
    });
    gsap.from('.work__intro .display', { yPercent: 40, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.work', start: 'top 60%' } });
    return () => gsap.set(track, { clearProps: 'transform' });
  });

  /* ---------- Locations: floating image ---------- */
  const list = $('.loc-list');
  const fl = $('.float-img'), flImg = fl.querySelector('img');
  if (finePointer) {
    const fx = gsap.quickTo(fl, 'x', { duration: 0.7, ease: 'power3' });
    const fy = gsap.quickTo(fl, 'y', { duration: 0.7, ease: 'power3' });
    const fr = gsap.quickTo(fl, 'rotation', { duration: 0.9, ease: 'power3' });
    let px = 0;
    list.addEventListener('mousemove', (e) => { fx(e.clientX); fy(e.clientY); fr(gsap.utils.clamp(-10, 10, (e.clientX - px) * 0.6)); px = e.clientX; });
    $$('.loc').forEach((li) => {
      li.addEventListener('mouseenter', () => {
        if (flImg.getAttribute('src') !== li.dataset.img) flImg.src = li.dataset.img;
        fl.classList.add('is-on'); list.classList.add('has-hover');
      });
    });
    list.addEventListener('mouseleave', () => { fl.classList.remove('is-on'); list.classList.remove('has-hover'); });
    $$('.loc').forEach((li) => { const i = new Image(); i.src = li.dataset.img; });
  }
  gsap.from('.loc', { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.loc-list', start: 'top 85%' } });
  gsap.from('.locations__head .display', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.locations__head', start: 'top 85%' } });

  /* ---------- Reveals (clip) ---------- */
  $$('.reveal').forEach((el) => {
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%' } })
      .to(el, { clipPath: 'inset(0% 0 0 0)', duration: 1.5, ease: 'expo.inOut' })
      .to(el.querySelector('img'), { scale: 1, duration: 2, ease: 'expo.out' }, 0.2);
  });

  /* ---------- Editorial parallax ---------- */
  mm.add('(min-width: 601px)', () => {
    $$('[data-speed]').forEach((el) => {
      const s = parseFloat(el.dataset.speed);
      gsap.to(el, { yPercent: s * -100, ease: 'none', scrollTrigger: { trigger: '.editorial', start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });
  $$('.editorial__title .line > *, .contact__title .line > *').forEach((el) => {
    gsap.from(el, { yPercent: 110, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el.parentElement, start: 'top 90%' } });
  });
  gsap.from('.editorial__note', { y: 40, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.editorial__note', start: 'top 90%' } });

  /* ---------- Cinema expand ---------- */
  gsap.timeline({ scrollTrigger: { trigger: '.cinema', start: 'top 85%', end: 'center center', scrub: 1 } })
    .to('.cinema__frame', { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' }, 0)
    .fromTo('.cinema__img', { scale: 1.3 }, { scale: 1, ease: 'none' }, 0);
  gsap.timeline({ scrollTrigger: { trigger: '.cinema', start: 'center 60%', end: 'bottom top', scrub: true } })
    .to('.cinema__bars span:first-child', { yPercent: 100, ease: 'none' }, 0)
    .to('.cinema__bars span:last-child', { yPercent: -100, ease: 'none' }, 0)
    .to('.cinema__img', { yPercent: 8, ease: 'none' }, 0);
  gsap.from('.cinema__quote', { y: 80, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.cinema', start: 'top 30%' } });

  /* ---------- Marquee skew on velocity ---------- */
  const skewTo = gsap.quickTo('.marquee__inner', 'skewX', { duration: 0.6, ease: 'power3' });
  ScrollTrigger.create({ trigger: '.marquee-sec', start: 'top bottom', end: 'bottom top', onUpdate: (s) => skewTo(gsap.utils.clamp(-12, 12, s.getVelocity() / -250)) });

  /* ---------- Studio / prints / contact ---------- */
  gsap.from('.studio__content > *', { y: 50, opacity: 0, duration: 1.2, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.studio__content', start: 'top 80%' } });
  gsap.from('.print', { y: 80, opacity: 0, duration: 1.3, stagger: 0.15, ease: 'expo.out', scrollTrigger: { trigger: '.prints__row', start: 'top 85%' } });
  gsap.to('.contact__bg img', { yPercent: -15, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.footer__big', { yPercent: 40, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.footer', start: 'top 95%' } });
  $$('.service').forEach((s) => s.addEventListener('click', () => s.classList.toggle('is-open')));

  window.addEventListener('load', () => ScrollTrigger.refresh());

  initCart(); initClocks(); initMenu();

  /* ================= Helpers ================= */
  function initMenu() {
    const b = $('.nav__burger');
    b && b.addEventListener('click', () => body.classList.toggle('menu-open'));
    $$('.mobile-menu a').forEach((a) => a.addEventListener('click', () => body.classList.remove('menu-open')));
  }

  function initClocks() {
    const fmt = (tz) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz }).format(new Date());
    const tick = () => {
      const set = (sel, tz) => { const el = $(sel); if (el) el.textContent = fmt(tz); };
      set('.js-clock', 'Europe/Paris'); set('.js-t-paris', 'Europe/Paris'); set('.js-t-ny', 'America/New_York'); set('.js-t-dxb', 'Asia/Dubai');
    };
    tick(); setInterval(tick, 15000);
  }

  function initCart() {
    const IMG = (id, w, h) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=70`;
    const products = {
      p1: { name: 'Salt & Silk, I', meta: '50 × 70 cm · Ed. 07/25', price: 680, img: IMG('1539008835657-9e8e9680c956', 200, 260) },
      p2: { name: 'Windswept, Noir', meta: '50 × 70 cm · Ed. 12/25', price: 740, img: IMG('1574015974293-817f0ebebb74', 200, 260) },
      p3: { name: 'Mirage Rouge', meta: '60 × 80 cm · Ed. 03/25', price: 820, img: IMG('1550614000-4895a10e1bfd', 200, 260) },
      u1: { name: 'Museum Frame', meta: 'Oak, UV-glass, hand-finished', price: 240, img: IMG('1574015974293-817f0ebebb74', 160, 200), frame: true, upsell: 'Hand-built oak, museum glass' },
      u2: { name: 'Archive Box', meta: 'Signed certificate + archival box', price: 60, img: IMG('1506863530036-1efeddceb993', 160, 200), upsell: 'Signed certificate inside' },
      u3: { name: 'Glass Hours', meta: '30 × 40 cm · Ed. 18/25', price: 380, img: IMG('1495385794356-15371f348c31', 160, 200), upsell: 'Pairs with your print' },
      u4: { name: 'White-glove Hanging', meta: 'Paris & London only', price: 120, img: IMG('1571513722275-4b41940f54b8', 160, 200), upsell: 'Installed by our team' }
    };
    const FREE = 1000;
    let cart = {};
    try { cart = JSON.parse(localStorage.getItem('mo-cart') || '{}'); } catch (e) { cart = {}; }

    const cartEl = $('.cart'), items = $('.js-cart-items'), ups = $('.js-upsells');
    const toast = $('.toast');
    let toastT;
    const showToast = (t) => { toast.textContent = t; toast.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('is-on'), 2200); };
    const eur = (n) => '€' + n.toLocaleString('en-US');

    function open() { body.classList.add('cart-open'); cartEl.setAttribute('aria-hidden', 'false'); if (lenis) lenis.stop(); }
    function close() { body.classList.remove('cart-open'); cartEl.setAttribute('aria-hidden', 'true'); if (lenis) lenis.start(); }
    $('.nav__cart').addEventListener('click', open);
    $('.cart__close').addEventListener('click', close);
    $('.cart-overlay').addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    $('.cart__checkout').addEventListener('click', () => showToast('Demo store — checkout not connected'));

    function add(id) { cart[id] = (cart[id] || 0) + 1; save(); }
    function save() { localStorage.setItem('mo-cart', JSON.stringify(cart)); render(); }

    $$('[data-add]').forEach((b) => b.addEventListener('click', () => {
      add(b.dataset.add);
      b.classList.add('is-added'); setTimeout(() => b.classList.remove('is-added'), 900);
      setTimeout(open, 250);
    }));

    function render() {
      const ids = Object.keys(cart).filter((k) => cart[k] > 0 && products[k]);
      const count = ids.reduce((a, k) => a + cart[k], 0);
      const total = ids.reduce((a, k) => a + cart[k] * products[k].price, 0);
      $$('.js-cart-count').forEach((c) => (c.textContent = count));
      $('.js-cart-total').textContent = eur(total);
      cartEl.classList.toggle('is-empty', !ids.length);
      items.innerHTML = ids.map((k) => {
        const p = products[k];
        return `<div class="citem"><img src="${p.img}" alt="${p.name}">
          <div><h4>${p.name}</h4><span class="mono">${p.meta}</span>
          <div class="citem__qty"><button data-dec="${k}" aria-label="Decrease">−</button><span>${cart[k]}</span><button data-inc="${k}" aria-label="Increase">+</button></div></div>
          <div class="citem__right"><span class="citem__price">${eur(p.price * cart[k])}</span><button class="citem__remove" data-rm="${k}">Remove</button></div></div>`;
      }).join('');
      const left = FREE - total;
      $('.js-ship-msg').innerHTML = total === 0
        ? 'Add a print to unlock complimentary insured shipping.'
        : left > 0 ? `You're <b>${eur(left)}</b> away from complimentary insured shipping.` : '<b>Complimentary insured shipping</b> unlocked — worldwide.';
      $('.js-ship-bar').style.transform = `scaleX(${Math.min(1, total / FREE)})`;
      ups.innerHTML = ['u1', 'u2', 'u3', 'u4'].map((k) => {
        const p = products[k];
        return `<div class="ups ${cart[k] ? 'is-in' : ''} ${p.frame ? 'ups--frame' : ''}"><img src="${p.img}" alt="${p.name}"><div><h5>${p.name}</h5><small>${p.upsell} · ${eur(p.price)}</small><button data-up="${k}">${cart[k] ? 'Added' : '+ Add'}</button></div></div>`;
      }).join('');
    }

    cartEl.addEventListener('click', (e) => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.inc) { cart[t.dataset.inc]++; save(); }
      if (t.dataset.dec) { cart[t.dataset.dec]--; if (cart[t.dataset.dec] <= 0) delete cart[t.dataset.dec]; save(); }
      if (t.dataset.rm) { delete cart[t.dataset.rm]; save(); }
      if (t.dataset.up) { add(t.dataset.up); showToast(products[t.dataset.up].name + ' added'); }
    });
    render();
  }
})();
