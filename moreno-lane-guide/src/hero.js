import { createRoad } from './road.js';
const hero = document.querySelector('.hero'), cv = document.getElementById('road'), pill = document.getElementById('status'), txt = document.getElementById('statusText'),
  range = document.getElementById('steer'), pause = document.getElementById('pause');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let road, d = 0, target = 0, vel = 0, travel = 7, last = 0, t0 = 0, auto = !calm, running = !calm, visible = true, raf = 0, W = 0, H = 0, lastTxt = '';
try { road = createRoad(cv, { pixelRatio: Math.min(devicePixelRatio || 1, 1.75) }); } catch (e) { hero.classList.add('no-gl'); }
if (road) {
  const size = () => {
    W = hero.clientWidth; H = cv.parentElement.clientHeight;
    road.layout(W, H, W < 700 ? { vx: 0.22, vy: 0.585, f: Math.min(0.56, 0.62 * W / H * 1.75) } : { vx: W < 1100 ? 0.42 : 0.5, vy: 0.6, f: 0.78 });
    draw(0);
  };
  const say = () => {
    const inch = Math.round(Math.abs(d) * 39.37), on = inch <= 4;
    const s = on ? "Lined up. You're centered." : `Drifting ${d > 0 ? 'right' : 'left'}, ${inch} in`;
    if (s !== lastTxt) { txt.textContent = lastTxt = s; pill.classList.toggle('off', !on); }
    if (auto) range.value = Math.round(d * 100);
    range.setAttribute('aria-valuetext', s);
  };
  const draw = dt => {
    road.frame({ d, travel, steer: vel * 0.55 });
    const [x, y] = road.guidePoint(), half = pill.firstElementChild.offsetWidth / 2;
    pill.style.transform = `translate(${x}px,${y}px)`; pill.style.setProperty('--shift', `${Math.min(0, W - 12 - x - half)}px`); say();
  };
  const demo = t => { const c = t % 13, e = x => x * x * (3 - 2 * x); // hold, drift right, correct, hold, drift left, correct
    if (c < 2.5) return 0; if (c < 4.5) return 0.55 * e((c - 2.5) / 2); if (c < 5.3) return 0.55; if (c < 6.8) return 0.55 * (1 - e((c - 5.3) / 1.5));
    if (c < 9) return 0; if (c < 11) return -0.5 * e((c - 9) / 2); if (c < 11.6) return -0.5; return -0.5 * (1 - e((c - 11.6) / 1.4)); };
  const loop = now => {
    raf = 0; const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
    if (running) { t0 += dt; travel += dt * 19; }
    if (auto && running) target = demo(t0);
    const pd = d; d += (target - d) * Math.min(1, dt * 7); if (dt) vel += ((d - pd) / dt - vel) * Math.min(1, dt * 8);
    draw(dt); if (visible && (running || Math.abs(target - d) > 0.002 || Math.abs(vel) > 0.004)) go();
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const take = () => { auto = false; hero.classList.add('driven'); };
  range.addEventListener('input', () => { take(); target = range.value / 100; if (Math.abs(target) < 0.07) target = 0; last = performance.now(); go(); });
  // drag anywhere on the road (horizontal only, page scroll stays free)
  let sx = null, sd = 0;
  cv.addEventListener('pointerdown', e => { sx = e.clientX; sd = target; });
  addEventListener('pointermove', e => { if (sx === null || Math.abs(e.clientX - sx) < 5) return; take(); target = Math.max(-0.9, Math.min(0.9, sd + (e.clientX - sx) / Math.min(W, 900) * 1.8)); range.value = Math.round(target * 100); last = performance.now(); go(); });
  ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, () => { sx = null; }));
  const label = () => { pause.setAttribute('aria-label', running ? 'Pause the road' : 'Play the road'); pause.classList.toggle('paused', !running); };
  pause.addEventListener('click', () => { running = !running; label(); last = performance.now(); go(); }); label();
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = performance.now(); if (visible) go(); }).observe(hero);
  new ResizeObserver(size).observe(hero); size(); hero.classList.add('ready'); go();
}
