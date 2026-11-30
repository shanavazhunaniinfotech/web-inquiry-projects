/* Arshad Lab — real-time 3D tub renders (Three.js)
   Exposes window.Arshad3D = { hero(el, product, state), snap(product) } */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const H = 2.4;               // body height
const rAt = (y) => 0.92 + 0.08 * (y / H); // tapered radius

function labelTexture(p, aniso) {
  const W = 4096, Ht = 1100;
  const c = document.createElement("canvas");
  c.width = W; c.height = Ht;
  const g = c.getContext("2d");
  const ink = p.k;
  g.fillStyle = p.c; g.fillRect(0, 0, W, Ht);
  // subtle print grain
  const grd = g.createLinearGradient(0, 0, 0, Ht);
  grd.addColorStop(0, "rgba(255,255,255,.08)"); grd.addColorStop(1, "rgba(0,0,0,.08)");
  g.fillStyle = grd; g.fillRect(0, 0, W, Ht);
  g.fillStyle = ink;
  g.fillRect(0, 34, W, 10); g.fillRect(0, Ht - 44, W, 10);
  const cx = W / 2;
  g.textAlign = "center"; g.textBaseline = "alphabetic";
  const spaced = (txt, x, y, font, sp) => {
    g.font = font;
    const chars = [...txt]; let w = 0;
    chars.forEach((ch) => (w += g.measureText(ch).width + sp)); w -= sp;
    let xx = x - w / 2; g.textAlign = "left";
    chars.forEach((ch) => { g.fillText(ch, xx, y); xx += g.measureText(ch).width + sp; });
    g.textAlign = "center";
  };
  spaced("ARSHAD LAB", cx, 210, "800 78px 'Big Shoulders Display'", 26);
  const big = p.name.length > 8 ? 300 : 360;
  g.font = `900 ${big}px 'Big Shoulders Display'`;
  g.fillText(p.name, cx, 210 + big * 0.98);
  spaced(p.type.toUpperCase(), cx, 720, "600 62px Barlow", 14);
  g.fillRect(cx - 520, 780, 1040, 4);
  spaced(`${p.servings || 30} SERVINGS  ·  0 PROPRIETARY BLENDS`, cx, 880, "500 46px Barlow", 8);
  spaced("DIETARY SUPPLEMENT", cx, 960, "600 40px Barlow", 12);

  // left panel: mini facts
  const lx = cx - 1260;
  g.textAlign = "left";
  g.font = "900 64px 'Big Shoulders Display'"; g.fillText("Supplement Facts", lx - 300, 250);
  g.fillRect(lx - 300, 280, 640, 12);
  g.font = "500 34px Barlow";
  (p.actives || []).slice(0, 6).forEach(([n, d], i) => {
    const y = 350 + i * 70;
    g.fillText(n.replace(/ \(.+\)/, ""), lx - 300, y);
    g.textAlign = "right"; g.fillText(d.toLocaleString("en-US") + " mg", lx + 340, y); g.textAlign = "left";
    g.fillRect(lx - 300, y + 18, 640, 2);
  });
  g.font = "500 26px Barlow";
  g.fillText("*Not evaluated by the FDA. See full label.", lx - 300, 820);

  // right panel: barcode + directions
  const rx = cx + 940;
  g.font = "800 56px 'Big Shoulders Display'"; g.fillText("DIRECTIONS", rx, 250);
  g.font = "500 34px Barlow";
  ["Mix 1 serving into", "400 ml cold water.", "Batch-tested · COA", "by batch code."].forEach((t, i) => g.fillText(t, rx, 320 + i * 52));
  let bx = rx;
  for (let i = 0; i < 46; i++) { const w = [4, 8, 4, 12, 6][i % 5]; if (i % 3 !== 1) g.fillRect(bx, 620, w, 200); bx += w + 6; }
  g.font = "500 28px Barlow"; g.fillText("8 50012 34567 1", rx, 860);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  return t;
}

