import { CAST, CLUES, ENDINGS, SCENES, PROPS } from '../story.js';
import { newGame, goal, peopleIn, talkFor, Conversation } from '../engine.js';
import { slide, floorAt } from '../town.js';
import { Stage, VIEWS, T, calm } from './stage.js';
import { Figure } from './town3d.js';
import { mountDial, clock } from './dial.js';
import { Atlas } from './atlas.js';

const $ = id => document.getElementById(id), body = document.body, root = document.documentElement, touch = matchMedia('(pointer: coarse)').matches, D = Math.PI / 180;
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('tpn2-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('tpn2-' + k, JSON.stringify(v)); } catch {} } };
await document.fonts.load('800 40px Gabarito').catch(() => {});
const tall = () => innerWidth < 860;
let stage, mode = 'home';
const HOME = { at: [0, 0, 44], yaw: 30, pitch: 31, span: 440 };
try { stage = new Stage($('view'), { view: HOME, shift: () => (mode === 'home' ? (tall() ? [0, 0.2] : [-0.13, 0.08]) : mode === 'make' ? [0, tall() ? 0.16 : 0.1] : mode === 'end' && !tall() ? [0.16, 0] : mode === 'map' && atlas.open ? (tall() ? [0, 0.2] : [-0.14, 0]) : [0, 0]) }); }
catch { body.classList.add('no3d'); $('play').disabled = true; $('dial').innerHTML = '<p>This device could not open the 3D town. The <a href="plan/index.html">game plan</a> has the full story.</p>'; throw new Error('WebGL is not available'); }
const town = stage.town; stage.spin = 0.16;
const dial = mountDial($('dial'), stage, { note: '9:10 PM: play to find out' });
const atlas = new Atlas(stage, $('atlas'), { known: () => endings().length > 0, go: p => { const o = { home: [-74, 34, 270], juno: [-74, -28, 270], square: [-8, 14, 200], school: [84, -46, 190], diner: [84, 46, 200], lake: [6, 92, 0] }[p.id]; me.place(...o); closeMap(); } });

// ---------- your character
const CHOICES = { skin: ['Skin', { '#f3cfae': 'light', '#d9a06f': 'tan', '#b07748': 'medium brown', '#7d4d32': 'brown', '#4f3022': 'dark brown' }], hair: ['Hair', { '#1b1416': 'black', '#4a2c1c': 'brown', '#a5562a': 'red', '#d8a03a': 'blond', '#5a7fb5': 'blue' }], shirt: ['Hoodie', { '#ff6f52': 'coral', '#ffc93c': 'yellow', '#2fb3a4': 'teal', '#2456ff': 'blue', '#f08bb4': 'pink', '#ffffff': 'white' }] };
const look = Object.assign(store.get('look', { skin: '#b07748', hair: '#1b1416', shirt: '#ffc93c', hairStyle: 'curly' }), { pants: '#3a4769', h: 0.98 });
$('looks').innerHTML = Object.entries(CHOICES).map(([k, [label, cols]]) => `<fieldset><legend>${label}</legend>${Object.entries(cols).map(([c, n]) => `<label class="dot" style="--c:${c}"><input type="radio" name="${k}" value="${c}" ${look[k] === c ? 'checked' : ''} aria-label="${n}"><i></i></label>`).join('')}</fieldset>`).join('') + `<fieldset><legend>Style</legend>${['short', 'curly', 'long', 'quiff'].map(s => `<label class="word"><input type="radio" name="hairStyle" value="${s}" ${look.hairStyle === s ? 'checked' : ''}><i>${s}</i></label>`).join('')}</fieldset>`;
$('looks').onchange = e => { look[e.target.name] = e.target.value; me.setLook(look); store.set('look', look); };
$('name').value = store.get('name', 'Sam');
const me = new Figure(look); town.scene.add(me.root); me.place(-69, 33, 90); town.setPeople(SCENES.sunday.people, CAST);

// ---------- sound
let ac, soundOn = store.get('sound', true);
const tone = (f, len, vol, type = 'sine', when = 0) => { if (!soundOn || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + when; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); };
const bell = (when = 0) => [[196, 0.16], [392.6, 0.09], [523, 0.05], [784, 0.03]].forEach(([f, v], i) => tone(f, 4 - i * 0.7, v, 'sine', when));
const paintSound = () => ($('sound').textContent = soundOn ? 'Sound on' : 'Sound off'); $('sound').onclick = () => { soundOn = !soundOn; store.set('sound', soundOn); paintSound(); }; paintSound();

// ---------- state
let S = null, checkpoint = null, talk = null, busy = true, near = null, typing = null, wideShot = false, walkTo = null, stick = null, yaw = 0, pitch = 40; const keys = new Set();
const endings = () => store.get('endings', []), copy = s => structuredClone(s), wait = ms => new Promise(r => setTimeout(r, calm ? Math.min(ms, 500) : ms));
const hourOf = sc => { const [h, m] = sc.time.match(/\d+/g).map(Number); return (h % 12) + (/PM/.test(sc.time) ? 12 : 0) + m / 60; };
const targetAt = id => (PROPS[id] ? PROPS[id].at : peopleIn(S)[id]);
const follow = () => ({ at: [me.root.position.x, me.root.position.y + 3, me.root.position.z], yaw, pitch, span: tall() ? 40 : 52 });
const dark = on => root.classList.toggle('dark', on);
function setMode(m) { mode = m; body.className = 'app ready ' + m; $('home').hidden = m !== 'home'; $('maker').hidden = m !== 'make'; $('hud').hidden = m !== 'walk'; $('ending').hidden = m !== 'end'; $('closeMap').hidden = m !== 'map'; town.marker.visible = m === 'walk'; stage.spin = m === 'home' ? 0.16 : 0; }
$('play').onclick = async () => { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); dial.stop(); town.setHour(16.66); dark(false); setMode('make'); await stage.fly({ at: [-70, 3.4, 33], yaw: 72, pitch: 8, span: tall() ? 17 : 22 }, 2.6); if (!touch) $('name').select(); };
$('maker').onsubmit = e => { e.preventDefault(); const n = $('name').value.trim().replace(/[<>]/g, '') || 'Sam'; store.set('name', n); S = newGame(n); arrive(true); };

