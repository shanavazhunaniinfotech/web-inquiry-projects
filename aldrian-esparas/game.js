import { CAST, CLUES, ENDINGS, SCENES, PROPS, TALKS } from './story.js';
import { newGame, goal, peopleIn, talkFor, Conversation } from './engine.js';
import { slide, floorAt } from './town.js';
import { mountMap } from './mapview.js';
import { World, Person, T } from './world.js';

const $ = id => document.getElementById(id), body = document.body, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches;
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('tpn-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('tpn-' + k, JSON.stringify(v)); } catch {} } };
await document.fonts.load('40px Lilita').catch(() => {});

let world;
try { world = new World($('view')); } catch { body.classList.add('no3d'); $('setup').insertAdjacentHTML('beforeend', '<p class="small">This device could not open the 3D town. The <a href="plan/index.html">game plan</a> has the full story and pictures.</p>'); $('setup').querySelector('.btn').disabled = true; throw new Error('WebGL is not available'); }

// ---------- your character
const CHOICES = {
  skin: ['Skin', ['#f3cfae', '#d9a06f', '#b07748', '#7d4d32', '#4f3022']],
  hair: ['Hair colour', ['#1b1416', '#4a2c1c', '#a5562a', '#d8a03a', '#5a7fb5']],
  shirt: ['Hoodie', ['#e2614a', '#ffc93c', '#2a9d8f', '#3f6fb5', '#c06bb0', '#eceae2']],
};
const STYLES = ['short', 'curly', 'long', 'quiff'];
const look = store.get('look', { skin: '#b07748', hair: '#1b1416', shirt: '#ffc93c', hairStyle: 'curly' }); Object.assign(look, { pants: '#34495e', h: 0.98 });
const names = { '#f3cfae': 'light', '#d9a06f': 'tan', '#b07748': 'medium brown', '#7d4d32': 'brown', '#4f3022': 'dark brown', '#1b1416': 'black', '#4a2c1c': 'brown', '#a5562a': 'red', '#d8a03a': 'blond', '#5a7fb5': 'blue', '#e2614a': 'coral', '#ffc93c': 'yellow', '#2a9d8f': 'teal', '#3f6fb5': 'blue', '#c06bb0': 'pink', '#eceae2': 'white' };
$('looks').innerHTML = Object.entries(CHOICES).map(([k, [label, cols]]) => `<fieldset><legend>${label}</legend>${cols.map(c => `<label class="dot" style="--c:${c}"><input type="radio" name="${k}" value="${c}" ${look[k] === c ? 'checked' : ''} aria-label="${names[c]}"><i></i></label>`).join('')}</fieldset>`).join('')
  + `<fieldset><legend>Hair style</legend>${STYLES.map(s => `<label class="word"><input type="radio" name="hairStyle" value="${s}" ${look.hairStyle === s ? 'checked' : ''}><i>${s}</i></label>`).join('')}</fieldset>`;
$('looks').onchange = e => { look[e.target.name] = e.target.value; me.setLook(look); store.set('look', look); };
$('name').value = store.get('name', 'Sam');

const me = new Person(look); world.scene.add(me.root);

// ---------- sound
let ac, soundOn = store.get('sound', true);
const tone = (f, len, vol, type = 'sine', when = 0) => { if (!soundOn || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + when; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); };
const bell = (when = 0) => [[196, 0.16], [392.6, 0.09], [523, 0.05], [784, 0.03]].forEach(([f, v], i) => tone(f, 4 - i * 0.7, v, 'sine', when));
const paintSound = () => { $('sound').textContent = soundOn ? 'Sound on' : 'Sound off'; $('sound').setAttribute('aria-pressed', soundOn); };
$('sound').onclick = () => { soundOn = !soundOn; store.set('sound', soundOn); paintSound(); }; paintSound();

// ---------- state
let S = null, checkpoint = null, talk = null, busy = true, near = null, shot = null, typing = null, dead = false;
let yaw = 0, pitch = 0.34, walkTo = null, stick = null; const keys = new Set();
const endings = () => store.get('endings', []);
const copy = s => structuredClone(s);

function enter(spawn = true) {
  const sc = SCENES[S.scene]; world.setPeople(peopleIn(S), CAST); moods(); world.setLight(sc.light, true); const [h, m] = sc.time.match(/\d+/g).map(Number); world.setClock(h, m);
  if (spawn) { me.place(...sc.spawn); yaw = me.want + Math.PI; pitch = 0.34; }
  walkTo = null; shot = null; if (S.scene === 'ninten') checkpoint = copy(S); hud();
}
function moods() { const late = S.scene === 'ninten'; for (const p of [me, ...Object.values(world.people)]) p.mood(late); }
function targetAt(id) { return PROPS[id] ? PROPS[id].at : peopleIn(S)[id]; }
function hud() {
  const sc = SCENES[S.scene], g = goal(S); $('when').textContent = `${sc.day}, ${sc.time}`; $('goal').textContent = g ? g.goal : ''; $('clueCount').textContent = S.clues.length;
  if (g) { const [x, z] = targetAt(g.at); world.marker.position.set(x, 8, z); } book();
}
function cut(fn) {
  busy = true; $('cut').classList.add('on'); const sc = SCENES[S.scene]; $('cutWhen').textContent = `${sc.day}, ${sc.time}`; $('cutTitle').textContent = sc.title;
  setTimeout(() => { fn(); setTimeout(() => { $('cut').classList.remove('on'); busy = false; }, 1300); }, 450);
}
function begin(state) {
  S = state; body.classList.remove('is-title'); $('title').hidden = true; $('ending').hidden = true; $('hud').hidden = false; world.marker.visible = true;
  $('keys').textContent = touch ? 'Use the pad to walk. Drag to look around.' : 'W A S D to walk. Drag to look around. E to talk.'; $('keys').classList.remove('gone'); cut(() => enter()); $('view').focus();
}
$('setup').onsubmit = e => { e.preventDefault(); ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); const n = $('name').value.trim().replace(/[<>]/g, '') || 'Sam'; store.set('name', n); begin(newGame(n)); };

