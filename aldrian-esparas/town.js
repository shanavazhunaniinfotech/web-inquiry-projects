// The town, described as plain blocks. 1 unit = 1 Roblox stud.
// The browser draws these with three.js. The Roblox version builds the very same blocks as Parts.
// k: 'b' box or 'w' wedge (tall side at +z). p = centre, d = size, r = turn in degrees. m = special material.

export const BLOCKERS = []; // things over head height that would hide the player
const over = (x, z, w, d, y0, y1) => BLOCKERS.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2, y0, y1]);
const P = [], WALLS = [], FLOORS = [], SIGNS = [], LAMPS = [];
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const box = (x, y, z, w, h, d, c, o = {}) => { P.push({ k: 'b', p: [x, y, z], d: [w, h, d], c, r: 0, ...o }); };
const wedge = (x, y, z, w, h, d, c, r = 0) => { P.push({ k: 'w', p: [x, y, z], d: [w, h, d], c, r }); };
const wall = (x, z, w, d) => WALLS.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2]);
const floor = (x, z, w, d, y) => FLOORS.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2, y]);

const C = { grass: '#7fb069', grass2: '#74a55f', road: '#565d66', path: '#d9c9a5', line: '#f3ead2', trunk: '#7a5238', stone: '#b9b4a7', dark: '#2f3a44', white: '#f7f3e8', wood: '#a9774d', wood2: '#8d5f3b' };

// Turns local positions (front of the building = +z) into world positions.
function placer(cx, cz, turn) {
  const a = turn * Math.PI / 180, s = Math.sin(a), c = Math.cos(a);
  const at = (x, z) => [cx + x * c + z * s, cz - x * s + z * c];
  const flip = turn % 180 !== 0;
  return {
    box(x, y, z, w, h, d, col, o) { const [X, Z] = at(x, z); flip ? box(X, y, Z, d, h, w, col, o) : box(X, y, Z, w, h, d, col, o); },
    wedge(x, y, z, w, h, d, col, r = 0) { const [X, Z] = at(x, z); wedge(X, y, Z, w, h, d, col, r + turn); },
    wall(x, z, w, d) { const [X, Z] = at(x, z); flip ? wall(X, Z, d, w) : wall(X, Z, w, d); },
    floor(x, z, w, d, y) { const [X, Z] = at(x, z); flip ? floor(X, Z, d, w, y) : floor(X, Z, w, d, y); },
    sign(t, x, y, z, w, h, col, bg) { const [X, Z] = at(x, z); SIGNS.push({ t, p: [X, y, Z], d: [w, h], r: turn, c: col, bg }); },
  };
}

function win(q, x, y, z, w, h) {
  q.box(x, y, z, w + 0.8, h + 0.8, 0.3, C.white);
  q.box(x, y, z + 0.1, w, h, 0.3, '#5b7f95', { m: 'window' });
  q.box(x, y, z + 0.22, 0.25, h, 0.2, C.white);
  q.box(x, y - h / 2 - 0.6, z + 0.4, w + 1.4, 0.4, 0.9, C.white);
}

