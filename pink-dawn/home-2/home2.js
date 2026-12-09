/* PinkDawn · Homepage design B interactions (runs after ../script.js) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = window.gsap && window.ScrollTrigger && !reduced;
  if (G) gsap.registerPlugin(ScrollTrigger);

  /* ---------- Statement: split into words for a scroll read ---------- */
  const big = $('[data-words]');
  if (big) {
    [...big.childNodes].forEach((n) => {
      if (n.nodeType !== 3) { n.classList?.add('wd'); return; }
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((p) => {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
        const s = document.createElement('span'); s.className = 'wd'; s.textContent = p; frag.appendChild(s);
      });
      n.replaceWith(frag);
    });
    const words = $$('.wd', big);
    if (G) {
      gsap.to(words, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: big, start: 'top 80%', end: 'bottom 45%', scrub: true } });
    } else words.forEach((w) => { w.style.opacity = 1; });
  }

  /* ---------- Reviews spotlight ---------- */
  const qs = $('[data-quotes]');
  if (qs) {
    const quotes = $$('.b-quotes blockquote', qs); const btns = $$('.b-qnav button', qs); const imgs = $$('.b-rev-media img');
    const DUR = 6000; let i = 0; let t;
    const show = (n) => {
      i = n;
      quotes.forEach((q, j) => q.classList.toggle('on', j === n));
      imgs.forEach((m, j) => m.classList.toggle('on', j === n));
      btns.forEach((b, j) => { b.classList.remove('on'); b.classList.toggle('done', j < n); });
      void btns[n].offsetWidth; btns[n].classList.add('on'); btns[n].style.setProperty('--qd', DUR / 1000 + 's');
      clearTimeout(t); if (!reduced) t = setTimeout(() => show((i + 1) % quotes.length), DUR);
    };
    btns.forEach((b, j) => b.addEventListener('click', () => show(j)));
    // start the cycle only once the section is on screen
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { show(0); o.disconnect(); } }, { threshold: 0.3 }).observe(qs);
  }

  if (!G) return;

  /* ---------- Hero intro ---------- */
  gsap.from('.b-title .w', { yPercent: 110, opacity: 0, duration: 1.3, ease: 'expo.out', stagger: 0.08, delay: 0.1 });
  gsap.from('.b-window', { scale: 0, duration: 1.4, ease: 'expo.out', delay: 0.25 });
  gsap.from('.b-hero-foot', { opacity: 0, y: 24, duration: 1.1, ease: 'expo.out', delay: 0.55 });
  gsap.from('.b-chip, .b-quick, .b-seal', { opacity: 0, y: 40, scale: 0.9, duration: 1.2, ease: 'expo.out', stagger: 0.1, delay: 0.7 });
  gsap.to('.b-chip.c1', { y: -60, rotate: -12, ease: 'none', scrollTrigger: { trigger: '.b-hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.b-chip.c2', { y: -110, rotate: 14, ease: 'none', scrollTrigger: { trigger: '.b-hero', start: 'top top', end: 'bottom top', scrub: true } });

  const mm = gsap.matchMedia();

  /* ---------- Expanding image ---------- */
  mm.add('(min-width: 861px)', () => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.b-expand', start: 'top top', end: '+=110%', pin: '.b-expand-pin', scrub: true } });
    tl.fromTo('.b-frame', { clipPath: 'inset(16% 24% 16% 24% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', duration: 1 })
      .fromTo('.b-frame img', { scale: 1.3 }, { scale: 1, ease: 'none', duration: 1 }, 0)
      .fromTo('.b-expand-copy > *', { opacity: 0, y: 40 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.4 }, 0.6);
  });
  mm.add('(max-width: 860px)', () => {
    gsap.fromTo('.b-frame', { clipPath: 'inset(8% 6% 8% 6% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '.b-expand', start: 'top 85%', end: 'top 15%', scrub: true } });
  });

  /* ---------- Ritual: pinned horizontal scroll (desktop) ---------- */
  mm.add('(min-width: 861px)', () => {
    const track = $('.b-track'); const bar = $('.b-progress i');
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '.b-ritual', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, onUpdate: (s) => { bar.style.transform = `scaleX(${s.progress})`; } }
    });
  });

  /* ---------- Reset + founder ---------- */
  gsap.from('.b-three', { opacity: 0, x: -60, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.b-reset', start: 'top 70%' } });
  gsap.fromTo('.b-f-bg', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.b-founder', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.b-mark .mk-wordmark', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.b-mark', start: 'top 95%' } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