// ---------- talking
function startTalk(id) {
  const f = talkFor(S, id); if (!f || talk || busy) return; talk = new Conversation(S, id, f); talk.with = id; walkTo = null; me.speed = 0;
  const [x, z] = targetAt(id); me.face(x, z); const p = world.people[id]; if (p) p.face(me.root.position.x, me.root.position.z);
  talkShot(id); world.marker.visible = false; $('prompt').hidden = true; body.classList.add('talking'); $('talk').hidden = false; step();
}
function talkShot(id) {
  const a = me.root.position, p = world.people[id], b = p ? p.root.position : new T.Vector3(targetAt(id)[0], id === 'pier' ? -2 : 1.5, targetAt(id)[1] + (id === 'pier' ? 30 : 0));
  const d = new T.Vector3().subVectors(b, a).setY(0); const len = Math.max(d.length(), 0.1); d.normalize(); const best = [1, -1].map(s => { const c = new T.Vector3(a.x - d.x * 6 - d.z * s * 4.4, a.y + 6, a.z - d.z * 6 + d.x * s * 4.4); return [world.clearArm(a, (c.x - a.x) / 7.4, (c.z - a.z) / 7.4, 8), c]; }).sort((m, n) => n[0] - m[0])[0][1];
  shot = { pos: best, look: new T.Vector3(b.x, b.y + (p ? 3.1 * (p.look.h || 1) + 0.4 : 2), b.z), fov: id === 'pier' ? 45 : 40 };
}
const lakeShot = () => { const pier = talk.with === 'juno'; if (pier) { me.place(11, 109, 5); world.people.juno.place(4, 109, 5); if (S.flags.both) world.people.mum.place(-2.5, 108, 5); } shot = pier ? { pos: new T.Vector3(3, 12, 86), look: new T.Vector3(12, -1, 142), fov: 52, drift: 1 } : { pos: new T.Vector3(-26, 24, 82), look: new T.Vector3(12, -6, 160), fov: 52, drift: 1 }; };
function step() {
  const n = talk.next(); if (n.line) return say(n); if (n.choices) return ask(n.choices);
  if (n.event) {
    if (n.event === 'blackout') { busy = true; $('talk').hidden = true; world.marker.visible = false; world.setClock(21, 10); lakeShot(); setTimeout(() => { world.setLight('blackout', true); tone(70, 0.7, 0.2, 'triangle'); bell(1.1); }, 1100); setTimeout(() => { busy = false; $('talk').hidden = false; step(); }, 3000); return; }
    if (n.event === 'knock') { [0, 0.7, 1.4, 2.7, 3.4].forEach(bell); }
    return step();
  }
  if (n.ending) return finish(n.ending);
  if (n.done) { const w = world.people[talk.with]; if (w) { w.talking = false; w.want = w.home[2] * Math.PI / 180; } talk = null; shot = null; world.marker.visible = true; $('talk').hidden = true; body.classList.remove('talking'); store.set('save', S); if (n.newScene) cut(() => enter()); else { world.setPeople(peopleIn(S), CAST); moods(); hud(); } }
}
function say({ line, clue }) {
  const n = line.w === 'n', w = line.w === 'me' ? S.name : n ? '' : CAST[line.w].name; $('who').textContent = w; $('who').style.setProperty('--c', n ? '#16242d' : line.w === 'me' ? look.shirt : CAST[line.w].shirt); $('talk').classList.toggle('narr', n);
  for (const [id, p] of Object.entries(world.people)) p.talking = id === line.w; me.talking = line.w === 'me'; if (world.people[line.w] && !shot?.drift && talk.with !== line.w) talkShot(line.w);
  $('choices').innerHTML = ''; $('next').hidden = false; type(line.t); if (clue) found(clue);
}
function type(text) {
  clearInterval(typing?.t); const el = $('line'); el.setAttribute('aria-label', text); if (calm) { el.textContent = text; typing = null; return; } let i = 0; el.innerHTML = '<span></span><span class="rest"></span>'; const [a, b] = el.children; b.textContent = text;
  typing = { text, t: setInterval(() => { i += 2; a.textContent = text.slice(0, i); b.textContent = text.slice(i); if (i % 6 === 0) tone(talk?.with === 'toby' ? 520 : 300 + (text.length % 5) * 30, 0.05, 0.018, 'square'); if (i >= text.length) { clearInterval(typing.t); typing = null; } }, 26) };
}
function forward() { if (busy || !talk || talk.waiting) return; if (typing) { clearInterval(typing.t); $('line').textContent = typing.text; typing = null; return; } step(); }
function ask(list) {
  $('next').hidden = true; me.talking = false; for (const p of Object.values(world.people)) p.talking = false;
  $('choices').innerHTML = list.map((c, i) => `<button type="button" data-i="${i}" ${c.open ? '' : 'disabled'}><b>${i + 1}</b><span>${c.t.replaceAll('{name}', S.name.replace(/&/g, '&amp;'))}${c.open ? '' : `<small>${c.why}</small>`}</span></button>`).join('');
  if (!touch) $('choices').querySelector('button:not([disabled])')?.focus({ preventScroll: true });
}
function pick(i) {
  if (!talk?.waiting) return; const before = S.clues.length, c = talk.choose(i); if (!c) return; tone(520, 0.12, 0.05);
  for (const [k, v] of Object.entries(c.fx || {})) toast(v > 0 ? `${CAST[k].name} trusts you more` : `${CAST[k].name} will remember that`, v > 0 ? 'up' : 'down'); if (S.clues.length > before) found(c.clue); step();
}
$('choices').onclick = e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); };
$('talk').onclick = e => { if (!e.target.closest('#choices')) forward(); };
function found(id) { if (found.seen?.has(id + S.picks.length)) return; toast(`New in your journal: ${CLUES[id].name}`, 'clue'); $('clueCount').textContent = S.clues.length; book(); }
function toast(t, k) { const d = document.createElement('div'); d.className = k; d.textContent = t; $('toasts').append(d); setTimeout(() => d.remove(), 3600); }

