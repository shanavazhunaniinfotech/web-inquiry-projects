import * as THREE from 'three';
/* The guide itself, modelled in centimetres. Swap this for the client's real product model later. */
export const ORANGE = 0xff5314;
export function buildGuide(accent = ORANGE) {
  const g = new THREE.Group();
  const s = new THREE.Shape();
  const L = 6, b = 1.45, f = 0.95, r = 0.55;               // half length, half width back, half width front
  s.moveTo(-b + r, -L); s.lineTo(b - r, -L); s.quadraticCurveTo(b, -L, b, -L + r);
  s.lineTo(f, L - f); s.absarc(0, L - f, f, 0, Math.PI, false); s.lineTo(-b, -L + r); s.quadraticCurveTo(-b, -L, -b + r, -L);
  const base = new THREE.ExtrudeGeometry(s, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.16, bevelSize: 0.16, bevelSegments: 6, curveSegments: 28 });
  base.rotateX(-Math.PI / 2);                               // nose now points to -z (down the road)
  const body = new THREE.Mesh(base, new THREE.MeshPhysicalMaterial({ color: 0x2a2d31, roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.5 }));
  body.position.y = 0.34; g.add(body);
  const pad = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.18, 10.2), new THREE.MeshPhysicalMaterial({ color: 0xbfd3da, roughness: 0.2, transmission: 0, transparent: true, opacity: 0.8 }));
  pad.position.y = 0.09; g.add(pad);
  const bs = new THREE.Shape(), w = 0.36, l = 5.1;
  bs.absarc(0, l - w, w, 0, Math.PI, false); bs.absarc(0, -l + w, w, Math.PI, Math.PI * 2, false);
  const bar = new THREE.ExtrudeGeometry(bs, { depth: 0.34, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 5, curveSegments: 20 });
  bar.rotateX(-Math.PI / 2);
  const line = new THREE.Mesh(bar, new THREE.MeshPhysicalMaterial({ color: accent, roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.2, emissive: accent, emissiveIntensity: 0.16 }));
  line.position.y = 0.9; g.add(line);
  g.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } });
  g.userData.line = line;
  return g;
}
