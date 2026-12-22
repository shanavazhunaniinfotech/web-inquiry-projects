LH.init({ id: 'sunset-heat', table: 'agenda', centre: true });
(() => {
  const { calm } = LH;
  if (calm || !window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);
  // the sun sets behind the crowd as you scroll
  gsap.from('.sun', { y: 220, duration: 1.6, ease: 'power3.out' });
  gsap.to('.sun', { yPercent: 75, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.from('.hero h1', { y: 60, duration: 1.1, ease: 'power3.out' });
  gsap.from('.rl-b i', { width: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.rl', start: 'top 90%' } });
  gsap.from('.nfw img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.notify', start: 'top bottom', end: 'center center', scrub: true } });
  gsap.from('.ft-l', { yPercent: 40, ease: 'none', scrollTrigger: { trigger: '.ft', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  addEventListener('lh:layout', () => ScrollTrigger.refresh());
})();