function house(cx, cz, turn, wallC, roofC, doorC, o = {}) {
  const q = placer(cx, cz, turn), w = o.w || 28, d = 20, h = 17;
  q.box(0, 0.5, 0, w + 1, 1, d + 1, C.stone);
  q.box(0, h / 2 + 0.5, 0, w, h, d, wallC);
  for (const s of [-1, 1]) q.box(s * (w / 2), h / 2 + 0.5, d / 2, 1, h, 1, C.white);
  q.box(0, 9.4, d / 2, w, 0.5, 0.6, C.white);
  q.wedge(0, h + 5, d / 4 + 0.8, w + 3, 9, d / 2 + 1.6, roofC, 180);
  q.wedge(0, h + 5, -d / 4 - 0.8, w + 3, 9, d / 2 + 1.6, roofC, 0);
  q.box(w / 2 - 5, h + 9, -3, 3.4, 9, 3.4, '#a65a45'); q.box(w / 2 - 5, h + 13.6, -3, 4, 0.8, 4, C.dark);
  // door and porch
  q.box(0, 4.6, d / 2 + 0.1, 6, 8.4, 0.4, C.white); q.box(0, 4.4, d / 2 + 0.3, 4.6, 7.6, 0.4, doorC); q.box(1.6, 4.4, d / 2 + 0.6, 0.4, 0.4, 0.3, '#f2b52b');
  q.box(0, 0.4, d / 2 + 3.4, 14, 0.8, 6.4, C.wood); q.floor(0, d / 2 + 3.4, 14, 6.4, 0.8);
  q.box(0, 0.2, d / 2 + 7.4, 7, 0.4, 1.8, C.stone); q.floor(0, d / 2 + 7.4, 7, 1.8, 0.4);
  for (const s of [-1, 1]) { q.box(s * 6.4, 5, d / 2 + 6, 0.8, 8.6, 0.8, C.white); q.wall(s * 6.4, d / 2 + 6, 1, 1); }
  q.box(0, 9.6, d / 2 + 3.4, 15, 0.8, 7.4, roofC);
  q.box(3.8, 7.4, d / 2 + 0.6, 0.8, 1.2, 0.8, '#ffd873', { m: 'lamp' });
  for (const s of [-1, 1]) { win(q, s * (w / 2 - 4.4), 5.4, d / 2, 4.4, 4.6); win(q, s * (w / 2 - 6), 13.4, d / 2, 4.4, 4.2); }
  win(q, 0, 13.4, d / 2, 3.6, 4.2);
  for (const s of [-1, 1]) q.box(s * (w / 2 - 4.4), 1.4, d / 2 + 1.6, 6, 1.8, 2.2, '#5c8f52');
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) q.box(s * (w / 2 - 4.4) - 2.2 + i * 1.5, 2.6, d / 2 + 1.6 + (i % 2) * 0.7, 0.8, 0.8, 0.8, ['#f2b52b', '#e2614a', '#ffffff', '#c06bb0'][i]);
  q.wall(0, 0, w + 1, d + 1);
  // garden fence and gate
  if (o.fence !== false) {
    const fz = d / 2 + 16;
    for (const s of [-1, 1]) {
      const len = w / 2 - 1; q.box(s * (4.5 + len / 2), 2.1, fz, len, 0.4, 0.3, C.white); q.box(s * (4.5 + len / 2), 1.1, fz, len, 0.4, 0.3, C.white);
      for (let i = 0; i <= len; i += 1.8) q.box(s * (4.5 + i), 1.5, fz, 0.8, 3, 0.5, C.white);
      q.wall(s * (4.5 + len / 2), fz, len, 1);
    }
    q.box(0, 0.06, d / 2 + 12, 5, 0.12, 9, C.path);
    q.box(6.6, 1.8, fz + 1.4, 0.5, 3.6, 0.5, C.wood2); q.box(6.6, 4, fz + 1.4, 1.3, 1.3, 2, doorC);
  }
}

