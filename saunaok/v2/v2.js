/* SAUNA OK — V2 cinematic hero motion */
(function () {
  'use strict';
  const hero = document.querySelector('.v2hero');
  if (!hero) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dialNum = document.querySelector('.js-dial');
  const arc = document.querySelector('.dial__arc');
  const TARGET = 20, FULL = 314;

  if (!window.gsap || reduce) {
    dialNum.textContent = TARGET;
    arc.style.strokeDashoffset = FULL * (1 - TARGET / 25);
    return;
  }

  // keep the two videos in step
  const bg = hero.querySelector('.v2hero__bg');
  const fg = hero.querySelector('.v2hero__door video');
  setInterval(() => { if (Math.abs(bg.currentTime - fg.currentTime) > .3) bg.currentTime = fg.currentTime; }, 2000);

  // intro
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: .1 });
  tl.from('.v2hero__door', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 26px 26px)', duration: 1.8, ease: 'expo.inOut' }, 0)
    .from('.v2hero__door video', { scale: 1.5, duration: 2.4 }, 0)
    .from('.v2hero__ring', { opacity: 0, scale: .7, duration: 2 }, .6)
    .from('.v2hero__giant span', { yPercent: 40, opacity: 0, duration: 2.2 }, .2)
    .from('.v2hero__plate', { y: 30, opacity: 0, duration: 1.2 }, 1.2)
    .from('.v2hero__right > *', { x: 40, opacity: 0, duration: 1.2, stagger: .15 }, .9)
    .from('.mini', { x: 20, opacity: 0, duration: .9, stagger: .08 }, 1.3)
    .from('.v2hero__side', { opacity: 0, duration: 1.5 }, 1.4);

  // dial count
  const o = { v: 0 };
  tl.to(o, { v: TARGET, duration: 2.4, ease: 'power3.out', onUpdate: () => {
    dialNum.textContent = Math.round(o.v);
    arc.style.strokeDashoffset = FULL * (1 - o.v / 25);
  } }, 1.1);

  // mouse spotlight + depth parallax
  if (window.matchMedia('(pointer:fine)').matches) {
    const layers = [
      ['.v2hero__giant', 18], ['.v2hero__portal', -14], ['.v2hero__right', -8], ['.v2hero__left', 6]
    ].map(([s, d]) => ({ el: document.querySelector(s), d, x: gsap.quickTo(s, 'x', { duration: 1.2, ease: 'expo.out' }), y: gsap.quickTo(s, 'y', { duration: 1.2, ease: 'expo.out' }) }));
    hero.addEventListener('mousemove', e => {
      const r = hero.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      hero.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
      layers.forEach(l => { l.x(px * l.d * 2); l.y(py * l.d); });
    });
    hero.addEventListener('mouseleave', () => layers.forEach(l => { l.x(0); l.y(0); }));
  }

  // scroll: portal opens up, giant word slides, content lifts
  gsap.registerPlugin(ScrollTrigger);
  const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.v2hero__door', { scale: 1.12, ease: 'none', scrollTrigger: st });
  gsap.to('.v2hero__giant span', { xPercent: -18, ease: 'none', scrollTrigger: st });
  gsap.to('.v2hero__left', { y: -80, opacity: .25, ease: 'none', scrollTrigger: { ...st, start: 'center top' } });
  gsap.to('.v2hero__right', { y: -120, ease: 'none', scrollTrigger: st });
})();