function finish(id) {
  const all = endings(); if (!all.includes(id)) { all.push(id); store.set('endings', all); } store.set('save', null); const e = ENDINGS[id];
  $('talk').hidden = true; $('hud').hidden = true; $('eCount').textContent = `Ending ${all.length} of ${Object.keys(ENDINGS).length} found`; $('eName').textContent = e.name; $('eLine').textContent = e.line; $('ePicks').innerHTML = ''; S.picks.slice(-6).forEach(p => { const li = document.createElement('li'); li.textContent = p; $('ePicks').append(li); });
  $('ending').hidden = false; $('again').focus({ preventScroll: true }); talk = null; body.classList.remove('talking'); book();
}
$('again').onclick = () => begin(copy(checkpoint)); $('fresh').onclick = () => begin(newGame(S.name));

// ---------- journal and map
function book() {
  if (!S) return; $('trust').innerHTML = ['mum', 'juno', 'cal'].map(k => { const v = S.trust[k]; const word = v < 0 ? 'Hurt' : ['Not sure yet', 'Warming up', 'Trusts you', 'Trusts you a lot', 'Would do anything for you'][Math.min(v, 4)]; return `<div class="t"><i style="--s:${CAST[k].skin};--h:${CAST[k].hair};--b:${CAST[k].shirt}"></i><span><strong>${CAST[k].name}</strong>${word}</span><meter min="0" max="4" value="${Math.max(0, v)}" aria-label="${CAST[k].name}"></meter></div>`; }).join('');
  $('clues').innerHTML = Object.entries(CLUES).map(([k, c]) => S.clues.includes(k) ? `<li><strong>${c.name}</strong>${c.text}</li>` : '<li class="un">Not found yet</li>').join('');
  const got = endings(); $('ends').innerHTML = Object.entries(ENDINGS).map(([k, e]) => got.includes(k) ? `<li><strong>${e.name}</strong>${e.line}</li>` : `<li class="un">${e.how}</li>`).join('');
}
const drawMap = mountMap($('mapview'), { img: 'img/map.jpg', known: () => endings().length > 0, youAt: () => S && [me.root.position.x, me.root.position.z], go: p => { const o = { home: [-74, 34, 270], juno: [-74, -28, 270], square: [-8, 14, 200], school: [84, -46, 190], diner: [84, 46, 200], lake: [6, 92, 0] }[p.id]; close(); me.place(...o); yaw = me.want + Math.PI; walkTo = null; } });
let opener; const open = id => { if (talk || busy || !S || !$('ending').hidden) return; close(); opener = document.activeElement; if (id === 'map') drawMap(); $(id).classList.add('on'); $(id).inert = false; $('shade').hidden = false; $(id).querySelector('.x').focus({ preventScroll: true }); };
const close = () => { for (const i of ['map', 'book']) { $(i).classList.remove('on'); $(i).inert = true; } $('shade').hidden = true; opener?.focus({ preventScroll: true }); };
$('openMap').onclick = () => open('map'); $('openBook').onclick = () => open('book'); $('shade').onclick = close; document.querySelectorAll('[data-close]').forEach(b => (b.onclick = close));
const panel = () => $('map').classList.contains('on') || $('book').classList.contains('on');