function tree(x, z, s = 1, kind = 0) {
  const g = ['#4f8a4b', '#5d9b52', '#3f7a52', '#d98a3a'][kind];
  if (kind === 2) { box(x, 2 * s, z, 1.6 * s, 4 * s, 1.6 * s, C.trunk); for (let i = 0; i < 4; i++) box(x, (5 + i * 3.4) * s, z, (9 - i * 2.1) * s, 3.4 * s, (9 - i * 2.1) * s, i % 2 ? '#478559' : g); }
  else { box(x, 4 * s, z, 1.8 * s, 8 * s, 1.8 * s, C.trunk); box(x, 11 * s, z, 9.5 * s, 7 * s, 9.5 * s, g); box(x + s, 15.6 * s, z - s, 6.4 * s, 4 * s, 6.4 * s, kind === 3 ? '#e39d4d' : '#6bab5e'); box(x - 3.6 * s, 9.6 * s, z + 3 * s, 5 * s, 4.4 * s, 5 * s, kind === 3 ? '#c97a30' : '#457f45'); }
  wall(x, z, 2 * s, 2 * s); over(x, z, 12 * s, 12 * s, (kind === 2 ? 3 : 7) * s, 18 * s);
}
function lamp(x, z) { box(x, 0.6, z, 1.6, 1.2, 1.6, C.dark); box(x, 7, z, 0.6, 12, 0.6, C.dark); box(x, 13.6, z, 1.8, 2, 1.8, '#ffd873', { m: 'lamp' }); box(x, 14.9, z, 2.6, 0.6, 2.6, C.dark); wall(x, z, 1.4, 1.4); LAMPS.push([x, 13, z]); }
function bench(x, z, turn) { const q = placer(x, z, turn); q.box(0, 1.6, 0, 7, 0.4, 2.2, C.wood); q.box(0, 3.1, -1, 7, 1.5, 0.4, C.wood); for (const s of [-1, 1]) q.box(s * 2.8, 0.8, 0, 0.5, 1.6, 2, C.dark); q.wall(0, 0, 7, 2.2); }
function car(x, z, turn, c) { const q = placer(x, z, turn); q.box(0, 2.1, 0, 6.4, 2.2, 13, c); q.box(0, 4.1, -0.6, 5.6, 2, 7, '#3b5566'); q.box(0, 5.3, -0.6, 5.8, 0.5, 6.6, c); for (const s of [-1, 1]) { for (const e of [-1, 1]) q.box(s * 2.9, 1.1, e * 4, 1, 2.2, 2.2, '#22272c'); q.box(s * 2.2, 2.4, 6.5, 1.2, 0.7, 0.3, '#fff3c4'); q.box(s * 2.2, 2.4, -6.5, 1.2, 0.7, 0.3, '#d2453a'); } q.wall(0, 0, 6.6, 13.2); }