function people() { town.setPeople(peopleIn(S), CAST); const late = S.scene === 'ninten'; for (const p of [me, ...Object.values(town.people)]) p.mood(late); }
async function arrive(spawn) {
  const sc = SCENES[S.scene]; busy = true; people(); if (spawn) { me.place(...sc.spawn); yaw = sc.spawn[2] + 180; pitch = 40; } const h = hourOf(sc); town.setHour(h); dark(h > 19.4); if (S.scene === 'ninten') checkpoint = copy(S);
  setMode('walk'); $('keys').textContent = touch ? 'Use the pad to walk, or tap the ground.' : 'Click the ground or use W A S D to walk. Drag to turn.'; if (S.scene === 'sunday' && !S.step) $('keys').classList.remove('gone'); hud(); await stage.fly(follow(), 1.9); busy = false; $('view').focus({ preventScroll: true });
}
// Between scenes the camera rises, the hours run past, and we come down somewhere new.
async function pass(from) {
  busy = true; $('hud').hidden = true; town.marker.visible = false; const sc = SCENES[S.scene]; let a = hourOf(from), b = hourOf(sc); if (b <= a) b += 24; $('skipTitle').textContent = `${sc.day}. ${sc.title}`; $('skip').hidden = false; stage.fly(VIEWS.whole, 1.7);
  const t0 = performance.now(), len = calm ? 1 : b - a > 6 ? 3000 : 2200; await new Promise(done => { const run = now => { const k = Math.min(1, (now - t0) / len), h = a + (b - a) * (k * k * (3 - 2 * k)); town.setHour(h); dark(((h % 24) + 24) % 24 > 19.4 || h % 24 < 6); $('skipTime').textContent = clock(h).join(' '); k < 1 ? requestAnimationFrame(run) : done(); }; requestAnimationFrame(run); });
  people(); me.place(...sc.spawn); await wait(700); $('skip').hidden = true; arrive(true);
}
function hud() { const sc = SCENES[S.scene], g = goal(S); $('when').textContent = `${sc.day}, ${sc.time}`; $('goal').textContent = g ? g.goal : ''; $('clueCount').textContent = S.clues.length; if (g) { const [x, z] = targetAt(g.at); town.marker.position.set(x, 8, z); } book(); }

