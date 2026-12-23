/* the little rainbows glass throws on a wall: they twinkle, and slide when the light (your pointer, or the scroll) moves */
import { $$, calm } from './cart.js';
$$('canvas[data-flecks]').forEach(cv => {
  const g = cv.getContext('2d'), n = +cv.dataset.flecks || 60, from = +(cv.dataset.from || .3); let w = 0, h = 0, k = 1, tx = 0, x = 0, on = false, raf = 0, seed = 7;
  const R = () => (seed = seed * 16807 % 2147483647) / 2147483647, HUE = [350, 32, 52, 140, 200, 262];
  const F = Array.from({ length: n }, () => ({ x: from + (1 - from) * Math.pow(R(), .8), y: R(), l: 9 + R() * 20, a: 1.15 + (R() - .5) * .8, d: .25 + R() * .75, p: R() * 6.28, s: .35 + R() * .9 }));
  const size = () => { const b = cv.getBoundingClientRect(); k = Math.min(2, devicePixelRatio || 1); w = b.width; h = b.height; cv.width = w * k; cv.height = h * k; draw(0); };
  function draw(t) {
    g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h); const z = w < 700 ? .7 : 1;
    for (const f of F) {
      const al = .25 + .75 * Math.pow(.5 + .5 * Math.sin(t * f.s + f.p), 2), px = f.x * w + x * f.d * 90, py = f.y * h + Math.abs(x) * f.d * 26, L = f.l * z;
      g.save(); g.translate(px, py); g.rotate(f.a + x * .25); g.scale(1, .3); g.globalAlpha = al * .8;
      const q = g.createLinearGradient(-L / 2, 0, L / 2, 0); HUE.forEach((u, i) => q.addColorStop(i / 5, `hsl(${u} 95% ${i === 2 ? 60 : 64}%)`)); g.fillStyle = q; g.beginPath(); g.arc(0, 0, L / 2, 0, 6.283); g.fill(); g.restore();
    }
  }
  const tick = t => { raf = 0; if (!on || document.hidden) return; x += (tx - x) * .05; draw(t / 1000); raf = requestAnimationFrame(tick); }, kick = () => { if (!raf && on && !calm) raf = requestAnimationFrame(tick); };
  new ResizeObserver(size).observe(cv); new IntersectionObserver(e => { on = e[0].isIntersecting; kick(); }).observe(cv); document.addEventListener('visibilitychange', kick);
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') tx = 1 - e.clientX / innerWidth * 2; }, { passive: true });
  addEventListener('scroll', () => { if (matchMedia('(hover:none)').matches) tx = Math.sin(scrollY / 300); }, { passive: true });
});