// ---- ground, roads, water edge
box(0, -4, -48, 360, 8, 264, C.grass);
for (let i = 0; i < 46; i++) { const x = -150 + rnd() * 300, z = -120 + rnd() * 195; box(x, 0.02 + i * 0.0004, z, 8 + rnd() * 12, 0.05, 6 + rnd() * 10, C.grass2); }
box(0, -1.4, 85.4, 360, 2, 4, '#dcc892'); box(0, -2.6, 88.6, 360, 2, 4, '#c9b27c');
box(0, 0.1, 0, 360, 0.2, 16, C.road); box(-60, 0.1, 18, 14, 0.21, 128, C.road); box(0, 0.1, -60, 14, 0.21, 130, C.road);
for (let x = -170; x <= 170; x += 10) if (Math.abs(x) > 32 && Math.abs(x + 60) > 9) box(x, 0.22, 0, 5, 0.05, 0.6, C.line);
for (let z = -110; z <= -36; z += 10) box(0, 0.22, z, 0.6, 0.05, 5, C.line);
for (const s of [-1, 1]) { box(0, 0.2, s * 10, 360, 0.4, 4, '#cfc7b6'); }
for (let i = -3; i <= 3; i++) { box(-34, 0.24, i * 2.1, 5, 0.06, 1.2, C.line); box(34, 0.24, i * 2.1, 5, 0.06, 1.2, C.line); }
// ---- square and clock tower
box(0, 0.24, 0, 58, 0.48, 58, '#d8cbb0'); floor(0, 0, 58, 58, 0.48);
for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if ((i + j) % 2) box(i * 8, 0.5, j * 8, 7.4, 0.06, 7.4, '#cbbb9b');
box(0, 1, 0, 15, 1.2, 15, C.stone); box(0, 2, 0, 12.6, 1, 12.6, '#a9a294');
box(0, 16, 0, 9, 28, 9, '#c8694f'); for (const a of [-1, 1]) for (const b of [-1, 1]) box(a * 4.5, 16, b * 4.5, 1.2, 28, 1.2, C.white);
box(0, 13, 0, 10, 0.8, 10, C.white); box(0, 30.4, 0, 11.4, 1, 11.4, C.white);
box(0, 36, 0, 10, 10.4, 10, C.white); box(0, 41.8, 0, 12, 1.2, 12, C.dark);
for (let i = 0; i < 5; i++) box(0, 43.4 + i * 2, 0, 9.6 - i * 2, 2, 9.6 - i * 2, '#3d6f78'); box(0, 54, 0, 0.5, 4, 0.5, '#f2b52b');
for (const [x, z, r] of [[0, 5.1, 0], [5.1, 0, 90], [0, -5.1, 180], [-5.1, 0, 270]]) box(x, 36, z, r % 180 ? 0.3 : 8, 8, r % 180 ? 8 : 0.3, '#fff8df', { m: 'face', r: 0 });
box(0, 6, 4.7, 4, 7, 0.4, C.dark); wall(0, 0, 15, 15);
for (const [x, z] of [[-24, -24], [24, -24], [-24, 24], [24, 24]]) { box(x, 1.2, z, 7, 2.2, 7, C.stone); box(x, 2.6, z, 6, 0.8, 6, '#5c8f52'); for (let i = 0; i < 6; i++) box(x - 2 + (i % 3) * 2, 3.5, z - 1 + Math.floor(i / 3) * 2, 1, 1.2, 1, ['#e2614a', '#f2b52b', '#ffffff'][i % 3]); wall(x, z, 7, 7); }
bench(-14, -23, 0); bench(14, -23, 0); bench(23, 12, 270);
// notice board
box(-17, 4.2, 19, 8, 5.4, 0.6, C.wood2); box(-17, 4.2, 18.65, 7.2, 4.6, 0.3, '#caa46f'); for (const s of [-1, 1]) box(-17 + s * 4, 3.4, 19, 0.7, 6.8, 0.7, C.wood2); wedge(-17, 7.7, 18.2, 9.4, 1.2, 1.8, '#3d6f78'); wedge(-17, 7.7, 20, 9.4, 1.2, 1.8, '#3d6f78', 180); wall(-17, 19, 8, 1.4);
SIGNS.push({ t: 'LIGHTS OUT 9:10 PM', p: [-18.6, 4.6, 18.4], d: [3.4, 2.6], r: 180, c: '#a2281c', bg: '#fffbe8' }, { t: 'BAKE SALE', p: [-14.8, 3.6, 18.4], d: [2.2, 1.6], r: 180, c: '#2f3a44', bg: '#f7d774' });

// ---- houses
house(-96, 34, 90, '#e9dcc0', '#59666f', '#2f74b8');
house(-96, -26, 90, '#d9a8a0', '#6b4a55', '#8d3b46');
house(-96, -86, 90, '#a9c4b0', '#54636b', '#c8694f');
house(-26, -62, 90, '#f0cf8e', '#7a5046', '#7d3a33', { w: 26 });
house(34, -100, 270, '#b5c7d6', '#4d5b68', '#7d3a33', { w: 26 });
house(142, -66, 270, '#e7b59a', '#5d5148', '#2f5d50');
house(142, 34, 270, '#cfd8b8', '#6b4a55', '#6e2f2c');
house(-24, 50, 0, '#f3e3cf', '#3d6f78', '#c8694f', { w: 24, fence: false });

// ---- moving day
{ const q = placer(-62, 56, 0); q.box(0, 5.6, -2, 8, 9, 14, C.white); q.box(0, 4, 7.6, 7.6, 5.6, 5.4, '#e2614a'); q.box(0, 5.4, 9.6, 6.6, 2.2, 1.8, '#3b5566'); q.box(0, 5.6, -2, 8.2, 1.4, 14.1, '#e2614a'); for (const s of [-1, 1]) for (const e of [-6, 6.6]) q.box(s * 3.6, 1.3, e, 1.2, 2.6, 2.6, '#22272c'); q.wall(0, 0.6, 8.4, 19.4); }
for (const [x, y, z, s] of [[-72, 1.3, 52, 2.6], [-75, 1.1, 53, 2.2], [-72.4, 3.5, 52.2, 1.8], [-71, 1, 48.4, 2]]) box(x, y, z, s, s, s, '#c99a5f');
box(-72, 2.62, 52, 0.6, 0.06, 2.62, '#e8d3a4'); wall(-73.4, 52.4, 6, 3.4);
// Toby's climbing frame
for (const a of [-1, 1]) for (const b of [-1, 1]) box(-90 + a * 3.4, 4, 68 + b * 3.4, 0.7, 8, 0.7, '#e2614a');
box(-90, 6, 68, 7.4, 0.6, 7.4, '#f2b52b'); box(-90, 8, 71.4, 7.4, 0.5, 0.5, '#e2614a'); wedge(-90, 3, 61.6, 3.4, 6, 6, '#3f8fb8'); wall(-90, 66, 7.6, 14);