// ---------- talking
const ray = new T.Raycaster();
function sideView(a, b, span) { // the angle where the fewest things stand in the way
  const mid = new T.Vector3().addVectors(a, b).multiplyScalar(0.5), dir = Math.atan2(b.x - a.x, b.z - a.z) / D, dist = span / 1.5 / 2 / Math.tan(13 * D); let best = null;
  for (const off of [90, -90, 65, -65, 115, -115, 45, -45, 150, -150]) for (const p of [8, 20]) { const y = (dir + off) * D, c = new T.Vector3(mid.x + Math.sin(y) * Math.cos(p * D) * dist, 4 + Math.sin(p * D) * dist, mid.z + Math.cos(y) * Math.cos(p * D) * dist); let hits = p / 40 + Math.abs(Math.abs(off) - 90) / 160 + (Math.abs(off) > 120 ? 0.6 : 0); for (const t of [a, b]) { const to = new T.Vector3(t.x, 4.4, t.z), d = to.distanceTo(c); ray.set(c, to.clone().sub(c).normalize()); ray.far = d - 1.5; ray.near = 1; hits += Math.min(3, new Set(ray.intersectObjects(town.solid, false).map(h => h.instanceId)).size) * (t === b ? 1 : 0.7); } if (!best || hits < best[0]) best = [hits, dir + off, p]; }
  return { at: [mid.x, 3.1, mid.z], yaw: best[1], pitch: best[2], span };
}
function startTalk(id) {
  const f = talkFor(S, id); if (!f || talk || busy) return; talk = new Conversation(S, id, f); talk.with = id; walkTo = null; me.speed = 0; wideShot = false; const [x, z] = targetAt(id); me.face(x, z); const p = town.people[id], a = me.root.position; if (p) p.face(a.x, a.z);
  body.classList.add('talking'); town.marker.visible = false; $('prompt').hidden = true; stage.open = { aim: new T.Vector3(), r: 0 };
  if (id === 'pier') { wideShot = true; stage.fly({ at: [12, 2, 160], yaw: 172, pitch: 13, span: 96 }, 1.6); } else { const to = new T.Vector3(x, 0, z), v = sideView(a, to, Math.max(tall() ? 19 : 25, a.distanceTo(to) + 15)); stage.open.aim.set(v.at[0], 4, v.at[2]); stage.open.r = 7; stage.fly(v, 1.1); }
  $('talk').hidden = false; step();
}
async function step() {
  const n = talk.next(); if (n.line) return say(n); if (n.choices) return ask(n.choices);
  if (n.event === 'blackout') {
    busy = true; $('talk').hidden = true; const pier = talk.with === 'juno'; stage.open = null; town.setClock(21, 10); await stage.fly(VIEWS.whole, 2); if (pier) { me.place(11, 109, 5); town.people.juno.place(4, 109, 5); if (S.flags.both) town.people.mum.place(-2.5, 108, 5); }
    tone(70, 0.7, 0.2, 'triangle'); town.setLight('blackout'); dark(true); bell(0.9); await wait(1700); wideShot = true; stage.spin = 0.05; await stage.fly(pier ? { at: [9, -2, 130], yaw: 168, pitch: 30, span: tall() ? 110 : 88 } : { at: [10, -4, tall() ? 175 : 150], yaw: 168, pitch: tall() ? 40 : 30, span: 128 }, 2.2); busy = false; $('talk').hidden = false; return step();
  }
  if (n.event === 'knock') { [0, 0.7, 1.4, 2.7, 3.4].forEach(bell); return step(); }
  if (n.event) return step(); if (n.ending) return finish(n.ending);
  const w = town.people[talk.with]; if (w) { w.talking = false; w.want = w.home[2] * D; } const from = SCENES[S.scene === talk.scene ? S.scene : talk.scene || S.scene]; talk = null; stage.open = null; $('talk').hidden = true; body.classList.remove('talking'); me.talking = false;
  if (n.newScene) return pass(lastScene); people(); hud(); town.marker.visible = true; busy = true; await stage.fly(follow(), 1); busy = false;
}
let lastScene = null;
function say({ line, clue }) {
  lastScene = SCENES[S.scene]; const n = line.w === 'n', who = line.w === 'me' ? S.name : n ? '' : CAST[line.w].name; $('who').textContent = who; $('talk').dataset.who = line.w; $('talk').classList.toggle('caption', n || wideShot); $('choices').innerHTML = ''; $('next').hidden = false; for (const [id, p] of Object.entries(town.people)) p.talking = id === line.w; me.talking = line.w === 'me'; type(line.t); if (clue) found(clue);
}
function type(text) { clearInterval(typing?.t); const el = $('line'); if (calm) { el.textContent = text; typing = null; return; } el.innerHTML = '<span></span><span class="rest"></span>'; const [a, b] = el.children; b.textContent = text; let i = 0; typing = { text, t: setInterval(() => { i += 2; a.textContent = text.slice(0, i); b.textContent = text.slice(i); if (i % 6 === 0) tone(talk?.with === 'toby' ? 560 : 340, 0.04, 0.014, 'triangle'); if (i >= text.length) { clearInterval(typing.t); typing = null; } }, 24) }; }
function forward() { if (busy || !talk || talk.waiting) return; if (typing) { clearInterval(typing.t); $('line').textContent = typing.text; typing = null; return; } step(); }
function ask(list) { $('next').hidden = true; me.talking = false; for (const p of Object.values(town.people)) p.talking = false; $('choices').innerHTML = list.map((c, i) => `<button type="button" data-i="${i}" ${c.open ? '' : 'disabled'}><b>${i + 1}</b><span>${c.t.replaceAll('{name}', S.name.replace(/&/g, '&amp;'))}${c.open ? '' : `<small>${c.why}</small>`}</span></button>`).join(''); if (!touch) $('choices').querySelector('button:not([disabled])')?.focus({ preventScroll: true }); }
function pick(i) { if (!talk?.waiting || busy) return; const before = S.clues.length, c = talk.choose(i); if (!c) return; tone(620, 0.12, 0.05); for (const [k, v] of Object.entries(c.fx || {})) toast(v > 0 ? `${CAST[k].name} trusts you more` : `${CAST[k].name} will remember that`, v > 0 ? 'up' : 'down'); if (S.clues.length > before) found(c.clue); step(); }
$('choices').onclick = e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); }; $('bubble').onclick = forward; $('view').addEventListener('click', () => talk && forward());
function found(id) { toast(`New in your journal: ${CLUES[id].name}`, 'clue'); $('clueCount').textContent = S.clues.length; book(); }
function toast(t, k) { const d = document.createElement('div'); d.className = k; d.textContent = t; $('toasts').append(d); setTimeout(() => d.remove(), 3400); }
function finish(id) { const all = endings(); if (!all.includes(id)) { all.push(id); store.set('endings', all); } const e = ENDINGS[id]; $('talk').hidden = true; talk = null; $('eCount').textContent = `Ending ${all.length} of ${Object.keys(ENDINGS).length} found`; $('eName').textContent = e.name; $('eLine').textContent = e.line; $('ePicks').innerHTML = ''; S.picks.slice(-6).forEach(p => { const li = document.createElement('li'); li.textContent = p; $('ePicks').append(li); }); setMode('end'); stage.spin = 0.05; book(); $('again').focus({ preventScroll: true }); }
$('again').onclick = () => { S = copy(checkpoint); arrive(true); }; $('fresh').onclick = () => { S = newGame(S.name); arrive(true); };

