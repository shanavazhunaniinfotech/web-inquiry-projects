// The live town with a camera that flies between views. Every page in Version 2 uses this.
import { Town, T } from './town3d.js';
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rad = Math.PI / 180;
// at = what the camera looks at, yaw and pitch in degrees, far = how much of the town fits across (studs)
export const VIEWS = {
  whole:  { at: [0, 0, 52], yaw: 32, pitch: 31, span: 455 },
  home:   { at: [-90, 8, 36], yaw: 94, pitch: 27, span: 70 },
  juno:   { at: [-90, 8, -26], yaw: 88, pitch: 23, span: 74 },
  square: { at: [0, 20, 0], yaw: 28, pitch: 20, span: 104 },
  school: { at: [78, 10, -66], yaw: -18, pitch: 17, span: 104 },
  diner:  { at: [74, 8, 32], yaw: 24, pitch: 17, span: 80 },
  lake:   { at: [8, 0, 132], yaw: 146, pitch: 21, span: 150 },
};
const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export class Stage {
  constructor(canvas, opts = {}) {
    this.canvas = canvas; this.town = new Town(canvas, opts); this.fov = 26; this.now = this.read(opts.view || VIEWS.whole); this.spin = 0; this.drag = 0; this.lift = 0; this.shift = opts.shift || (() => [0, 0]); this.onframe = null; this.focus = new T.Vector3();
    this.fit(); new ResizeObserver(() => this.fit()).observe(canvas.parentElement); this.seen = true; new IntersectionObserver(e => (this.seen = e[0].isIntersecting)).observe(canvas);
    let last = performance.now(); const loop = n => { const real = (n - last) / 1000, dt = Math.min(0.05, real); last = n; if (this.seen && !document.hidden && !this.dead) this.frame(dt, Math.min(0.4, real)); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  }
  read(v) { return { at: new T.Vector3(...v.at), yaw: v.yaw * rad, pitch: v.pitch * rad, span: v.span }; }
  fit() { const b = this.canvas.parentElement.getBoundingClientRect(); this.w = Math.max(1, b.width); this.h = Math.max(1, b.height); this.town.resize(this.w, this.h); }
  fly(v, secs = 1.8) { const to = this.read(v); to.yaw += Math.round((this.now.yaw - to.yaw) / (2 * Math.PI)) * 2 * Math.PI; this.drag = 0; this.lift = 0; this.from = { ...this.now, at: this.now.at.clone() }; this.to = to; this.t = 0; this.secs = calm ? 0.001 : secs; this.far = Math.min(1, this.from.at.distanceTo(to.at) / 150); return new Promise(r => { this.done?.(); this.done = r; }); }
  frame(dt, real = dt) {
    if (this.to) { this.t = Math.min(1, this.t + real / this.secs); const k = ease(this.t), a = this.from, b = this.to; this.now.at.lerpVectors(a.at, b.at, k); this.now.yaw = a.yaw + (b.yaw - a.yaw) * k; this.now.pitch = a.pitch + (b.pitch - a.pitch) * k + Math.sin(k * Math.PI) * 0.12 * this.far; this.now.span = Math.exp(Math.log(a.span) + (Math.log(b.span) - Math.log(a.span)) * k) * (1 + Math.sin(k * Math.PI) * 0.7 * this.far); if (this.t >= 1) { this.to = null; const d = this.done; this.done = null; d?.(); } }
    this.onframe?.(dt); const c = this.town.cam;
    if (!this.manual) { const n = this.now, asp = this.w / this.h, need = n.span / Math.min(1.5, Math.max(0.62, asp)) * (asp < 0.8 ? 0.86 : 1), dist = need / 2 / Math.tan(this.fov * rad / 2) / Math.min(asp, 1.5) * Math.min(asp, 1.5), y = n.yaw + this.drag + (calm ? 0 : Math.sin(this.town.time * 0.16) * this.spin), p = Math.max(0.1, Math.min(1.35, n.pitch + this.lift)); c.fov = this.fov; c.position.set(n.at.x + Math.sin(y) * Math.cos(p) * dist, n.at.y + Math.sin(p) * dist, n.at.z + Math.cos(y) * Math.cos(p) * dist); c.lookAt(n.at); this.focus.copy(n.at).setY(0); this.town.wide(n.span > 130); this.town.opening(this.open?.aim, this.open?.r || 0); }
    const [sx, sy] = this.manual ? [0, 0] : this.shift(); if (sx || sy) c.setViewOffset(this.w, this.h, sx * this.w, sy * this.h, this.w, this.h); else c.clearViewOffset(); c.updateProjectionMatrix();
    this.town.tick(dt, this.focus); this.town.draw();
  }
  project(x, y, z) { const v = new T.Vector3(x, y, z).project(this.town.cam); return [(v.x + 1) / 2 * this.w, (1 - v.y) / 2 * this.h, v.z]; }
  turnable(el, ok = () => true) { let p = null; el.addEventListener('pointerdown', e => { if (ok()) { p = [e.clientX, e.clientY]; el.setPointerCapture(e.pointerId); } }); el.addEventListener('pointermove', e => { if (!p) return; this.drag -= (e.clientX - p[0]) * 0.005; this.lift = Math.max(-0.35, Math.min(0.7, this.lift + (e.clientY - p[1]) * 0.004)); p = [e.clientX, e.clientY]; }); for (const k of ['pointerup', 'pointercancel']) el.addEventListener(k, () => (p = null)); }
}
export { T };
