// Turns ../story.js and ../town.js into files Roblox can use. Run: node tools/generate.mjs
import fs from 'node:fs';
import * as story from '../../story.js';
import * as town from '../../town.js';
const out = new URL('../src/', import.meta.url);
const KEY = /^[A-Za-z_]\w*$/, WORDS = new Set('and break do else elseif end false for function if in local nil not or repeat return then true until while'.split(' '));
function lua(v, d = 0) {
  const t = '\t'.repeat(d + 1), e = '\t'.repeat(d);
  if (typeof v === 'string') return JSON.stringify(v); if (typeof v !== 'object') return String(v);
  if (Array.isArray(v)) return v.every(x => typeof x !== 'object') ? `{ ${v.map(x => lua(x)).join(', ')} }` : `{\n${v.map(x => t + lua(x, d + 1)).join(',\n')},\n${e}}`;
  const list = Object.entries(v); if (!list.length) return '{}';
  return `{\n${list.map(([k, x]) => `${t}${KEY.test(k) && !WORDS.has(k) ? k : `["${k}"]`} = ${lua(x, d + 1)}`).join(',\n')},\n${e}}`;
}
const { CAST, CLUES, ENDINGS, TALKS, SCENES, PROPS, START } = story;
fs.writeFileSync(new URL('shared/Story.luau', out), `--!strict\n-- Made from story.js by tools/generate.mjs. Change the story there, then run it again.\nlocal Story: any = ${lua({ START, CAST, PROPS, CLUES, ENDINGS, SCENES, TALKS })}\n\nreturn Story\n`);

const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const frame = (p, deg = 0) => { const a = deg * Math.PI / 180, c = +Math.cos(a).toFixed(6), s = +Math.sin(a).toFixed(6); return { CFrame: { position: p, orientation: [[c, 0, s], [0, 1, 0], [-s, 0, c]] } }; };
const part = (cls, name, p, size, r, color, more = {}, kids = []) => ({ className: cls, name, properties: { Anchored: true, Size: size.map(x => Math.max(0.05, x)), CFrame: frame(p, r), Color: rgb(color), TopSurface: 'Smooth', BottomSurface: 'Smooth', ...more }, children: kids });
const folders = {};
for (const p of town.PARTS) { const f = p.far ? 'Hills' : { window: 'Windows', lamp: 'Lamps', face: 'ClockFaces', bell: 'Bell', deep: 'DrownedLights', deepown: 'DrownedLights' }[p.m] || 'Blocks'; const small = Math.min(...p.d) < 0.35 && f === 'Blocks' && p.p[1] < 1; (folders[f] ||= []).push(part(p.k === 'w' ? 'WedgePart' : 'Part', p.m || 'Block', p.p, p.d, p.r, p.c, { CanCollide: !small && f !== 'DrownedLights', Material: 'SmoothPlastic', ...(p.far ? { CastShadow: false } : {}) })); }
for (const [x, y, z] of town.LAMPS) (folders.LampLights ||= []).push(part('Part', 'Light', [x, y, z], [0.2, 0.2, 0.2], 0, '#ffd873', { Transparency: 1, CanCollide: false }, [{ className: 'PointLight', name: 'PointLight', properties: { Range: 34, Brightness: 1.4, Color: rgb('#ffc766'), Enabled: false } }]));
const label = (text, col, bg) => [{ className: 'SurfaceGui', name: 'Face', properties: { Face: 'Back', SizingMode: 'PixelsPerStud', PixelsPerStud: 40, LightInfluence: 0.6 }, children: [{ className: 'TextLabel', name: 'Text', properties: { Size: { UDim2: [[1, 0], [1, 0]] }, BackgroundColor3: rgb(bg), BorderSizePixel: 0, TextColor3: rgb(col), Text: text, TextScaled: true, Font: 'FredokaOne' } }] }];
folders.Signs = town.SIGNS.filter(s => s.d[0] >= 1).map(s => part('Part', s.t, s.p, [s.d[0], s.d[1], 0.1], s.r, s.bg, { CanCollide: false }, label(s.t, s.c, s.bg)));
folders.ClockText = [[0, 5.4, 0], [5.4, 0, 90], [0, -5.4, 180], [-5.4, 0, 270]].map(([x, z, r]) => part('Part', 'Clock', [x, 36, z], [7.4, 3.4, 0.1], r, '#fff8df', { CanCollide: false }, label('4:40', '#2f3a44', '#fff8df')));
const W = town.WATER; folders.Water = [part('Part', 'Water', [0, W.y - 0.5, W.z], [W.w, 1, W.d], 0, '#4fa3ad', { CanCollide: false, Transparency: 0.08, Material: 'Glass', CastShadow: false })];
folders.Edges = town.WALLS.filter(b => b.some(v => Math.abs(v) >= 400)).map(b => part('Part', 'Edge', [(b[0] + b[2]) / 2, 20, (b[1] + b[3]) / 2], [b[2] - b[0], 60, b[3] - b[1]], 0, '#ffffff', { Transparency: 1, CanCollide: true, CastShadow: false }));
const [sx, sz] = SCENES[START].spawn; folders.Spawn = [part('SpawnLocation', 'SpawnLocation', [sx, 0.3, sz], [6, 0.1, 6], 270, '#565d66', { Transparency: 1, CanCollide: false, Neutral: true, Duration: 0 })];
fs.writeFileSync(new URL('workspace/Town.model.json', out), JSON.stringify({ className: 'Model', children: Object.entries(folders).map(([name, children]) => ({ className: 'Folder', name, children })) }));
console.log(Object.entries(folders).map(([k, v]) => `${k} ${v.length}`).join(', '));