// ---------- journal and map
function book() {
  const words = v => (v < 0 ? 'Hurt' : ['Not sure yet', 'Warming up', 'Trusts you', 'Trusts you a lot', 'Would do anything for you'][Math.min(v, 4)]);
  $('trust').innerHTML = ['mum', 'juno', 'cal'].map(k => { const v = Math.max(0, Math.min(4, S.trust[k])); return `<div><i style="--v:${v * 25}%;--c:${CAST[k].shirt === '#ffffff' ? '#d8a03a' : CAST[k].shirt}"><b>${v}</b></i><strong>${CAST[k].name}</strong><span>${words(S.trust[k])}</span></div>`; }).join('');
  $('clues').innerHTML = Object.entries(CLUES).map(([k, c]) => (S.clues.includes(k) ? `<li><strong>${c.name}</strong>${c.text}</li>` : '<li class="un">Not found yet</li>')).join(''); const got = endings(); $('ends').innerHTML = Object.entries(ENDINGS).map(([k, e]) => (got.includes(k) ? `<li><strong>${e.name}</strong>${e.line}</li>` : `<li class="un">${e.how}</li>`)).join('');
}
const free = () => S && mode === 'walk' && !talk && !busy; const bookOpen = () => $('book').classList.contains('on');
const openBook = () => { if (free()) { $('book').classList.add('on'); $('book').inert = false; $('closeBook').focus({ preventScroll: true }); } }, closeBook = () => { $('book').classList.remove('on'); $('book').inert = true; };
const openMap = () => { if (!free()) return; closeBook(); setMode('map'); atlas.start(); $('closeMap').focus({ preventScroll: true }); }; async function closeMap() { atlas.stop(); setMode('walk'); busy = true; await stage.fly(follow(), 1.6); busy = false; }
$('openMap').onclick = openMap; $('openBook').onclick = () => (bookOpen() ? closeBook() : openBook()); $('closeBook').onclick = closeBook; $('closeMap').onclick = () => mode === 'map' && closeMap();

