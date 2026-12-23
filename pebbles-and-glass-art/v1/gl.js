/* One set of glass beads for the whole page.
   Curtain > planter > spilled on the table > mandala > curtain again, driven by scroll. */
import * as T from '../vendor/three.module.min.js';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const FLOWERS = { pink: '#ff4fae', red: '#ee1f45', blue: '#1fa6ee', cream: '#fff0c4', coral: '#ff6a4d', lilac: '#b48cff' };
const GREENS = ['#04573f', '#067a58', '#0a8f6c', '#046a63', '#0b5e3a', '#1c9a5a'];

/* repeatable randomness so every visit shows the same, checked arrangement */
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function makeRenderer(canvas) {
  const r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 760 ? 1.75 : 2));
  r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.12;
  return r;
}
function makeEnv(renderer) {
  const s = new T.Scene();
  const panel = (c, k, w, h, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new T.Mesh(new T.SphereGeometry(12, 24, 16), new T.MeshBasicMaterial({ color: '#28324a', side: T.BackSide })));
  panel('#ffffff', 9, 3, 5, -6, 4, 5); panel('#ffffff', 7, 1.2, 6, -2.4, 4, 7.5); panel('#fff1d8', 6, 4, 2, 5, 7, 3);
  panel('#7fd7ff', 4, 2, 5, 8, 0, 2); panel('#d9a8ff', 4, 4, 2, 2, -6, 5); panel('#ffffff', 5, 6, 2, 0, 8, -4);
  panel('#0a1c1a', 1, 5, 5, 5, -2, 7); panel('#0b1420', 1, 5, 4, -6, -4, 4);
  const p = new T.PMREMGenerator(renderer), t = p.fromScene(s, 0.012).texture; p.dispose(); return t;
}
const glass = (o = {}) => new T.MeshPhysicalMaterial(Object.assign({ color: '#fff', metalness: .5, roughness: .06, flatShading: true, iridescence: .85, iridescenceIOR: 1.6, iridescenceThicknessRange: [180, 420], clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.5 }, o));

function flowerGeo(petals = 5, cup = .34, wide = .37) {
  const nu = 6, nv = 8, pos = [], col = [], idx = [];
  for (let p = 0; p < petals; p++) {
    const a = p / petals * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), b = pos.length / 3;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const v = j / nv, u = i / nu * 2 - 1;
      const w = wide * Math.pow(Math.sin(Math.PI * Math.min(.94, .06 + v * .84)), .7);
      const notch = v > .8 ? (1 - Math.abs(u)) * (v - .8) * .55 : 0;
      const r = .08 + v * .92 - notch - (v > .7 ? u * u * (v - .7) * .5 : 0), l = u * w;
      const z = cup * v * v + .13 * u * u * v - .05 * Math.cos(u * 6) * v + p * .004;
      pos.push(r * ca - l * sa, r * sa + l * ca, z);
      const k = .5 + .5 * Math.pow(v, .7), e = Math.pow(v, 3) * .5;
      col.push(k + e, k + e, k + e);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = b + j * (nu + 1) + i; idx.push(q, q + 1, q + nu + 1, q + 1, q + nu + 2, q + nu + 1); }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const petalMat = (c = '#fff') => new T.MeshPhysicalMaterial({ color: c, vertexColors: true, side: T.DoubleSide, roughness: .2, metalness: 0, iridescence: .7, iridescenceIOR: 1.5, clearcoat: 1, clearcoatRoughness: .1, envMapIntensity: 1 });

function lights(s) {
  s.add(new T.HemisphereLight('#ffffff', '#6d5b98', 1.15));
  const k = new T.DirectionalLight('#fff4e0', 3); k.position.set(-3, 5, 6); s.add(k);
  const b = new T.DirectionalLight('#b9e6ff', 1.6); b.position.set(4, 1, -4); s.add(b); return k;
}
function softDot() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.45, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c);
}


/* backlit glass: light from behind comes through the middle of each bead */
const GLOW = { value: .4 };
function lit(m) { m.onBeforeCompile = s => { s.uniforms.uGlow = GLOW; s.fragmentShader = 'uniform float uGlow;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * uGlow * (.35 + pow(abs(dot(normal, normalize(vViewPosition))), 2.));'); }; return m; }