// ---- school
{ const q = placer(78, -76, 0);
  q.box(0, 9.5, 0, 62, 18, 24, '#c8694f'); q.box(0, 1, 0, 63, 2, 25, C.stone); q.box(0, 19, 0, 64, 1.4, 26, C.white); q.box(0, 9.8, 12.1, 62, 0.8, 0.5, C.white);
  q.box(0, 13, 13, 18, 24, 4, '#b95c44'); q.wedge(0, 28, 12.6, 20, 6, 8, '#3d6f78', 180); q.wedge(0, 28, 5, 20, 6, 8, '#3d6f78'); q.box(0, 24, 7, 18, 3, 12, '#b95c44');
  q.box(0, 5.6, 15.1, 9, 9, 0.4, C.white); for (const s of [-1, 1]) { q.box(s * 2, 5.2, 15.3, 3.6, 8, 0.4, '#2f5d73'); q.box(s * 2, 6.6, 15.5, 2, 2.6, 0.3, '#5b7f95', { m: 'window' }); }
  for (let i = 0; i < 3; i++) { q.box(0, 0.3 + i * 0.4, 21 - i * 1.6, 16, 0.6 + i * 0.8, 1.7, '#d6cfbf'); q.floor(0, 21 - i * 1.6, 16, 1.7, 0.6 + i * 0.6); }
  q.box(0, 0.9, 16, 16, 1.8, 2.6, '#d6cfbf'); q.floor(0, 16, 16, 2.6, 1.8);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { win(q, s * (14 + i * 6.6), 5.6, 12, 4, 4.8); win(q, s * (14 + i * 6.6), 14.4, 12, 4, 4.8); }
  q.sign('DUNMERE SCHOOL', 0, 17.6, 15.2, 16, 3, '#ffffff', '#2f5d73');
  q.box(0, 29, 14.8, 0.1, 0.1, 0.1, C.white); q.wall(0, 0, 63, 25); q.wall(0, 13, 18, 4.4);
}
box(78, 0.06, -31, 10, 0.12, 40, C.path); bench(101, -46, 0); bench(56, -46, 0);
box(52, 10, -44, 0.6, 20, 0.6, C.white); box(55.6, 17.4, -44, 6.6, 4, 0.2, '#f2b52b');
box(122, 0.07, -72, 22, 0.14, 26, '#b9745c'); box(122, 6, -84, 0.6, 12, 0.6, C.dark); box(122, 12, -83.4, 7, 5, 0.4, C.white); box(122, 10.6, -82.4, 2.2, 0.3, 2, '#e2614a');
for (let i = 0; i < 9; i++) if (i < 3 || i > 5) { box(46 + i * 8, 1.6, -26, 7, 3, 2.4, '#5c8f52'); wall(46 + i * 8, -26, 7, 2.4); }

