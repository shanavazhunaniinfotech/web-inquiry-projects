/* SK Steel · Design B — 3D product studio (reuses models from design A) */
import { model, stage, mouse, THREE } from '../steel3d.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.getElementById('studioGL');

function shadowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  r.addColorStop(0, 'rgba(11,18,32,.38)'); r.addColorStop(.6, 'rgba(11,18,32,.08)'); r.addColorStop(1, 'rgba(11,18,32,0)');
  g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

if (canvas) {
  try {
    const S = stage(canvas, { fov: 28, z: 8, exposure: 1.12 });
    const { scene, cam, renderer } = S;
    const keys = ['tmt', 'beams', 'channels', 'plates', 'coils', 'pipes', 'hollow', 'stainless'];
    const holder = new THREE.Group(); scene.add(holder);
    const items = keys.map(k => { const m = model(k); const base = m.rotation.clone(); m.visible = false; holder.add(m); return { m, base, v: 0 }; });
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = -1.5; scene.add(shadow);
    const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-3, 5, 5); scene.add(key);
    const cool = new THREE.DirectionalLight(0x7b93ff, 2.6); cool.position.set(4, -1, -3); scene.add(cool);
    scene.add(new THREE.AmbientLight(0xffffff, .35));

    let active = window.SK2_ACTIVE || 0;
    addEventListener('sk2:product', e => { active = e.detail; });

    let drag = false, lx = 0, spin = 0, vel = 0, t = 0;
    canvas.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => { if (!drag) return; vel = (e.clientX - lx) * .008; spin += vel; lx = e.clientX; });
    const up = () => { drag = false; }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);

    (function frame() {
      requestAnimationFrame(frame);
      if (!S.vis) return;
      t += reduce ? 0 : .01;
      if (!drag) { vel *= .94; spin += vel + (reduce ? 0 : .004); }
      const sc = S.w < 600 ? .62 : .8;
      const busy = items.some((o, j) => j !== active && o.v > .2);
      items.forEach((it, i) => {
        if (i === active) { if (!busy) it.v += (1 - it.v) * .09; }
        else it.v += (0 - it.v) * .2;
        it.m.visible = it.v > .01; if (!it.m.visible) return;
        const e = 1 - Math.pow(1 - it.v, 3);
        it.m.scale.setScalar(sc * e);
        it.m.rotation.set(it.base.x + mouse.y * .12, it.base.y + spin + (1 - e) * 2 * (i === active ? -1 : 1), it.base.z);
        it.m.position.set(0, .28 + Math.sin(t) * .06 + (1 - e) * -.5, 0);
      });
      renderer.render(scene, cam);
    })();
    document.documentElement.classList.add('has-gl');
  } catch (err) { console.warn('3D studio disabled:', err.message); }
}
