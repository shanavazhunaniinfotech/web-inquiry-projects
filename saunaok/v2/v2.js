/* SAUNA OK — V2 (light) page interactions */
(function () {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = window.gsap && !reduce;

  /* ---------- footer: back to top ---------- */
  const toTop = $('.js-totop');
  if (toTop) toTop.addEventListener('click', () => {
    window.sokLenis ? window.sokLenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- instagram reels: play only while visible ---------- */
  const reels = $$('.js-reel');
  if (reels.length && 'IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) { v.preload = 'auto'; const p = v.play(); if (p) p.catch(() => {}); }
      else v.pause();
    }), { threshold: .35 });
    reels.forEach(v => io.observe(v));
  }

  /* ---------- reel player (full video with sound) ---------- */
  const rbox = $('#reelbox'), rvid = rbox && $('.reelbox__video', rbox);
  let rLast = null;
  const rClose = () => {
    if (!rbox || rbox.hidden) return;
    rvid.pause(); rvid.removeAttribute('src'); rvid.load();
    rbox.hidden = true; document.body.style.overflow = '';
    window.sokLenis && window.sokLenis.start();
    rLast && rLast.focus();
  };
  $$('.js-reel-open').forEach(b => b.addEventListener('click', () => {
    if (!rbox) return;
    rLast = b;
    rvid.src = b.dataset.full; rvid.muted = false;
    rbox.hidden = false; document.body.style.overflow = 'hidden';
    window.sokLenis && window.sokLenis.stop();
    const pr = rvid.play(); if (pr) pr.catch(() => {});
    $('.js-reelbox-close', rbox).focus();
  }));
  if (rbox) {
    $('.js-reelbox-close', rbox).addEventListener('click', rClose);
    rbox.addEventListener('click', e => { if (e.target === rbox) rClose(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') rClose(); });
  }

  /* ---------- featured product gallery ---------- */
  const fImgs = $$('.feature__img'), fThumbs = $$('.feature__thumbs button');
  fThumbs.forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.i;
    fImgs.forEach((im, k) => im.classList.toggle('is-on', k === i));
    fThumbs.forEach((t, k) => t.classList.toggle('is-on', k === i));
  }));

  /* ---------- heat switch ---------- */
  const why = $('.v2why'), viz = $('.heatviz'), sw = $('.switch'), temp = $('.js-temp');
  let tempVal = 38;
  function setMode(on) {
    viz.classList.toggle('is-on', on);
    why.classList.toggle('is-off', !on);
    sw.classList.toggle('is-off', !on);
    $$('.switch__btn').forEach(b => { const me = (b.dataset.mode === 'on') === on; b.classList.toggle('is-on', me); b.setAttribute('aria-pressed', me); });
    $$('.readout dd').forEach(d => { d.textContent = on ? d.dataset.on : d.dataset.off; });
    const to = on ? 38 : 46;
    if (G) { const o = { v: tempVal }; gsap.to(o, { v: to, duration: .9, ease: 'power3.out', onUpdate: () => { temp.textContent = Math.round(o.v); } }); }
    else temp.textContent = to;
    tempVal = to;
  }
  $$('.switch__btn').forEach(b => b.addEventListener('click', () => { auto = false; setMode(b.dataset.mode === 'on'); }));
  // demo the difference once when it scrolls into view
  let auto = true;
  new IntersectionObserver(([e], ob) => {
    if (!e.isIntersecting) return;
    ob.disconnect();
    setMode(false);
    setTimeout(() => { if (auto) setMode(true); }, 2200);
  }, { threshold: .5 }).observe(viz);

  /* ---------- benefits: active item + image ---------- */
  const items = $$('.v2ben__item'), bImgs = $$('.v2ben__img'), bN = $('.js-ben-n');
  const setBen = i => {
    items.forEach((li, k) => li.classList.toggle('is-on', k === i));
    bImgs.forEach((im, k) => im.classList.toggle('is-on', k === i));
    bN.textContent = String(i + 1).padStart(2, '0');
  };
  const bObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setBen(items.indexOf(e.target)); }), { rootMargin: '-45% 0px -45% 0px' });
  items.forEach(li => bObs.observe(li));

  /* ---------- review dots ---------- */
  const rt = $('.js-rev-track'), dots = $$('.v2rev__dots i');
  rt.addEventListener('scroll', () => {
    const i = Math.round(rt.scrollLeft / rt.clientWidth);
    dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
  }, { passive: true });
  // arrows: move a full slide (overrides the generic 400px step)
  const step = dir => e => { e.stopImmediatePropagation(); rt.scrollBy({ left: dir * rt.clientWidth, behavior: 'smooth' }); };
  $('.js-rev-prev').addEventListener('click', step(-1), true);
  $('.js-rev-next').addEventListener('click', step(1), true);

  /* ---------- hero dial ---------- */
  const dialNum = $('.js-dial'), arc = $('.dial__arc');
  const TARGET = 20, FULL = 314;
  if (!G) {
    dialNum.textContent = TARGET;
    arc.style.strokeDashoffset = FULL * (1 - TARGET / 25);
    return;
  }

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.v2hero__bg', { scale: 1.25, duration: 2.6 }, 0)
    .from('.v2hero__shade', { opacity: 0, duration: 1.4, ease: 'power2.out' }, 0)
    .from('.v2hero__right > *', { x: 40, opacity: 0, duration: 1.2, stagger: .15 }, .7)
    .from('.mini', { x: 20, opacity: 0, duration: .9, stagger: .08 }, 1.1)
    .from('.v2hero__plate', { y: 24, opacity: 0, duration: 1.2 }, 1.2)
    .from('.v2trust__grid > div', { y: 30, opacity: 0, duration: 1, stagger: .08 }, 1);
  const o = { v: 0 };
  tl.to(o, { v: TARGET, duration: 2.4, ease: 'power3.out', onUpdate: () => {
    dialNum.textContent = Math.round(o.v);
    arc.style.strokeDashoffset = FULL * (1 - o.v / 25);
  } }, 1);

  const hero = $('.v2hero');
  if (window.matchMedia('(pointer:fine)').matches) {
    const bx = gsap.quickTo('.v2hero__bg', 'x', { duration: 1.4, ease: 'expo.out' });
    const by = gsap.quickTo('.v2hero__bg', 'y', { duration: 1.4, ease: 'expo.out' });
    hero.addEventListener('mousemove', e => {
      const r = hero.getBoundingClientRect();
      bx(((e.clientX - r.left) / r.width - .5) * -22);
      by(((e.clientY - r.top) / r.height - .5) * -12);
    });
    hero.addEventListener('mouseleave', () => { bx(0); by(0); });
  }

  gsap.registerPlugin(ScrollTrigger);
  const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.v2hero__bg', { scale: 1.15, ease: 'none', scrollTrigger: st });
  gsap.to('.v2hero__plate', { opacity: 0, ease: 'none', scrollTrigger: { trigger: hero, start: '15% top', end: '40% top', scrub: true } });

  // reveals
  const up = (sel, trig, opts = {}) => { const els = $$(sel); if (!els.length) return; gsap.from(els, { y: 50, opacity: 0, duration: 1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: trig || els[0], start: 'top 85%' }, ...opts }); };
  up('.feature', '.v2shop__layout');
  up('.readout > div', '.readout');
  up('.circle', '.circles');
  up('.cmp', '.v2cmp__grid');
  up('.reel', '.v2ig__row', { y: 80, stagger: .1, clearProps: 'transform,opacity' });
  up('.v2story__steps > div', '.v2story__steps');
  gsap.from('.v2foot__cta', { y: 70, opacity: 0, scale: .97, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.v2foot__cta', start: 'top 88%' } });
  up('.v2foot__perks li', '.v2foot__perks', { delay: .3 });
  up('.v2foot__grid > *', '.v2foot__grid');
  gsap.from('.v2foot__word span', { yPercent: 70, opacity: 0, duration: 1.6, stagger: .12, ease: 'expo.out', scrollTrigger: { trigger: '.v2foot__word', start: 'top 98%' } });
  gsap.from('.heatviz', { scale: .85, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.heatviz', start: 'top 80%' } });
  gsap.from('.v2ben__frame', { clipPath: 'inset(100% 0 0 0 round 220px 220px 24px 24px)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.v2ben__frame', start: 'top 80%' } });
  gsap.from('.v2story__a', { yPercent: 12, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.v2story__collage', start: 'top 75%' } });
  gsap.from('.v2story__b', { yPercent: 30, opacity: 0, duration: 1.4, delay: .2, ease: 'expo.out', scrollTrigger: { trigger: '.v2story__collage', start: 'top 75%' } });
  gsap.from('.v2story__since', { scale: 0, rotate: -120, duration: 1.2, delay: .4, ease: 'back.out(1.7)', scrollTrigger: { trigger: '.v2story__collage', start: 'top 75%' } });
  gsap.from('.v2club__card', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.v2club__card', start: 'top 85%' } });

  // stacking cards shrink as the next one covers them
  const cards = $$('.stack__card');
  cards.forEach((c, i) => {
    if (i === cards.length - 1) return;
    gsap.to(c, { scale: .94, opacity: .6, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top 85%', end: 'top 30%', scrub: true } });
  });
})();
