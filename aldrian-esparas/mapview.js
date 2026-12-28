// The town map with places you can open. Used in the game and on the plan page.
import { PLACES } from './story.js';
// Same angle as the camera that took img/map.jpg.
export const VIEW = { x: [-160, 160], pitch: 52, centre: [0, 22], ratio: 320 / 236 };
export function pinAt([x, z]) {
  const w = VIEW.x[1] - VIEW.x[0], h = w / VIEW.ratio, v = (z - VIEW.centre[1]) * Math.sin(VIEW.pitch * Math.PI / 180);
  return [(x - VIEW.x[0]) / w * 100, (v + h / 2) / h * 100];
}
export function mountMap(root, { img, known = () => true, go = null, youAt = null }) {
  root.className = 'townmap'; let open = PLACES[0].id;
  const pins = PLACES.map(p => { const [l, t] = pinAt(p.at); return `<button type="button" class="pin" data-id="${p.id}" style="left:${l}%;top:${t}%">${p.name}</button>`; }).join('');
  root.innerHTML = `<div class="plate"><img src="${img}" alt="Dunmere from above: houses on Wick Lane, the clock tower, the school, the diner and the lake" width="1600" height="1180">${pins}<i class="you" hidden></i></div><div class="place" aria-live="polite"></div>`;
  const draw = () => {
    const p = PLACES.find(q => q.id === open), k = known(p.id);
    root.querySelectorAll('.pin').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === open));
    root.querySelector('.place').innerHTML = `<h3>${p.name}</h3><dl><dt>Who is here</dt><dd>${p.who}</dd><dt>What you can do</dt><dd>${p.do}</dd><dt>What it hides</dt><dd>${k ? p.secret : 'Finish the chapter once to read this.'}</dd></dl>${go ? '<button type="button" class="btn go">Go here</button>' : ''}`;
    const y = root.querySelector('.you'), at = youAt && youAt(); y.hidden = !at; if (at) { const [l, t] = pinAt(at); y.style.left = l + '%'; y.style.top = t + '%'; }
  };
  root.onclick = e => { const b = e.target.closest('.pin'); if (b) { open = b.dataset.id; draw(); } if (e.target.closest('.go')) go(PLACES.find(p => p.id === open)); };
  draw(); return draw;
}