function lidTopTexture(p, aniso) {
  const S = 1024, c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d");
  g.fillStyle = "#111214"; g.fillRect(0, 0, S, S);
  g.strokeStyle = "rgba(255,255,255,.06)"; g.lineWidth = 3;
  for (let r = 470; r > 360; r -= 18) { g.beginPath(); g.arc(S / 2, S / 2, r, 0, Math.PI * 2); g.stroke(); }
  const accent = p.c === "#2A2B30" ? "#C6FF1A" : p.c;
  g.fillStyle = accent; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = "900 150px 'Big Shoulders Display'"; g.fillText("ARSHAD", S / 2, S / 2 - 20);
  g.font = "600 44px Barlow"; g.fillText("L A B", S / 2, S / 2 + 90);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso;
  return t;
}

function ribTexture() {
  const c = document.createElement("canvas"); c.width = 512; c.height = 8;
  const g = c.getContext("2d");
  for (let x = 0; x < 512; x += 8) { g.fillStyle = "#fff"; g.fillRect(x, 0, 4, 8); g.fillStyle = "#000"; g.fillRect(x + 4, 0, 4, 8); }
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.repeat.set(4, 1);
  return t;
}

function buildTub(p, aniso) {
  const group = new THREE.Group();
  const plastic = new THREE.MeshPhysicalMaterial({ color: 0x0d0d0f, roughness: 0.36, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.3, envMapIntensity: 0.9 });
  // body lathe
  const pts = [];
  pts.push(new THREE.Vector2(0, 0));
  pts.push(new THREE.Vector2(0.84, 0));
  for (let i = 0; i <= 6; i++) { const a = (i / 6) * Math.PI / 2; pts.push(new THREE.Vector2(0.84 + 0.08 * Math.sin(a), 0.08 - 0.08 * Math.cos(a))); }
  for (let y = 0.1; y <= H; y += 0.1) pts.push(new THREE.Vector2(rAt(y), y));
  pts.push(new THREE.Vector2(1.02, H + 0.02)); pts.push(new THREE.Vector2(1.02, H + 0.12)); pts.push(new THREE.Vector2(0.97, H + 0.13));
  pts.push(new THREE.Vector2(0.96, H - 0.1));
  pts.push(new THREE.Vector2(0, H - 0.1));
  const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 128), plastic);
  group.add(body);
  // label
  const y0 = 0.42, y1 = 1.98, theta = Math.PI * 2 * 0.94;
  const label = new THREE.Mesh(
    new THREE.CylinderGeometry(rAt(y1) + 0.006, rAt(y0) + 0.006, y1 - y0, 192, 1, true, -theta / 2, theta),
    (() => { const t = labelTexture(p, aniso); return new THREE.MeshPhysicalMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.22, roughness: 0.38, clearcoat: 0.5, clearcoatRoughness: 0.25, envMapIntensity: 0.7 }); })()
  );
  label.position.y = (y0 + y1) / 2;
  group.add(label);
  // powder
  const powderCol = new THREE.Color(p.c === "#2A2B30" ? "#d8ffd0" : p.c).lerp(new THREE.Color("#ffffff"), 0.35);
  const powder = new THREE.Mesh(new THREE.CylinderGeometry(0.955, 0.955, 0.02, 96), new THREE.MeshStandardMaterial({ color: powderCol, roughness: 1 }));
  powder.position.y = H - 0.06;
  group.add(powder);
  // lid
  const rib = ribTexture();
  const lidSide = new THREE.MeshPhysicalMaterial({ color: 0x141518, roughness: 0.45, clearcoat: 0.4, bumpMap: rib, bumpScale: 0.6 });
  const lidTop = new THREE.MeshPhysicalMaterial({ map: lidTopTexture(p, aniso), roughness: 0.5, clearcoat: 0.5, clearcoatRoughness: 0.4 });
  const lid = new THREE.Group();
  const lidMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.045, 1.07, 0.46, 128), [lidSide, lidTop, lidSide]);
  lid.add(lidMesh);
  const bevel = new THREE.Mesh(new THREE.TorusGeometry(1.03, 0.025, 12, 128), lidSide);
  bevel.rotation.x = Math.PI / 2; bevel.position.y = 0.23; lid.add(bevel);
  lid.position.y = H + 0.3;
  group.add(lid);
  return { group, lid };
}