// ---------- controls
addEventListener('keydown', e => {
  if (e.target.id === 'name' || e.ctrlKey || e.metaKey) return; const k = e.key.toLowerCase(); if (k === 'escape') { if (bookOpen()) closeBook(); else if (mode === 'map') closeMap(); return; }
  if (talk) { if ('123'.includes(k)) pick(+k - 1); else if (['enter', ' ', 'e'].includes(k) && e.target.tagName !== 'BUTTON') { e.preventDefault(); forward(); } return; }
  if (mode === 'map') { if (k === 'm') closeMap(); return; } if (!free()) return; if (k === 'm') return openMap(); if (k === 'j') return bookOpen() ? closeBook() : openBook(); if (k === 'e' && near && !e.repeat) return startTalk(near);
  if (/^(w|a|s|d|arrow.*)$/.test(k)) { keys.add(k); walkTo = null; if (k.startsWith('arrow')) e.preventDefault(); $('keys').classList.add('gone'); }
});
addEventListener('keyup', e => keys.delete(e.key.toLowerCase())); addEventListener('blur', () => keys.clear()); $('prompt').onclick = () => near && startTalk(near);
stage.turnable($('view'), () => mode === 'home' || mode === 'map' || mode === 'make');
let drag = null; const ground = new T.Plane(new T.Vector3(0, 1, 0), 0), view = $('view');
view.addEventListener('pointerdown', e => { if (mode === 'walk') drag = { x: e.clientX, y: e.clientY, far: 0 }; });
view.addEventListener('pointermove', e => { if (!drag || talk) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.far += Math.abs(dx) + Math.abs(dy); if (drag.far > 6) { yaw -= dx * 0.35; pitch = Math.max(9, Math.min(62, pitch + dy * 0.2)); } });
view.addEventListener('pointerup', e => { if (drag && drag.far <= 6 && free()) { ray.near = 0; ray.far = 2000; ray.setFromCamera(new T.Vector2(e.clientX / stage.w * 2 - 1, 1 - e.clientY / stage.h * 2), town.cam); const p = ray.ray.intersectPlane(ground, new T.Vector3()); if (p && p.distanceTo(me.root.position) < 90) { walkTo = p; walkTo.stuck = 0; $('keys').classList.add('gone'); } } drag = null; }); view.addEventListener('pointercancel', () => (drag = null));
const pad = $('stick'), padMove = e => { const r = pad.getBoundingClientRect(); let x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } stick = [x, y]; pad.firstElementChild.style.transform = `translate(${x * 30}px,${y * 30}px)`; };
pad.onpointerdown = e => { pad.setPointerCapture(e.pointerId); walkTo = null; $('keys').classList.add('gone'); padMove(e); }; pad.onpointermove = e => stick && padMove(e); pad.onpointerup = pad.onpointercancel = () => { stick = null; pad.firstElementChild.style.transform = ''; };