// ---------- controls
addEventListener('keydown', e => {
  if (e.target.id === 'name' || e.ctrlKey || e.metaKey) return; const k = e.key.toLowerCase(); if (k === 'escape') return close();
  if (panel()) { if (k === 'm' || k === 'j') close(); return; }
  if (talk) { if ('123'.includes(k)) pick(+k - 1); else if ((k === 'enter' || k === ' ' || k === 'e') && e.target.tagName !== 'BUTTON') { e.preventDefault(); forward(); } return; }
  if (!S || !$('ending').hidden) return; if (k === 'm') return open('map'); if (k === 'j') return open('book'); if (k === 'e' && near && !e.repeat) return startTalk(near);
  if (/^(w|a|s|d|arrow.*)$/.test(k)) { keys.add(k); walkTo = null; if (k.startsWith('arrow')) e.preventDefault(); $('keys').classList.add('gone'); }
});
addEventListener('keyup', e => keys.delete(e.key.toLowerCase())); addEventListener('blur', () => keys.clear());
$('prompt').onclick = () => near && startTalk(near);
const view = $('view'); let drag = null; const ray = new T.Raycaster(), ground = new T.Plane(new T.Vector3(0, 1, 0), 0);
view.onpointerdown = e => { drag = { id: e.pointerId, x: e.clientX, y: e.clientY, far: 0 }; view.setPointerCapture(e.pointerId); };
view.onpointermove = e => { if (!drag || drag.id !== e.pointerId || talk) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.far += Math.abs(dx) + Math.abs(dy); if (drag.far > 6) { yaw -= dx * 0.006; pitch = Math.max(0.08, Math.min(1.1, pitch + dy * 0.004)); } };
view.onpointerup = e => { if (drag && drag.far <= 6 && S && !talk && !busy) { ray.setFromCamera(new T.Vector2(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1), world.cam); const p = ray.ray.intersectPlane(ground, new T.Vector3()); if (p && p.distanceTo(me.root.position) < 140) { walkTo = p; walkTo.stuck = 0; $('keys').classList.add('gone'); } } drag = null; };
view.onpointercancel = () => (drag = null);
const pad = $('stick'); const padMove = e => { const r = pad.getBoundingClientRect(); let x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } stick = [x, y]; pad.firstElementChild.style.transform = `translate(${x * 32}px,${y * 32}px)`; };
pad.onpointerdown = e => { pad.setPointerCapture(e.pointerId); walkTo = null; $('keys').classList.add('gone'); padMove(e); }; pad.onpointermove = e => stick && padMove(e); pad.onpointerup = pad.onpointercancel = () => { stick = null; pad.firstElementChild.style.transform = ''; };

