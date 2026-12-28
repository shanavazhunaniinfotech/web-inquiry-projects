// The time slider. Moves the town from morning to one minute before the lights go out.
import { calm } from './stage.js';
export const clock = h => { h = ((h % 24) + 24) % 24; const m = Math.floor(h % 1 * 60 + 0.01), k = Math.floor(h); return [`${k % 12 || 12}:${String(m).padStart(2, '0')}`, k < 12 ? 'AM' : 'PM']; };
export function mountDial(root, stage, { from = 7, rest = 17.4, last = 21.15, note = '' } = {}) {
  root.innerHTML = `<output><b></b><span></span></output><div class="track"><input type="range" min="${from}" max="${last}" step="0.01" value="${from}" aria-label="Time of day"><p class="ends"><span>Morning</span><span>${note}</span></p></div>`;
  const input = root.querySelector('input'), big = root.querySelector('b'), small = root.querySelector('span'); let auto = !calm, h = calm ? 10 : from; stage.auto = true;
  const set = (v, now) => { h = v; stage.town.setHour(h, now); const [a, b] = clock(h); big.textContent = a; small.textContent = b; input.value = h; input.setAttribute('aria-valuetext', a + ' ' + b); input.style.setProperty('--p', (h - from) / (last - from) * 100 + '%'); document.documentElement.classList.toggle('dark', h > 19.4); root.classList.toggle('late', h > last - 0.03); };
  input.addEventListener('input', () => { auto = false; set(+input.value); }); input.addEventListener('pointerdown', () => (auto = false)); set(h, true);
  return { tick(dt) { if (auto) { const n = h + dt * 0.95; if (n >= rest) auto = false; set(Math.min(n, rest)); } }, stop() { auto = false; }, get hour() { return h; }, set };
}