/* ---------- sky: one sun, five times of day ---------- */
const SKY = [
  { top: '#06170f', bot: '#1f4a35', sun: '#f7dfa8', halo: '#6d5426', r: .37, x: 0, y: -.02, e: 1 },
  { top: '#0a281c', bot: '#3f6244', sun: '#f6dda6', halo: '#d9a552', r: .35, x: 0, y: .03, e: 0 },
  { top: '#0a231b', bot: '#6b4a24', sun: '#e9b461', halo: '#c98a45', r: .33, x: 0, y: -.02, e: 0 },
  { top: '#04100b', bot: '#0c2a1e', sun: '#ffdf9f', halo: '#d59b4a', r: .4, x: 0, y: 0, e: 1 },
  { top: '#0a281c', bot: '#8a5d2b', sun: '#f7dfa8', halo: '#e0aa5a', r: .4, x: 0, y: -.12, e: 0 },
  /* product page: morning, noon, dusk */
  { top: '#7fa08c', bot: '#f0d7a4', sun: '#fff6da', halo: '#ffe2a8', r: .37, x: 0, y: 0, e: 0 },
  { top: '#5f9283', bot: '#e8e2b8', sun: '#fffbe9', halo: '#fff0c4', r: .35, x: 0, y: 0, e: 0 },
  { top: '#0f3527', bot: '#c9843d', sun: '#ffca7a', halo: '#e79a4d', r: .33, x: 0, y: 0, e: 0 }
].map(s => ({ ...s, top: new T.Color(s.top), bot: new T.Color(s.bot), sun: new T.Color(s.sun), halo: new T.Color(s.halo) }));
function sky(canvas, base = 0) {
  const r = new T.WebGLRenderer({ canvas, antialias: false }); r.setPixelRatio(1); r.outputColorSpace = T.LinearSRGBColorSpace;
  const u = { a: { value: 1 }, t: { value: 0 }, top: { value: new T.Color() }, bot: { value: new T.Color() }, sun: { value: new T.Color() }, halo: { value: new T.Color() }, s: { value: new T.Vector3() }, e: { value: 0 } };
  const m = new T.ShaderMaterial({ uniforms: u, depthTest: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `
    varying vec2 v;uniform float a,t,e;uniform vec3 top,bot,sun,halo,s;
    float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec2 p=(v-.5)*vec2(a,1.)-s.xy;float d=length(p),an=atan(p.y,p.x);
      vec3 c=mix(bot,top,smoothstep(-.05,1.,v.y+.06*sin(v.x*3.+t*.12)));
      float ray=n(vec2(an*5.+t*.05,t*.07))*.6+n(vec2(an*13.-t*.06,3.))*.4;
      float g=exp(-max(d-s.z,0.)*mix(3.2,5.5,e));
      c=mix(c,halo,g*mix(.62,.35+.75*ray,e));
      c+=halo*pow(ray,3.)*smoothstep(1.3,.2,d)*mix(.16,.3,e);
      float disc=smoothstep(.003,-.003,d-s.z);
      c=mix(c,mix(sun,halo,.55*smoothstep(-s.z*.2,-s.z,p.y)),disc*(1.-e));
      c+=sun*e*exp(-abs(d-s.z)*38.)*1.1;
      c+=(h(gl_FragCoord.xy+fract(t))-.5)*.022;gl_FragColor=vec4(c,1.);}` });
  const sc = new T.Scene(), cam = new T.Camera(), q = new T.Mesh(new T.PlaneGeometry(2, 2), m); q.frustumCulled = false; sc.add(q);
  const srgb = c => c.clone().convertLinearToSRGB(), K = SKY.map(k => ({ top: srgb(k.top), bot: srgb(k.bot), sun: srgb(k.sun), halo: srgb(k.halo) }));
  return { size(w, h) { r.setSize(Math.ceil(w * .6), Math.ceil(h * .6), false); u.a.value = w / h; }, draw(p, t, pos) { const i = Math.min(3, Math.floor(p)), f = p - i, A = K[base + i], B = K[Math.min(7, base + i + 1)]; ['top', 'bot', 'sun', 'halo'].forEach(k => u[k].value.copy(A[k]).lerp(B[k], f)); const a = pos[i], b = pos[i + 1], L = (x, y) => x + (y - x) * f; u.s.value.set(L(a.x, b.x), L(a.y, b.y), L(a.r, b.r)); u.e.value = L(SKY[base + i].e, SKY[Math.min(7, base + i + 1)].e); u.t.value = t; r.render(sc, cam); } };
}

const PALS = { Gold: ['#e2a42f', '#fff6e2', '#ffd83f', '#b8741c'], Emerald: ['#12b07a', '#eafff5', '#8bf0c0', '#0b7e64'], Lagoon: ['#1f9fe0', '#ffffff', '#7fe8ee', '#3a62e0'], Orchid: ['#ff4b9f', '#fff0f7', '#ffb46b', '#9a50f0'] };
/* dots of the mandala, inside out: [radius, angle, size, palette index] */
function dots() {
  const D = [], TAU = 6.28318, dot = (r, a, s, c) => D.push([r, a, s, c]), ring = (r, k, s, c, o = 0) => { for (let i = 0; i < k; i++) dot(r, (i + o) / k * TAU, s, c); };
  ring(.2, 24, .02, 0); ring(.245, 32, .015, 1);
  const fan = (r0, len, off, big, J) => { for (let i = 0; i < 16; i++) { const a = (i + off) / 16 * TAU; dot(r0, a, big, 0); for (let f = -3; f <= 3; f++) for (let j = 1; j <= J; j++) { const t = j / J, d = len * (1 - Math.abs(f) * .13) * t, b = f * .34 * (1 + t * .55), X = r0 + big * .7 + Math.cos(b) * d, Y = Math.sin(b) * d; dot(Math.hypot(X, Y), a + Math.atan2(Y, X), (.0065 + t * t * .0135) * (len / .16), f % 2 ? 1 : f ? 2 : 0); } } };
  fan(.3, .16, 0, .023, 4); ring(.365, 16, .014, 3, .5); ring(.41, 16, .018, 2, .5); ring(.46, 16, .023, 0, .5); ring(.525, 72, .0105, 1);
  fan(.58, .215, .5, .032, 5); ring(.61, 16, .026, 3); ring(.67, 16, .02, 2); ring(.72, 16, .016, 1); ring(.765, 16, .023, 0); ring(.815, 16, .014, 2); ring(.875, 96, .013, 0); ring(.92, 48, .018, 1);
  return D;
}

