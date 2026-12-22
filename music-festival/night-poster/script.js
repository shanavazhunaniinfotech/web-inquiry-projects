LH.init({
  id: 'night-poster', table: 'grid',
  t: { line: a => `<button type="button" class="pl s-${a.stage}${a.head ? ' head' : ''}" data-add="${a.id}" data-name="${a.name}" data-img="${a.img}"><b>${a.name}</b><small><i>${LH.icon.plus}${LH.icon.check}</i><span class="tag">${a.stageName}</span> ${LH.clock(a.s)}</small></button>` }
});
(() => {
  const { $, $$, calm } = LH;
  // the title always fills the full width, like a printed poster
  const big = $('.big'), words = $$('span', big);
  words.forEach(w => w.innerHTML = [...w.textContent].map(c => `<i>${c}</i>`).join(''));
  const fit = () => {
    const room = big.clientWidth;
    if (innerWidth <= 820) { big.style.fontSize = ''; words.forEach(w => { w.style.fontSize = '100px'; w.style.fontSize = Math.floor(97 * room / w.offsetWidth) + 'px'; }); }
    else { words.forEach(w => w.style.fontSize = ''); big.style.fontSize = '100px'; const r = document.createRange(); r.selectNodeContents(big); const s = Math.min(100 * room / r.getBoundingClientRect().width, innerHeight * .46); big.style.fontSize = Math.floor(s) + 'px'; }
  };
  fit(); document.fonts?.ready.then(fit); addEventListener('resize', fit);
  // photo follows the pointer over the line-up
  const peek = $('.peek');
  if (matchMedia('(hover:hover)').matches) {
    const box = $('[data-lineup]');
    box.addEventListener('pointermove', e => { const b = e.target.closest('.pl'); peek.hidden = !b; if (!b) return; if (peek.dataset.k !== b.dataset.img) { peek.src = peek.dataset.k = b.dataset.img; } peek.style.transform = `translate(${Math.min(e.clientX + 28, innerWidth - 250)}px,${Math.max(80, Math.min(e.clientY - 300, innerHeight - 300))}px)`; });
    box.addEventListener('pointerleave', () => peek.hidden = true);
  }
  if (calm || !window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);
  // letters jump up like an equaliser, then react to the pointer
  const L = $$('.big i');
  gsap.from(L, { scaleY: .25, duration: 1.1, ease: 'elastic.out(1,.45)', stagger: { each: .06, from: 'center' } });
  if (matchMedia('(hover:hover)').matches) L.forEach(l => l.addEventListener('pointerenter', () => gsap.fromTo(l, { scaleY: 1.18 }, { scaleY: 1, duration: 1.2, ease: 'elastic.out(1,.3)', overwrite: true })));
  gsap.to('.hero>img', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.from('.rl-b i', { width: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.rl', start: 'top 85%' } });
  gsap.from('.tickets h2', { scaleY: .4, transformOrigin: '50% 100%', ease: 'none', scrollTrigger: { trigger: '.tickets', start: 'top bottom', end: 'top 35%', scrub: true } });
  addEventListener('lh:layout', () => ScrollTrigger.refresh());
})();