// ---------- every frame
function move(dt) {
  let f = 0, r = 0; if (!busy && !talk && !panel()) { if (keys.has('w') || keys.has('arrowup')) f++; if (keys.has('s') || keys.has('arrowdown')) f--; if (keys.has('d') || keys.has('arrowright')) r++; if (keys.has('a') || keys.has('arrowleft')) r--; if (stick) { r = stick[0]; f = -stick[1]; } } else walkTo = null;
  const p = me.root.position; let vx = 0, vz = 0;
  if (Math.hypot(f, r) > 0.15) { const l = Math.max(1, Math.hypot(f, r)); vx = (-Math.sin(yaw) * f + Math.cos(yaw) * r) / l; vz = (-Math.cos(yaw) * f - Math.sin(yaw) * r) / l; }
  else if (walkTo) { const dx = walkTo.x - p.x, dz = walkTo.z - p.z, l = Math.hypot(dx, dz); if (l < 0.8 || walkTo.stuck > 0.5) walkTo = null; else { vx = dx / l; vz = dz / l; } }
  me.speed = Math.hypot(vx, vz) * 21; if (me.speed > 0.5) { const [x, z] = slide(p.x + vx * 21 * dt, p.z + vz * 21 * dt); if (walkTo && Math.hypot(x - p.x, z - p.z) < 6 * dt) walkTo.stuck += dt; for (const q of Object.values(world.people)) { const d = Math.hypot(x - q.root.position.x, z - q.root.position.z); if (d < 2.2) { me.speed = 0; return; } } p.x = x; p.z = z; me.want = Math.atan2(vx, vz); if (!drag && !stick && Math.abs(r) > 0.1 && f >= 0) yaw -= r * dt * 0.9; }
  p.y += (floorAt(p.x, p.z) - p.y) * Math.min(1, dt * 14);
}
function look4() {
  if (!S || talk || busy || panel() || !$('ending').hidden) { near = null; $('prompt').hidden = true; return; } const p = me.root.position; let best = 11; near = null;
  for (const id of [...Object.keys(world.people), ...Object.keys(PROPS)]) { const at = targetAt(id); if (!at || !talkFor(S, id)) continue; const d = Math.hypot(at[0] - p.x, at[1] - p.z); if (d < best) { best = d; near = id; } }
  $('prompt').hidden = !near; if (near) { const t = PROPS[near] ? (near === 'board' ? 'Read the notice board' : 'Look at the lake') : `Talk to ${CAST[near].name}`; if ($('prompt').dataset.t !== t) { $('prompt').dataset.t = t; $('prompt').innerHTML = `${touch ? '' : '<kbd>E</kbd> '}${t}`; } }
  const g = goal(S); if (g) { const [x, z] = targetAt(g.at), dx = x - p.x, dz = z - p.z; $('arrow').style.transform = `rotate(${Math.atan2(dx * Math.cos(yaw) - dz * Math.sin(yaw), -(dx * Math.sin(yaw) + dz * Math.cos(yaw)))}rad)`; $('far').textContent = `${Math.round(Math.hypot(dx, dz) / 3)} steps`; world.marker.position.y = (PROPS[g.at] ? 9 : 7.6 * (CAST[g.at].h || 1) + (world.people[g.at]?.root.position.y || 0)) + Math.sin(world.time * 3) * 0.35; }
}
const camAt = new T.Vector3(), camLook = new T.Vector3(); let snap = true;
function camera(dt) {
  const p = me.root.position; let pos, tgt, fov = innerWidth < innerHeight ? 62 : 50;
  if (body.classList.contains('is-title')) { const wide = innerWidth > 860; const a = calm ? 0 : Math.sin(world.time * 0.25) * 0.6; pos = new T.Vector3(p.x + (wide ? 11 : 12.5), 4.8 + a * 0.3, p.z + (wide ? 5.5 : 1.5) + a); tgt = new T.Vector3(p.x - 1, wide ? 5 : 1.2, p.z + (wide ? 5.8 : 0)); fov = wide ? 50 : 62; }
  else if (shot) { pos = shot.pos.clone(); if (shot.drift && !calm) pos.x += Math.sin(world.time * 0.2) * 2; tgt = shot.look.clone(); fov = shot.fov + (innerWidth < innerHeight ? 14 : 0); if (!shot.drift) tgt.y -= innerWidth < innerHeight ? 1.7 : 1.2; }
  else { const dx = Math.sin(yaw), dz = Math.cos(yaw), len = world.clearArm(p, dx, dz, 17, pitch); pos = new T.Vector3(p.x + dx * len * Math.cos(pitch), p.y + 5 + len * Math.sin(pitch), p.z + dz * len * Math.cos(pitch)); tgt = new T.Vector3(p.x, p.y + 4.6, p.z); }
  const k = snap || (shot?.drift && camAt.distanceTo(pos) > 40) ? 1 : 1 - Math.exp(-dt * (shot ? 5 : 11)); camAt.lerp(pos, k); camLook.lerp(tgt, k); snap = false; world.cam.position.copy(camAt); world.cam.lookAt(camLook); if (Math.abs(world.cam.fov - fov) > 0.05) { world.cam.fov += (fov - world.cam.fov) * k; world.cam.updateProjectionMatrix(); }
}
const size = () => world.resize(innerWidth, innerHeight); addEventListener('resize', size); size();
world.setPeople(SCENES.sunday.people, CAST); me.place(-69, 33, 84);
let last = performance.now();
function frame(now) { const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!dead) { move(dt); me.tick(dt); look4(); camera(dt); world.tick(dt, me.root.position); world.draw(); } requestAnimationFrame(frame); }
requestAnimationFrame(frame); body.classList.add('ready');
window.preview = { world, me, T, get state() { return S; }, startTalk, forward, pick, stop() { dead = true; }, warp(x, z, d) { me.place(x, z, d); yaw = me.want + Math.PI; snap = true; }, get talk() { return talk; }, get busy() { return busy; } };