// ---- Pearl's diner. The counter opens towards the lake.
{ const q = placer(74, 20, 0);
  q.box(0, 0.4, 0, 36, 0.8, 18, C.stone); q.box(0, 7, -5, 34, 13, 8, '#f3e3cf'); q.box(-15, 7, 3, 4, 13, 10, '#f3e3cf'); q.box(15, 7, 3, 4, 13, 10, '#f3e3cf');
  q.box(0, 14.2, 0, 38, 1.6, 20, '#2a9d8f'); q.box(0, 15.6, 0, 36, 1.2, 18, C.white);
  q.box(0, 2.4, 13, 26.4, 3.6, 3, '#2a9d8f'); q.box(0, 4.4, 13, 27.6, 0.5, 4, C.white); for (let i = 0; i < 9; i++) q.box(-12 + i * 3, 2.4, 14.6, 1.2, 3.4, 0.2, C.white);
  q.box(0, 0.5, 10.6, 28, 1, 3, C.stone); q.floor(0, 10.6, 28, 3.4, 1);
  for (let i = 0; i < 12; i++) q.box(-16.5 + i * 3, 11.6, 13.4, 3, 0.6, 7.4, i % 2 ? '#e2614a' : C.white); for (const s of [-1, 1]) q.box(s * 17, 6, 16.4, 0.6, 11.4, 0.6, C.white);
  for (let i = 0; i < 5; i++) { q.box(-10 + i * 5, 1.4, 17, 0.6, 2.8, 0.6, C.dark); q.box(-10 + i * 5, 3, 17, 2.2, 0.6, 2.2, '#e2614a'); }
  q.box(-8, 8, -0.8, 7, 0.3, 1.4, C.wood); q.box(8, 8, -0.8, 7, 0.3, 1.4, C.wood); for (let i = 0; i < 5; i++) { q.box(-10.6 + i * 1.3, 8.8, -0.8, 0.8, 1.3, 0.8, ['#e2614a', '#f7f3e8', '#f2b52b', '#3f8fb8', '#f7f3e8'][i]); q.box(5.6 + i * 1.2, 8.7, -0.8, 0.6, 1.1, 0.6, '#d8a15c'); }
  q.box(0, 8.4, -0.9, 3.6, 2.8, 0.2, C.wood2); q.sign('1998', 0, 8.4, -0.75, 3, 2.2, '#4a3a2a', '#d9c39a');
  q.box(0, 12.6, 0, 20, 0.4, 2, '#ffd873', { m: 'lamp' });
  q.box(0, 19.4, 8.4, 20, 6.4, 0.8, C.dark); q.sign("PEARL'S", 0, 19.4, 8.95, 19, 5.6, '#ffd873', '#2f3a44'); q.sign("PEARL'S", 0, 7.6, -9.1, 0.1, 0.1, '#ffd873', '#2f3a44');
  for (const x of [-10, 0, 10]) win(placer(74, 20, 180), x, 7, 9, 6, 5);
  q.wall(0, 0, 37, 19); q.wall(0, 13, 28, 4); for (let i = 0; i < 5; i++) q.wall(-10 + i * 5, 17, 1.4, 1.4); LAMPS.push([74, 9, 34]);
}
box(74, 0.05, 47, 62, 0.1, 30, '#d8cbb0'); box(38, 0.05, 40, 16, 0.1, 6, C.path);
for (const [x, z, c] of [[56, 54, '#f2b52b'], [74, 58, '#e2614a'], [94, 57, '#3f8fb8']]) { box(x, 2.6, z, 6, 0.4, 6, C.white); box(x, 5, z, 0.4, 10, 0.4, C.white); box(x, 9.6, z, 10, 0.6, 10, c); box(x, 10.4, z, 6.6, 1, 6.6, c); for (const s of [-1, 1]) { box(x + s * 4.6, 1.4, z, 1.8, 0.4, 5, C.wood); box(x + s * 4.6, 0.7, z, 1, 1.4, 4, C.dark); } wall(x, z, 11, 6); over(x, z, 11, 11, 9, 12); }
over(74, 33.4, 40, 10, 11, 23); over(74, 20, 38, 20, 0, 16);