function setupRenderer(canvas, w, h) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: !!canvas.dataset.snap });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  return renderer;
}

function setupScene(renderer) {
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-3, 4, 5); scene.add(key);
  const fill = new THREE.DirectionalLight(0xffffff, 0.4); fill.position.set(4, 1, 4); scene.add(fill);
  const rimL = new THREE.SpotLight(0xc6ff1a, 60, 20, 0.5, 0.6); rimL.position.set(-4, 3, -3); scene.add(rimL);
  const rimR = new THREE.SpotLight(0x9b78ff, 50, 20, 0.5, 0.6); rimR.position.set(4, 3, -3); scene.add(rimR);
  const top = new THREE.SpotLight(0xffffff, 30, 20, 0.6, 0.8); top.position.set(0, 7, 2); scene.add(top);
  return scene;
}

const fontsReady = (document.fonts && document.fonts.ready) ? Promise.all([
  document.fonts.load("900 100px 'Big Shoulders Display'"), document.fonts.load("800 100px 'Big Shoulders Display'"),
  document.fonts.load("600 40px Barlow"), document.fonts.load("500 40px Barlow"),
]).catch(() => {}) : Promise.resolve();

let snapR, snapScene, snapCam;
async function snap(p) {
  await fontsReady;
  if (!snapR) {
    const cv = document.createElement("canvas"); cv.dataset.snap = "1";
    snapR = setupRenderer(cv, 480, 600); snapR.setPixelRatio(1.5);
    snapScene = setupScene(snapR);
    snapCam = new THREE.PerspectiveCamera(24, 480 / 600, 0.1, 100);
    snapCam.position.set(0, 3.2, 8.4); snapCam.lookAt(0, 1.38, 0);
  }
  const { group } = buildTub(p, snapR.capabilities.getMaxAnisotropy());
  group.rotation.y = -0.18;
  snapScene.add(group);
  snapR.render(snapScene, snapCam);
  const url = snapR.domElement.toDataURL("image/png");
  snapScene.remove(group);
  group.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
  return url;
}

async function hero(el, p, state) {
  await fontsReady;
  const canvas = document.createElement("canvas");
  el.appendChild(canvas);
  const size = () => [el.clientWidth, el.clientHeight];
  let [w, h] = size();
  const renderer = setupRenderer(canvas, w, h);
  const scene = setupScene(renderer);
  const cam = new THREE.PerspectiveCamera(26, w / h, 0.1, 100);
  cam.position.set(0, 3.4, 11.6); cam.lookAt(0, 1.9, 0);
  const { group, lid } = buildTub(p, renderer.capabilities.getMaxAnisotropy());
  scene.add(group);
  const baseLidY = lid.position.y;
  let mx = 0, my = 0;
  window.addEventListener("pointermove", (e) => { mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; }, { passive: true });
  new ResizeObserver(() => { [w, h] = size(); if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }).observe(el);
  let visible = true;
  new IntersectionObserver((en) => (visible = en[0].isIntersecting)).observe(el);
  const clock = new THREE.Clock();
  const loop = () => {
    requestAnimationFrame(loop);
    if (!visible) return;
    const t = clock.getElapsedTime();
    group.rotation.y = -0.25 + state.spin + Math.sin(t * 0.5) * 0.12 + mx * 0.35;
    group.rotation.x = my * 0.08;
    group.position.y = Math.sin(t * 1.2) * 0.05;
    lid.position.y = baseLidY + state.lidY;
    lid.position.x = state.lidX;
    lid.rotation.z = state.lidRot;
    lid.rotation.x = state.lidTilt;
    renderer.render(scene, cam);
  };
  loop();
  el.classList.add("is-3d");
}

let ok = false;
try { const t = document.createElement("canvas"); ok = !!(t.getContext("webgl2") || t.getContext("webgl")); } catch (e) {}
if (ok) {
  window.Arshad3D = { hero, snap };
  window.dispatchEvent(new Event("arshad3d"));
}
