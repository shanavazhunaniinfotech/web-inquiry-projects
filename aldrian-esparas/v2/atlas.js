// Town map on the live town: labels that follow the places, and a card about each one.
import { PLACES } from '../story.js';
import { VIEWS } from './stage.js';
const TIP = { home: [-96, 32, 34], juno: [-96, 32, -26], square: [0, 60, 0], school: [78, 36, -68], diner: [74, 26, 24], lake: [14, 34, 190] };
export class Atlas {
  constructor(stage, root, { known = () => true, go = null, overview = VIEWS.whole } = {}) {
    Object.assign(this, { stage, root, known, go, overview, open: null, on: false });
    root.innerHTML = `<div class="tags">${PLACES.map(p => `<button type="button" data-id="${p.id}"><span>${p.name}</span></button>`).join('')}</div><div class="placecard" hidden aria-live="polite"></div>`;
    this.tags = [...root.querySelectorAll('.tags button')]; this.card = root.querySelector('.placecard');
    root.addEventListener('click', e => { const t = e.target.closest('.tags button'); if (t) this.show(t.dataset.id); if (e.target.closest('.back')) this.show(null); if (e.target.closest('.go')) this.go(PLACES.find(p => p.id === this.open)); const n = e.target.closest('.step'); if (n) { const i = PLACES.findIndex(p => p.id === this.open); this.show(PLACES[(i + +n.dataset.by + PLACES.length) % PLACES.length].id); } });
  }
  show(id) {
    this.open = id; this.stage.fly(id ? VIEWS[id] : this.overview, 1.7); this.tags.forEach(t => t.setAttribute('aria-pressed', t.dataset.id === id)); this.card.hidden = !id; if (!id) return;
    const p = PLACES.find(q => q.id === id);
    this.card.innerHTML = `<h2>${p.name}</h2><dl><dt>Who is here</dt><dd>${p.who}</dd><dt>What you can do</dt><dd>${p.do}</dd><dt>What it hides</dt><dd>${this.known(id) ? p.secret : 'Finish the chapter once to read this.'}</dd></dl><div class="row">${this.go ? '<button type="button" class="btn go">Go here</button>' : ''}<button type="button" class="btn quiet back">Whole town</button><button type="button" class="round step" data-by="-1" aria-label="Previous place">‹</button><button type="button" class="round step" data-by="1" aria-label="Next place">›</button></div>`;
  }
  start() { this.on = true; this.root.hidden = false; this.show(null); }
  stop() { this.on = false; this.root.hidden = true; this.open = null; }
  tick() { if (!this.on) return; for (const t of this.tags) { const [x, y, z] = this.stage.project(...TIP[t.dataset.id]); const show = z < 1 && x > -60 && x < this.stage.w + 60 && (!this.open || t.dataset.id === this.open) && !(this.open && this.stage.w < 760); t.style.transform = `translate(${Math.max(74, Math.min(this.stage.w - 74, x)).toFixed(1)}px,${y.toFixed(1)}px)`; t.style.visibility = show ? '' : 'hidden'; } }
}