// ---- lake: pier, boats, spire, and the town underneath
box(6, 0.1, 40, 7, 0.14, 84, C.path);
for (let i = 0; i < 9; i++) box(6, 0.3, 81.5 + i * 2, 9, 0.5, 1.8, i % 2 ? C.wood : '#b38257');
for (let i = 0; i < 9; i++) box(6, 0.3, 99.5 + i * 2, 24, 0.5, 1.8, i % 2 ? C.wood : '#b38257');
floor(6, 98, 24, 36, 0.55);
for (const [x, z] of [[1.4, 84], [10.6, 84], [1.4, 94], [10.6, 94], [-6, 100], [18, 100], [-6, 116], [18, 116]]) { box(x, -5, z, 1.2, 16, 1.2, C.wood2); box(x, 3.2, z, 1.6, 0.4, 1.6, C.white); }
box(18, 5, 116, 0.5, 5, 0.5, C.dark); box(18, 7.6, 116, 1.4, 1.8, 1.4, '#ffd873', { m: 'lamp' }); LAMPS.push([17, 7, 115]);
{ const q = placer(30, 102, 90); q.box(0, -2, 0, 5, 1.6, 12, '#3f8fb8'); q.box(0, -1, 0, 4, 0.5, 10, C.wood); q.box(0, -0.5, 2, 4.4, 0.4, 1.4, C.wood2); }
{ const x = 14, z = 190; box(x, -4, z, 13, 26, 13, '#8f9a94'); box(x, 9.4, z, 14.4, 1, 14.4, '#a9b3ac'); for (const a of [-1, 1]) for (const b of [-1, 1]) box(x + a * 4.8, 14, z + b * 4.8, 2.4, 8.4, 2.4, '#8f9a94'); box(x, 13.6, z, 4, 4, 4, '#d9a441', { m: 'bell' }); box(x, 16.6, z, 1, 2, 1, C.dark); box(x, 18.8, z, 14.4, 1.2, 14.4, '#a9b3ac'); for (let i = 0; i < 8; i++) box(x, 20.8 + i * 3, z, 11.6 - i * 1.4, 3, 11.6 - i * 1.4, i % 2 ? '#4b6a66' : '#557873'); box(x, 46.5, z, 0.6, 6, 0.6, '#d9a441'); box(x, 47.4, z, 3, 0.6, 0.6, '#d9a441'); }
export const DEEP = [];
{ let n = 0; for (const z of [134, 154, 176, 200]) for (let i = 0; i < 6; i++) { if (n === 23) break; const x = -92 + i * 36 + (rnd() * 8 - 4) + (z === 154 ? 14 : 0); if (z > 170 && Math.abs(x - 14) < 17) { continue; } if (z === 134 && i === 3) continue; DEEP.push([x, z]); n++; }
  for (const z of [134, 154, 222]) for (const x of [-128, 128, -60, 60, 92]) if (DEEP.length < 23 && !DEEP.some(d => Math.hypot(d[0] - x, d[1] - z) < 24)) DEEP.push([x, z]);
  DEEP.push([22, 132]); // the twenty-fourth
  DEEP.forEach(([x, z], i) => { const own = i === DEEP.length - 1; box(x, -17, z, 15, 11, 12, own ? '#c9bda2' : '#7d8f8a'); wedge(x, -9, z - 3.4, 16, 5, 6.8, '#4b5f61'); wedge(x, -9, z + 3.4, 16, 5, 6.8, '#4b5f61', 180);
    const m = own ? 'deepown' : 'deep'; for (const s of [-1, 1]) { box(x + s * 4.4, -14.4, z - 6.1, 3.6, 4, 0.4, '#ffd873', { m }); box(x + s * 4, -7.3, z - 3.7, 3, 0.4, 3.4, '#ffd873', { m }); } if (own) box(x, -17, z - 6.2, 3, 7, 0.4, '#2f74b8'); }); }