// ---------- every frame
function move(dt) {
  let f = 0, r = 0; if (free()) { if (keys.has('w') || keys.has('arrowup')) f++; if (keys.has('s') || keys.has('arrowdown')) f--; if (keys.has('d') || keys.has('arrowright')) r++; if (keys.has('a') || keys.has('arrowleft')) r--; if (stick) { r = stick[0]; f = -stick[1]; } } else walkTo = null;
  const p = me.root.position, y = yaw * D; let vx = 0, vz = 0; if (Math.hypot(f, r) > 0.15) { const l = Math.max(1, Math.hypot(f, r)); vx = (-Math.sin(y) * f + Math.cos(y) * r) / l; vz = (-Math.cos(y) * f - Math.sin(y) * r) / l; } else if (walkTo) { const dx = walkTo.x - p.x, dz = walkTo.z - p.z, l = Math.hypot(dx, dz); if (l < 0.8 || walkTo.stuck > 0.5) walkTo = null; else { vx = dx / l; vz = dz / l; } }
  me.speed = Math.hypot(vx, vz) * 22; if (me.speed > 0.5) { const [x, z] = slide(p.x + vx * 22 * dt, p.z + vz * 22 * dt); if (walkTo && Math.hypot(x - p.x, z - p.z) < 6 * dt) walkTo.stuck += dt; me.want = Math.atan2(vx, vz); if (Object.values(town.people).some(q => Math.hypot(x - q.root.position.x, z - q.root.position.z) < 2.2)) me.speed = 0; else { p.x = x; p.z = z; } } p.y += (floorAt(p.x, p.z) - p.y) * Math.min(1, dt * 14);
}
function guide() {
  if (!free()) { near = null; $('prompt').hidden = true; return; } const p = me.root.position; let best = 11; near = null; for (const id of [...Object.keys(town.people), ...Object.keys(PROPS)]) { const at = targetAt(id); if (!at || !talkFor(S, id)) continue; const d = Math.hypot(at[0] - p.x, at[1] - p.z); if (d < best) { best = d; near = id; } }
  $('prompt').hidden = !near; if (near) { const q = town.people[near], at = targetAt(near), t = PROPS[near] ? (near === 'board' ? 'Read the notice' : 'Look at the lake') : `Talk to ${CAST[near].name}`; if ($('prompt').dataset.t !== t) { $('prompt').dataset.t = t; $('prompt').innerHTML = (touch ? '' : '<kbd>E</kbd>') + t; } const [x, y] = stage.project(at[0], q ? q.root.position.y + 7 * q.look.h : 7, at[1]); $('prompt').style.transform = `translate(${Math.max(90, Math.min(stage.w - 90, x))}px,${Math.max(150, Math.min(stage.h - 60, y))}px) translate(-50%,-100%)`; }
  const g = goal(S); if (g) { const [x, z] = targetAt(g.at), dx = x - p.x, dz = z - p.z, y = yaw * D; $('arrow').style.transform = `rotate(${Math.atan2(dx * Math.cos(y) - dz * Math.sin(y), -(dx * Math.sin(y) + dz * Math.cos(y)))}rad)`; $('far').textContent = `${Math.round(Math.hypot(dx, dz) / 3)} steps`; town.marker.visible = near !== g.at; town.marker.position.y = 7.8 * (CAST[g.at]?.h || 1) + (town.people[g.at]?.root.position.y || 0) + Math.sin(town.time * 3) * 0.3; }
}
function bubble() { // keep the speech bubble over whoever is speaking
  if (!talk || $('talk').hidden) return; const b = $('bubble'); if ($('talk').classList.contains('caption')) { b.style.transform = ''; return; } const id = $('talk').dataset.who, q = id === 'me' ? me : town.people[id] || me, r = q.root.position, [x, y] = stage.project(r.x, r.y + 6.5 * (q.look.h || 1), r.z), w = b.offsetWidth, h = b.offsetHeight, left = Math.max(14, Math.min(stage.w - w - 14, x - w * 0.5)), top = Math.max(14, Math.min(stage.h - h - 230, y - h - 20)); b.style.transform = `translate(${left}px,${top}px)`; b.style.setProperty('--tail', Math.max(26, Math.min(w - 26, x - left)) + 'px');
}
stage.onframe = dt => { if (mode === 'home') dial.tick(dt); move(dt); me.tick(dt); if (mode === 'walk' && !talk && !stage.to) { const v = stage.read(follow()), k = 1 - Math.exp(-dt * 9), n = stage.now; n.at.lerp(v.at, k); let d = v.yaw - n.yaw; d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI; n.yaw += d * k; n.pitch += (v.pitch - n.pitch) * k; n.span += (v.span - n.span) * k; stage.open = { aim: me.root.position.clone().setY(me.root.position.y + 3), r: 6.5 }; } else if (mode !== 'walk') stage.open = null; guide(); bubble(); atlas.tick(); };
body.classList.add('ready');
window.preview = { stage, town, me, T, startTalk, forward, pick, get state() { return S; }, get talk() { return talk; }, get busy() { return busy; }, get mode() { return mode; }, get yaw() { return yaw; } };