/* ================================================= stage */
/* solo: only the planter, sized to its own canvas, with a sun you can move through the day */
export function stage({ sky: skyCanvas, beads: canvas, solo = false }) {
  const R = rng(11), renderer = makeRenderer(canvas), scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 1, 60), CZ = 5 / Math.tan(15 * Math.PI / 180);
  cam.position.z = CZ; scene.environment = makeEnv(renderer); const key = lights(scene);
  const S = sky(skyCanvas, solo ? 5 : 0), M = new T.Object3D(), col = new T.Color(), q = new T.Quaternion(), q2 = new T.Quaternion(), up = new T.Vector3(0, 1, 0), zed = new T.Vector3(0, 0, 1), out = new T.Vector3();
  const PER = 36, STR = 50, N = PER * STR;
  let W = 17, vw = 1440, vh = 900, small = false, P = [];      /* P: where the hero object of each scene sits, in world units */

  /* ---------- the beads ---------- */
  const bm = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), lit(glass({ metalness: .38 })), N); bm.frustumCulled = false; bm.instanceMatrix.setUsage(T.DynamicDrawUsage); scene.add(bm);
  const B = [], strands = [];
  const jewel = () => { const r = R(); return r < .62 ? GREENS[R() * GREENS.length | 0] : r < .72 ? '#2d6cff' : r < .81 ? '#9a6bff' : r < .9 ? '#9bd23a' : r < .96 ? '#ff4fae' : '#ffb627'; };
  for (let s = 0; s < STR; s++) { let d = .1; const pat = R() * 3 | 0; strands.push({ a: 0, v: 0, b: 0, bv: 0, ph: R() * 6.28, jit: R(), d: [] }); for (let j = 0; j < PER; j++) { const k = pat === 0 ? [.165, .1, .165, .07][j % 4] : pat === 1 ? [.18, .08, .13][j % 3] : [.14, .14, .2, .08][j % 4], sz = k * (.94 + R() * .12); d += sz; B.push({ s, j, d, sz, c0: new T.Color(k < .11 ? ['#ffd27a', '#bff3df', '#d9c4ff'][s % 3] : jewel()), rx: R() * 6, ry: R() * 6, w: R() }); d += sz + .012; } }

  /* ---------- the planter: rope physics as in the real thing ---------- */
  const pl = new T.Group(), spin = new T.Group(); pl.add(spin); scene.add(pl);
  const clay = new T.MeshStandardMaterial({ color: '#c8683f', roughness: .8, envMapIntensity: .6 }), clayGoal = clay.color.clone();
  const prof = [[0, -.78], [.36, -.78], [.385, -.75], [.5, -.17], [.51, -.15], [.585, -.15], [.6, -.12], [.6, .06], [.58, .08], [.52, .08], [.5, 0], [0, -.04]].map(p => new T.Vector2(p[0], p[1]));
  spin.add(new T.Mesh(new T.LatheGeometry(prof, 56), clay));
  const moss = new T.InstancedMesh(new T.TorusGeometry(.075, .0075, 4, 10, 4), new T.MeshStandardMaterial({ roughness: .9, envMapIntensity: .6 }), 420);
  for (let i = 0; i < 420; i++) { const a = R() * 6.283, r = Math.sqrt(R()) * .56; M.position.set(Math.cos(a) * r, .1 + (.3 - r * .42) * R(), Math.sin(a) * r); M.rotation.set(R() * 6, R() * 6, R() * 6); M.scale.setScalar(.6 + R() * .8); M.updateMatrix(); moss.setMatrixAt(i, M.matrix); moss.setColorAt(i, col.set(['#a9bd2f', '#7f9a22', '#c9d24a', '#5d7a1e'][R() * 4 | 0])); } spin.add(moss);
  const L = 52, chain = new T.InstancedMesh(new T.TorusGeometry(.043, .0115, 8, 18), new T.MeshStandardMaterial({ color: '#dfe3ea', metalness: 1, roughness: .2 }), L * 3);
  for (let c = 0; c < 3; c++) { const a = c / 3 * 6.283 + .55, A = new T.Vector3(Math.cos(a) * .6, .04, Math.sin(a) * .6), E = new T.Vector3(0, 4.35, 0), D = E.clone().sub(A).normalize(); for (let i = 0; i < L; i++) { M.position.lerpVectors(A, E, i / (L - 1)); q.setFromUnitVectors(up, D); q2.setFromAxisAngle(up, i % 2 ? Math.PI / 2 : 0); M.quaternion.copy(q).multiply(q2); M.scale.set(.8, 1.32, 1); M.updateMatrix(); chain.setMatrixAt(c * L + i, M.matrix); } } chain.frustumCulled = false; spin.add(chain);
  const GAP = .122, ropes = [], pb = [], blooms = [];
  for (let s = 0; s < 13; s++) { const a = s / 13 * 6.283 + (R() - .5) * .25, n = 9 + Math.floor(R() * 5) + (s % 3 === 0 ? 11 : s % 3 === 1 ? 6 : 1), Q = []; for (let i = 0; i < n; i++) { const r = i === 0 ? .4 : i === 1 ? .56 : .69, y = i === 0 ? .2 : i === 1 ? .17 : .1 - (i - 2) * GAP, x = Math.cos(a) * r, z = Math.sin(a) * r; Q.push({ x, y, z, px: x, py: y, pz: z, r }); } ropes.push({ a, P: Q }); }
  ropes.forEach((s, si) => s.P.forEach((p, i) => { const t = i / s.P.length; for (let k = 0; k < 2; k++) { const an = R() * 6.283, o = k ? .075 : .03; pb.push({ p, ox: Math.cos(an) * o, oz: Math.sin(an) * o, oy: (R() - .5) * .05, s: (.088 - t * .022) * (.86 + R() * .3) }); } if (i > 1 && (i + si * 2) % 7 === 3) blooms.push({ p, s: .18 + R() * .05, t: R() * 6, k: (R() - .5) * .7 }); }));
  for (let i = 0; i < 46; i++) { const a = R() * 6.283, r = .36 + R() * .26; pb.push({ fix: [Math.cos(a) * r, .13 + (.62 - r) * .75 * R() + .03, Math.sin(a) * r], s: .06 + R() * .035 }); }
  [[.9, .36, .3], [2.1, .3, .34], [3.4, .34, .3], [4.9, .36, .32], [5.8, .28, .3], [1.6, .05, .5]].forEach(b => blooms.push({ fix: [Math.cos(b[0]) * b[1], b[2], Math.sin(b[0]) * b[1]], s: .24, t: R() * 6, k: -.9 }));
  pb.forEach(b => b.c = new T.Color(R() < .05 ? '#2d6cff' : R() < .06 ? '#9bd23a' : GREENS[R() * GREENS.length | 0]));

  /* who goes where: shuffled, so beads arrive from everywhere */
  const deck = [...Array(N).keys()]; for (let i = N - 1; i > 0; i--) { const j = R() * (i + 1) | 0;[deck[i], deck[j]] = [deck[j], deck[i]]; }
  pb.forEach((b, i) => B[deck[i]].pl = b);
  const D = dots(); D.forEach((d, i) => { if (i < N) B[deck[N - 1 - i]].dot = d; });
  B.forEach(b => { const a = R() * 6.283, r = .62 + Math.pow(R(), .8) * 3.6; b.tab = [Math.cos(a) * r * 1.7, Math.sin(a) * r, .05 + R() * .075]; b.c2 = new T.Color(['#2fcf9a', '#b48cff', '#7fd7ff', '#fff2dc', '#c6ee5a', '#ff79bd', '#ffb347', '#0a8f6c'][R() * 8 | 0]); });

  /* flowers travel too */
  const F = blooms.length, fm = new T.InstancedMesh(flowerGeo(), petalMat(), F), cm = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), glass({ metalness: .1 }), F); fm.frustumCulled = cm.frustumCulled = false; scene.add(fm, cm);
  const now = new T.Color(FLOWERS.pink), goal = now.clone();
  blooms.forEach((b, i) => { b.host = B[(i * 11 + 3) % STR * PER + PER - 2 - (i * 7) % 23]; b.sh = .86 + R() * .28; b.tab = [(R() - .5) * 9, (R() - .5) * 4.6]; b.hc = new T.Color(['#ff4fae', '#ffe9b0', '#b48cff', '#ff6a4d'][i % 4]); });

  /* sparkles */
  const star = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.translate(64, 64); const g = x.createRadialGradient(0, 0, 0, 0, 0, 26); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(-64, -64, 128, 128); x.fillStyle = '#fff'; for (let k = 0; k < 2; k++) { x.beginPath(); x.moveTo(0, -62); x.quadraticCurveTo(2, -2, 5, 0); x.quadraticCurveTo(2, 2, 0, 62); x.quadraticCurveTo(-2, 2, -5, 0); x.quadraticCurveTo(-2, -2, 0, -62); x.fill(); x.rotate(Math.PI / 2); } return new T.CanvasTexture(c); })();
  const G = 34, gl = new T.InstancedMesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: star, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false }), G); gl.frustumCulled = false; scene.add(gl); const spark = [...Array(G)].map(() => ({ i: R() * N | 0, t: R(), v: .35 + R() * .5 }));

  /* mandala disc */
  const disc = new T.Group(), dm = new T.Mesh(new T.CylinderGeometry(1, .985, .05, 128), new T.MeshPhysicalMaterial({ color: '#0a070d', roughness: .42, metalness: .1, clearcoat: .5, envMapIntensity: .35 })); dm.rotation.x = Math.PI / 2; dm.position.z = -.03; disc.add(dm);
  const boss = new T.Mesh(new T.SphereGeometry(.165, 48, 24), new T.MeshPhysicalMaterial({ color: '#08060a', roughness: .08, clearcoat: 1 })); boss.scale.z = .35; disc.add(boss); scene.add(disc);

  /* ---------- bouquet ---------- */
  const root = new T.Group(); scene.add(root);
  const bead = new T.IcosahedronGeometry(1, 1), five = flowerGeo(5, .4, .38), cupG = flowerGeo(6, 1.05, .4), wire = new T.MeshStandardMaterial({ color: '#3f8f5b', metalness: .5, roughness: .35 }), rod = new T.CylinderGeometry(.011, .011, .6, 6);
  const potMat = new T.MeshPhysicalMaterial({ color: '#7f96f0', metalness: .25, roughness: .3, clearcoat: .7 });
  const pot = new T.Mesh(new T.LatheGeometry([[0, -.86], [.42, -.86], [.44, -.84], [.575, -.02], [.605, 0], [.605, .035], [.575, .05], [.55, .03], [.53, -.08], [0, -.1]].map(p => new T.Vector2(p[0], p[1])), 64), potMat); root.add(pot);
  const fill = new T.InstancedMesh(bead, glass({ metalness: .15 }), 130);
  for (let i = 0; i < 130; i++) { const a = R() * 6.283, r = Math.sqrt(R()) * .5; M.position.set(Math.cos(a) * r, -.06 + R() * .08, Math.sin(a) * r); M.rotation.set(R() * 6, R() * 6, 0); M.scale.setScalar(.04 + R() * .025); M.updateMatrix(); fill.setMatrixAt(i, M.matrix); fill.setColorAt(i, col.set(['#2fbf8f', '#b48cff', '#7fd7ff', '#ffffff', '#9bd23a'][R() * 5 | 0])); } root.add(fill);
  const sh = new T.Mesh(new T.PlaneGeometry(3, 1.1), new T.MeshBasicMaterial({ map: softDot(), color: '#12041f', transparent: true, opacity: .5, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = -.87; root.add(sh);

  /* seats run centre first, so three stems already look like a bunch */
  const seats = [[0, 0, 1.5], [.36, .5, 1.28], [.36, 2.7, 1.32], [.36, 4.6, 1.22], [.6, 1.6, 1.02], [.6, 3.6, 1.06], [.6, 5.6, 1.0], [.72, .1, .82], [.72, 2.2, .8], [.72, 4.1, .84], [.5, 3.1, 1.52], [.5, 6.1, 1.5]];
  const stems = [];
  function build(type, color) {
    const g = new T.Group(), head = new T.Group(), c = FLOWERS[color] || FLOWERS.pink, add = (geo, mat, x, y, z, s) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); if (s.length) m.scale.set(...s); else m.scale.setScalar(s); m.rotation.set(R() * 3, R() * 6, 0); head.add(m); return m; };
    const gl = glass({ color: c, metalness: .12 }), gr = glass({ color: '#0a8f6c' });
    if (type === 'bloom' || type === 'tulip') { const f = new T.Mesh(type === 'bloom' ? five : cupG, petalMat(c)); f.rotation.x = -Math.PI / 2 + (type === 'bloom' ? .75 : .12); f.scale.setScalar(type === 'bloom' ? .36 : .27); head.add(f); add(bead, glass({ color: type === 'bloom' ? '#ffd34d' : c }), 0, .06, .05, .06); if (type === 'bloom') for (let i = 0; i < 5; i++) add(bead, glass({ color: '#ffe9a0' }), Math.cos(i * 1.257) * .07, .06 + Math.sin(i) * .01, .05 + Math.sin(i * 1.257) * .06, .03); }
    if (type === 'berry') for (let i = 0; i < 28; i++) { const y = 1 - i / 27 * 2, r = Math.sqrt(1 - y * y), a = i * 2.4; add(bead, gl, Math.cos(a) * r * .135, y * .19 + .08, Math.sin(a) * r * .135, .056); }
    if (type === 'spray' || type === 'fern') { const w = new T.Mesh(rod, wire); w.position.y = .06; head.add(w); }
    if (type === 'spray') for (let i = 0; i < 11; i++) { const a = i * 2.4, r = i ? .055 + i * .006 : 0; const m = add(bead, i % 4 === 3 ? gr : gl, Math.cos(a) * r, .36 - i * .052, Math.sin(a) * r, [.045, .078, .045]); m.rotation.set(Math.sin(a) * .5, 0, -Math.cos(a) * .5); }
    if (type === 'fern') for (let i = 0; i < 15; i++) { const s = i % 3 - 1, k = i / 3 | 0, y = .36 - k * .1 + (s ? 0 : .05), r = .035 + k * .02; add(bead, gr, s * r, y, s ? 0 : .02, s ? [.05, .07, .035] : .034); }
    g.add(head); g.userData.head = head; return g;
  }
  function place(o) {
    const [r, a, len] = o.seat, tilt = r * .85, base = new T.Vector3(Math.cos(a) * r * .5, -.05, Math.sin(a) * r * .5), tip = new T.Vector3(Math.cos(a) * r * 1.35, len - tilt * .1, Math.sin(a) * r * 1.35), mid = new T.Vector3(base.x * 1.1, len * .55, base.z * 1.1);
    const cur = new T.QuadraticBezierCurve3(base, mid, tip), tube = new T.Mesh(new T.TubeGeometry(cur, 14, .016, 6), wire); o.g.add(tube);
    [.42, .66].forEach((t, i) => { const p = cur.getPoint(t), m = new T.Mesh(bead, o.leaf); m.position.set(p.x + (i ? .05 : -.05), p.y, p.z + .03); m.scale.set(.05, .1, .035); m.rotation.z = i ? -.8 : .8; o.g.add(m); });
    const h = o.g.userData.head; h.position.copy(tip); h.scale.setScalar(1.42); h.rotation.set(Math.sin(a) * tilt * .8, 0, -Math.cos(a) * tilt * .8);
  }

  const pc = new T.Color('#7f96f0'); let bth = .2;

  /* ---------- layout ---------- */
  function size() {
    vw = solo ? canvas.clientWidth : innerWidth; vh = canvas.clientHeight || innerHeight; renderer.setSize(vw, vh, false); cam.aspect = vw / vh; cam.updateProjectionMatrix(); solo ? S.size(skyCanvas.clientWidth, skyCanvas.clientHeight) : S.size(vw, vh); W = 10 * vw / vh; small = !solo && vw < 821;
    const per = Math.ceil(W * 1.06 / .37), lay = Math.max(1, Math.floor(STR / per)), cnt = lay > 1 ? per : STR;
    strands.forEach((s, i) => { const l = Math.min(lay - 1, Math.floor(i / cnt)), k = i - l * cnt; s.hide = lay > 1 && i >= lay * cnt; s.x = ((k + .5 + (l % 2) * .5) / cnt - .5) * W * 1.05; s.z = -l * .75 + (s.jit - .5) * .35; });
    P = small ? [{ x: 0, y: 0 }, { x: 0, y: 2.55, s: 1.28 }, { x: 0, y: 1.2, s: 1.12 }, { x: 0, y: 2.35, s: Math.min(2.05, W * .43) }, { x: 0, y: 0 }]
      : [{ x: 0, y: 0 }, { x: W * .035, y: 1.3, s: 2.05 }, { x: W * .012, y: -.95, s: 2.05 }, { x: -W * .22, y: -.25, s: Math.min(3.75, W * .235) }, { x: 0, y: 0 }];
    S.pos = [{ x: 0, y: small ? .06 : .0, r: small ? .27 : .4 }, { x: P[1].x / 10, y: (P[1].y - (small ? .9 : 1.5)) / 10, r: small ? .2 : .36 }, { x: P[2].x / 10, y: (P[2].y + (small ? .9 : 1.5)) / 10, r: small ? .2 : .34 }, { x: P[3].x / 10, y: P[3].y / 10, r: P[3].s / 10 * 1.012 }, { x: 0, y: -.02, r: small ? .27 : .42 }];
  }
  const DAY = [['#ffe6c4', 1.1], ['#fff4e0', 1.16], ['#ffb27d', .98]].map(d => [new T.Color(d[0]), d[1]]);
  let day = .2, dayGoal = .2; const sunPos = {};
  const place1 = () => { if (solo) P[1] = { x: 0, y: 1.05, s: Math.min(1.95, W * .285) }; };
  size(); place1(); if (solo) new ResizeObserver(() => { size(); place1(); if (still) frame(1); }).observe(canvas); else addEventListener('resize', () => { size(); if (still) frame(1); });

  /* ---------- motion ---------- */
  let p = solo ? 1 : 0, goalP = p, intro = still || solo ? 1 : 0, th = -.35, vth = 0, sway = 0, vs = 0, time = 0, drag = false, lx = 0, mth = 0, live = true, pal = 'Gold', palC = PALS.Gold.map(c => new T.Color(c)), palG = palC.map(c => c.clone());
  const ptr = { x: 99, y: 99, vx: 0, on: false, t: 0 };
  addEventListener('pointermove', e => { const bx = solo ? canvas.getBoundingClientRect() : { left: 0, top: 0 }, x = ((e.clientX - bx.left) / vw - .5) * W, y = (.5 - (e.clientY - bx.top) / vh) * 10, t = performance.now(), d = Math.max(8, t - ptr.t) / 1000; if (ptr.on) ptr.vx = T.MathUtils.clamp((x - ptr.x) / d, -30, 30); ptr.x = x; ptr.y = y; ptr.t = t; ptr.on = true; if (drag) { const dx = e.clientX - lx; vth = T.MathUtils.clamp(dx * -.3, -5, 5); bth += dx * .009; mth += dx * .004; lx = e.clientX; } }, { passive: true });
  addEventListener('pointerup', () => { drag = false; }); addEventListener('pointercancel', () => { drag = false; ptr.on = false; ptr.x = 99; });
  document.addEventListener('pointerleave', () => { ptr.x = 99; ptr.on = false; });
  const potR = y => y > .1 ? 0 : y > -.16 ? .6 : y > -.78 ? .5 - (-.16 - y) * .2 : 0;
  function ropeStep(h) {
    vth += ((drag ? 0 : .12) - vth) * h * (drag ? 6 : 1.1); th += vth * h; vs += (-sway * 9 - vs * 1.1) * h; sway += vs * h;
    const wind = Math.sin(time * .8) * .35 + Math.sin(time * 1.9) * .2, o = P[1], mx = (ptr.x - o.x) / o.s, my = (ptr.y - o.y) / o.s, mv = ptr.vx / o.s;
    if (Math.abs(p - 1) < .4 && ptr.on && Math.abs(mx) < 1.1 && my < .6 && my > -2.6 && !drag) vs += mv * .0016;
    for (const s of ropes) {
      const Q = s.P, c = Math.cos(s.a + th), n = Math.sin(s.a + th);
      for (let i = 0; i < Q.length; i++) { const b = Q[i]; if (i < 2) { b.x = c * b.r + sway * 4; b.z = n * b.r; b.y = i ? .17 : .2; continue; } let ax = wind * .5, az = Math.cos(time + s.a * 3) * .18; const dx = b.x - mx, dy = b.y - my, d = dx * dx + dy * dy; if (d < .3) { const f = 1 - d / .3; ax += mv * f * 8; az -= f * Math.min(4, Math.abs(mv) * 3); } const vx = (b.x - b.px) * .985, vy = (b.y - b.py) * .985, vz = (b.z - b.pz) * .985; b.px = b.x; b.py = b.y; b.pz = b.z; b.x += vx + ax * h * h; b.y += vy - 9 * h * h; b.z += vz + az * h * h; }
      for (let k = 0; k < 7; k++) for (let i = 2; i < Q.length; i++) { const a = Q[i - 1], b = Q[i], dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-5, f = (d - GAP) / d; if (i === 2) { b.x -= dx * f; b.y -= dy * f; b.z -= dz * f; } else { const g = f * .5; a.x += dx * g; a.y += dy * g; a.z += dz * g; b.x -= dx * g; b.y -= dy * g; b.z -= dz * g; } }
      for (let i = 2; i < Q.length; i++) { const b = Q[i], m = potR(b.y) + (b.y > -.8 ? .1 : 0), x = b.x - sway * 4, r = Math.hypot(x, b.z) || 1e-4; if (m > .1 && r < m) { b.x = x / r * m + sway * 4; b.z = b.z / r * m; } }
    }
  }
  const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x), back = x => { x = x < 0 ? 0 : x > 1 ? 1 : x; return 1 - Math.pow(1 - x, 3) * Math.cos(x * 5); };
  /* how far each strand is pulled up in the hero, so the curtain opens around the words */
  const lift = (s, k) => { const u = Math.abs(s.x) / (W / 2); if (k === 0) { const open = small ? 1.1 + Math.pow(Math.max(0, (u - .4) / .6), 1.5) * 1.7 + (u > .94 ? 3.6 * s.jit : 0) : 1.15 + Math.pow(u, 3.1) * 8.6; return 10.4 - open - s.jit * .9; } if (k === 1) return 10.4 - (u > .86 && !small ? 1 + (u - .86) * 40 * (.6 + s.jit * .4) : -.6); return s.jit * .5 - .4; };
  const A = new T.Vector3(), C = new T.Vector3(), ca = new T.Color(), cb = new T.Color(); let sa = 0;
  function at(b, k, v, c) {   /* position, size and color of a bead in scene k */
    const s = strands[b.s];
    if (k === 0 || k === 4) {
      let up0 = k === 4 ? lift(s, 4) : lift(s, 0) + (lift(s, 1) - lift(s, 0)) * hang; if (k === 0) up0 += (1 - back(intro * 1.5 - s.jit * .5)) * 11;
      const d = b.d, y = 5.35 - d + up0, f = Math.max(0, d - up0) / 10; const bump = Math.exp(-Math.pow((y - s.by) / 1.5, 2)) * s.b;
      v.set(s.x + s.a * Math.pow(f, 1.3) * 3 + bump + Math.sin(time * .7 + s.ph + f * 2) * .11 * f, y, s.z + Math.abs(bump) * .5); c.copy(b.c0); return s.hide ? 0 : b.sz * (small ? .86 : 1);
    }
    const o = P[k];
    if (k === 1) { const e = b.pl; if (!e) return -1; if (e.p) v.set(e.p.x + e.ox, e.p.y + e.oy, e.p.z + e.oz); else { const ct = Math.cos(th), st = Math.sin(th), g = e.fix; v.set(g[0] * ct - g[2] * st + sway * 4, g[1], g[0] * st + g[2] * ct); } v.multiplyScalar(o.s); v.x += o.x; v.y += o.y; c.copy(e.c); return e.s * o.s; }
    if (k === 2) { const g = b.tab, z = g[1]; v.set(o.x + g[0] * o.s * .62, o.y - .84 * o.s - z * .2 * o.s * .62, z * .55); c.copy(b.c2); return g[2] * o.s * .8; }
    const e = b.dot; if (!e) return 0; const an = e[1] + mth; v.set(o.x + Math.cos(an) * e[0] * o.s, o.y + Math.sin(an) * e[0] * o.s, .06); c.copy(palC[e[3]]); return e[2] * o.s * 1.22;
  }
  let hang = 0, painted = 0;
  function frame(dt) {
    time += dt; if (intro < 1) intro = Math.min(1, intro + dt * .52); p += (goalP - p) * (still ? 1 : Math.min(1, dt * 5.5)); if (Math.abs(goalP - p) < .0004) p = goalP;
    now.lerp(goal, Math.min(1, dt * 5)); palC.forEach((c, i) => c.lerp(palG[i], Math.min(1, dt * 4)));
    const i0 = Math.min(3, Math.floor(p)), f = p - i0; hang = i0 === 0 ? ease(f * 1.3) : 1;
    for (const s of strands) { const dx = s.x - ptr.x, near = Math.exp(-dx * dx / .5), want = ptr.on && !still ? Math.sign(dx || 1) * near * .62 : 0; if (near > .05) s.by = ptr.y; if (s.by === undefined) s.by = 0; s.bv += ((want - s.b) * 60 - s.bv * 9) * dt; s.b += s.bv * dt; s.v += (Math.sin(time * .5 + s.x * .4) * .1 - s.a * 7 - s.v * .9 + near * T.MathUtils.clamp(ptr.vx, -12, 12) * .55) * dt; s.a += s.v * dt; }
    ptr.vx *= .88;
    const wp = Math.max(0, 1 - Math.abs(p - 1)), wb = Math.max(0, 1 - Math.abs(p - 2)), wm = Math.max(0, 1 - Math.abs(p - 3));
    if (wp > .02 || !painted) { const n = still ? 1 : Math.min(3, Math.max(1, Math.round(dt * 60))); for (let i = 0; i < n; i++) ropeStep(1 / 60); }
    mth += still || drag ? 0 : dt * .03;
    GLOW.value = .34 + wm * .1;

    /* beads */
    for (let i = 0; i < N; i++) {
      const b = B[i]; let sA = at(b, i0, A, ca); let size = sA;
      if (f > 0) {
        let sB = at(b, i0 + 1, C, cb); if (sB < 0) { sB = at(b, 0, C, cb); }        /* beads not needed for the planter stay in the curtain */
        if (sA < 0) { sA = at(b, 0, A, ca); }
        const order = i0 === 2 && b.dot ? b.dot[0] : b.w, t = ease(f * 1.9 - order * .9), arc = Math.sin(t * Math.PI);
        size = sA + (sB - sA) * t; A.lerp(C, t); const sw = arc * (1.1 + b.w * 1.6), an = b.w * 19 + t * 4; A.x += Math.cos(an) * sw; A.y += Math.sin(an) * sw * .7; A.z += arc * (b.w * 5 - 1); ca.lerp(cb, t);
      } else if (sA < 0) size = solo ? 0 : at(b, 0, A, ca);
      M.position.copy(A); const fl = 1 - wm; M.rotation.set((b.rx + A.x * .5) * fl, (b.ry + time * .1 + A.y * .4) * fl, 0); M.scale.setScalar(Math.max(.0001, size)); M.scale.z *= 1 - wm * .4; M.updateMatrix(); bm.setMatrixAt(i, M.matrix); bm.setColorAt(i, ca); b.X = A.x; b.Y = A.y; b.Z = A.z; b.S = size;
    }
    /* flowers */
    const ct = Math.cos(th), st = Math.sin(th), o = P[1];
    blooms.forEach((b, i) => {
      const h = b.host, fromCurtain = p <= 1 || p > 3; let sz = 0; 
      const plant = () => { if (b.p) A.set(b.p.x, b.p.y, b.p.z); else { const g = b.fix; A.set(g[0] * ct - g[2] * st + sway * 4, g[1], g[0] * st + g[2] * ct); } out.set(A.x - sway * 4, 0, A.z).normalize(); if (b.fix) out.y = 1.1; else out.y = b.k * .5; out.normalize(); if (!b.fix) A.addScaledVector(out, .1); A.multiplyScalar(o.s); A.x += o.x; A.y += o.y; return b.s * o.s; };
      const table = () => { A.set(P[2].x + b.tab[0] * P[2].s * .5, P[2].y - .8 * P[2].s - b.tab[1] * .11 * P[2].s, b.tab[1] * .5 + .1); out.set(.2, .75, .7).normalize(); return .16 * P[2].s; };
      const cur = k => { at(h, k, A, ca); out.set(0, 0, 1); A.z += .2; return .34 * (small ? .8 : 1) * (strands[h.s].hide ? 0 : 1); };
      ca.copy(b.hc);
      let s0, f2 = ease(f * 1.5 - .25); const pA = C, oA = new T.Vector3();
      const get = k => { const r = k === 1 ? plant() : k === 2 ? table() : k === 3 ? (table(), 0) : cur(k); return r; };
      s0 = get(i0); pA.copy(A); oA.copy(out); sz = s0; if (f > 0) { const s1 = get(i0 + 1); pA.lerp(A, f2); oA.lerp(out, f2).normalize(); sz = s0 + (s1 - s0) * f2; pA.y += Math.sin(f2 * Math.PI) * 1.2; pA.z += Math.sin(f2 * Math.PI) * 2; }
      M.position.copy(pA); M.quaternion.setFromUnitVectors(zed, oA); q.setFromAxisAngle(zed, b.t + f2 * 5); M.quaternion.multiply(q); M.scale.setScalar(Math.max(.0001, sz)); M.updateMatrix(); fm.setMatrixAt(i, M.matrix);
      cb.copy(b.hc).lerp(now, Math.min(1, wp * 1.4)); fm.setColorAt(i, col.copy(cb).multiplyScalar(b.sh)); M.position.addScaledVector(oA, sz * .14); M.scale.setScalar(Math.max(.0001, sz * .17)); M.updateMatrix(); cm.setMatrixAt(i, M.matrix); cm.setColorAt(i, col.copy(cb).multiplyScalar(.55));
    });
    /* planter hardware comes down on its chain */
    const kp = ease((wp - .25) / .6); pl.visible = kp > .001; pl.position.set(o.x + sway * 4 * o.s, o.y + (1 - kp) * 9, 0); pl.scale.setScalar(o.s); spin.rotation.y = -th;
    /* bouquet */
    const kb = ease((wb - .3) / .6), ob = P[2]; root.visible = kb > .001; root.position.set(ob.x, ob.y - (1 - kb) * 5, .4); root.scale.setScalar(ob.s * (.6 + kb * .4)); if (!still && !drag) bth += dt * .22; root.rotation.y = bth; potMat.color.lerp(pc, Math.min(1, dt * 6));
    if (kb > 0) stems.forEach((s, i) => { s.k = Math.min(1, s.k + dt * 2.2); const e = 1 - Math.pow(1 - s.k, 3); s.g.position.y = (1 - e) * 1.5; s.g.scale.setScalar(Math.max(.001, e * (1 + Math.sin(s.k * Math.PI) * .12))); s.g.rotation.z = still ? 0 : Math.sin(time * 1.1 + i) * .012; });
    /* disc slides across the sun */
    const km = ease((wm - .12) / .7), od = P[3]; disc.visible = km > .001; disc.position.set(od.x + (1 - km) * (small ? 0 : W * .8), od.y + (1 - km) * (small ? 9 : 3), -.02); disc.scale.setScalar(od.s);
    /* sparkles */
    spark.forEach((g, i) => { g.t += dt * g.v; if (g.t > 1) { g.t = 0; g.i = R() * N | 0; } const b = B[g.i], s = Math.pow(Math.sin(g.t * Math.PI), 6) * Math.min(1, b.S * 7) * (still ? 0 : 1); M.position.set(b.X - b.S * .3, b.Y + b.S * .35, b.Z + b.S + .05); M.rotation.set(0, 0, g.t * .6); M.scale.setScalar(Math.max(.0001, s * (.7 + g.v))); M.updateMatrix(); gl.setMatrixAt(i, M.matrix); });
    [bm, fm, cm, gl].forEach(m => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
    cam.position.x += ((still || !ptr.on ? 0 : ptr.x / W * .7) - cam.position.x) * Math.min(1, dt * 2); cam.position.y += ((still || !ptr.on ? 0 : ptr.y * .03) - cam.position.y) * Math.min(1, dt * 2); cam.lookAt(0, 0, 0);
    clay.color.lerp(clayGoal, Math.min(1, dt * 5));
    if (solo) {   /* sunrise, noon and dusk are the first three skies */
      day += (dayGoal - day) * (still ? 1 : Math.min(1, dt * 6)); const a = skyCanvas.clientWidth / skyCanvas.clientHeight, sp = day * 2, i = Math.min(1, Math.floor(sp)), f1 = sp - i;
      sunPos.x = (day - .5) * a * .74; sunPos.y = -.2 + Math.sin(day * Math.PI) * .4; sunPos.r = .17 - Math.sin(day * Math.PI) * .03;
      key.color.copy(DAY[i][0]).lerp(DAY[i + 1][0], f1); renderer.toneMappingExposure = DAY[i][1] + (DAY[i + 1][1] - DAY[i][1]) * f1; key.position.set((day - .5) * 9, 2 + Math.sin(day * Math.PI) * 4, 6);
      GLOW.value = .3 + .22 * Math.max(0, 1 - Math.abs(sunPos.x) * 3); S.draw(sp, time, [sunPos, sunPos, sunPos, sunPos, sunPos]);
    } else S.draw(p, time, S.pos);
    renderer.render(scene, cam); painted++;
  }
  for (let i = 0; i < 200; i++) { time += 1 / 60; ropeStep(1 / 60); }
  let last = 0, id = 0, slow = 16, seen = 0; const tick = t => { id = 0; if (!live || document.hidden) return; const dt = Math.max(.001, Math.min(.05, (t - last) / 1000)); last = t; frame(dt);
    /* slower device: trade sharpness for smooth motion */
    slow = slow * .95 + dt * 50; if (++seen > 60 && slow > 26 && renderer.getPixelRatio() > .9) { renderer.setPixelRatio(Math.max(.9, renderer.getPixelRatio() * .78)); renderer.setSize(vw, vh, false); seen = 0; slow = 16; } id = requestAnimationFrame(tick); }, kick = () => { if (!id && live && !still) { last = performance.now(); id = requestAnimationFrame(tick); } };
  document.addEventListener('visibilitychange', kick); frame(.016); kick();
  const refresh = () => { if (still) frame(1); };
  const drop = o => { root.remove(o.g); };
  return {
    progress(v) { goalP = Math.max(0, Math.min(4, v)); refresh(); }, live(v) { if (v !== live) { live = v; kick(); } }, grab(x) { drag = true; lx = x; }, get p() { return p; }, skip(n) { for (let i = 0; i < n; i++) frame(.08); },
    color(k) { goal.set(FLOWERS[k]); vth -= 1.8; refresh(); }, palette(k) { palG = PALS[k].map(c => new T.Color(c)); refresh(); },
    clay(c) { clayGoal.set(c); refresh(); }, day(v) { dayGoal = v; refresh(); },
    max: seats.length, add(type, color) { const used = stems.map(s => s.seat), seat = seats.find(s => !used.includes(s)); if (!seat) return false; const o = { g: build(type, color), seat, k: still ? 1 : 0, leaf: glass({ color: '#0a8f6c' }) }; place(o); root.add(o.g); stems.push(o); refresh(); return true; },
    remove(i) { const o = stems.splice(i, 1)[0]; if (o) drop(o); refresh(); }, clear() { stems.splice(0).forEach(drop); refresh(); }, pot(c) { pc.set(c); refresh(); },
    shot() {   /* photograph the bouquet on its own for the cart */
      const hide = [bm, fm, cm, gl, pl, disc], was = hide.map(m => m.visible); hide.forEach(m => m.visible = false); root.visible = true; stems.forEach(s => { s.k = 1; s.g.position.y = 0; s.g.scale.setScalar(1); }); potMat.color.copy(pc); const o = P[2]; root.position.set(0, -.6, 0); root.scale.setScalar(2.6); const cx = cam.position.clone(); cam.position.set(0, 0, CZ); cam.lookAt(0, 0, 0); renderer.render(scene, cam);
      const c = document.createElement('canvas'), k = canvas.height * .84; c.width = c.height = 240; const g = c.getContext('2d'); g.drawImage(canvas, canvas.width / 2 - k / 2, canvas.height / 2 - k / 2, k, k, 0, 0, 240, 240); hide.forEach((m, i) => m.visible = was[i]); cam.position.copy(cx); frame(.0001); return c.toDataURL('image/webp', .85);
    }
  };
}