// ---- greenery, lamps, cars, hills
for (const [x, z, s, k] of [[-118, 4, 1.2, 0], [-122, 56, 1.3, 2], [-76, -56, 1, 3], [-74, 6, 0.9, 1], [-40, 28, 0.9, 1], [-44, -30, 1, 0], [-20, -98, 1.3, 2], [18, -52, 1, 3], [36, -34, 0.9, 1], [112, -22, 1.2, 0], [116, 20, 1, 1], [112, 62, 1.2, 2], [34, 66, 1, 0], [-46, 74, 1.2, 0], [-14, 74, 1, 3], [-124, -56, 1.4, 2], [-120, -110, 1.2, 0], [60, -108, 1.2, 2], [98, -106, 1.4, 0], [126, -108, 1.1, 2], [148, -16, 1, 1], [144, 70, 1.3, 2], [36, 34, 0.8, 1], [-108, 76, 1.2, 0], [-138, 20, 1.5, 2], [-140, -30, 1.4, 0], [44, 14, 0.8, 3], [-46, 48, 0.8, 1]]) tree(x, z, s, k);
for (let i = 0; i < 46; i++) { const e = i % 3, t = rnd(); const [x, z] = e === 0 ? [-152 - rnd() * 24, -140 + t * 215] : e === 1 ? [158 + rnd() * 20, -140 + t * 215] : [-170 + t * 340, -128 - rnd() * 40]; if (Math.abs(z) > 14 && (e !== 2 || Math.abs(x) > 12)) tree(x, z, 1.2 + rnd() * 0.9, rnd() > 0.45 ? 2 : 0); }
for (const [x, z] of [[-50, 14], [-50, 50], [-50, -26], [-72, 14], [32, 14], [32, -14], [-32, -14], [-32, 14], [64, -14], [100, 13], [68, -40], [12, 56], [12, 78], [44, 56], [106, 46], [10, -46], [10, -86]]) lamp(x, z);
car(-54, -40, 0, '#3f8fb8'); car(110, 4, 90, '#f2b52b'); car(48, -4, 270, '#2a9d8f');
{ const q = placer(120, -20, 90); q.box(0, 5.4, 0, 8, 8, 24, '#f2b52b'); q.box(0, 7, 0, 8.2, 2.6, 20, '#3b5566'); q.box(0, 3.6, 0, 8.3, 0.5, 24.1, C.dark); for (const s of [-1, 1]) for (const e of [-7, 7]) q.box(s * 3.6, 1.4, e, 1.2, 2.8, 2.8, '#22272c'); q.wall(0, 0, 8.4, 24.4); }
for (const [x, z, w, h, d] of [[-240, -60, 90, 34, 220], [240, -60, 90, 30, 220], [-90, -240, 200, 46, 90], [110, -250, 220, 38, 90], [-230, 170, 90, 28, 240], [236, 180, 90, 34, 240], [0, 320, 420, 40, 80], [-120, 300, 160, 58, 60], [130, 305, 140, 52, 60]]) { box(x, h / 2 - 8, z, w, h, d, '#5f9468', { far: true }); box(x, h - 4, z, w * 0.66, h * 0.5, d * 0.66, '#6da173', { far: true }); }

WALLS.push([-400, -400, -146, 400], [150, -400, 400, 400], [-400, -400, 400, -118], [-400, 81.5, 1.8, 98.2], [10.2, 81.5, 400, 98.2], [-400, 98, -5.6, 400], [17.6, 98, 400, 400], [-400, 115.4, 400, 400]);
export { P as PARTS, WALLS, FLOORS, SIGNS, LAMPS };
export const WATER = { y: -2.3, z: 230, w: 700, d: 288 };
export function floorAt(x, z) { let y = 0; for (const f of FLOORS) if (x >= f[0] && x <= f[2] && z >= f[1] && z <= f[3] && f[4] > y) y = f[4]; return y; }
export function slide(x, z, r = 1.1) {
  for (let pass = 0; pass < 2; pass++) for (const b of WALLS) {
    const nx = Math.max(b[0], Math.min(x, b[2])), nz = Math.max(b[1], Math.min(z, b[3])); const dx = x - nx, dz = z - nz, d = Math.hypot(dx, dz);
    if (d >= r) continue;
    if (d > 1e-4) { x = nx + dx / d * r; z = nz + dz / d * r; continue; }
    const o = [[x - b[0], -1, 0], [b[2] - x, 1, 0], [z - b[1], 0, -1], [b[3] - z, 0, 1]].sort((p, q) => p[0] - q[0])[0];
    x += o[1] * (o[0] + r); z += o[2] * (o[0] + r);
  }
  return [x, z];
}
