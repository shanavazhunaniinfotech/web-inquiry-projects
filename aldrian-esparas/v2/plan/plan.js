import { ENDINGS, CAST, SCENES } from '../../story.js';
// ---------- the sentence
const WORDS = { mum: ['was kind to Mum,', 'argued with Mum,'], juno: ['stood up for Juno', 'left Juno out'], photo: ['left the photo at the diner.', 'borrowed the photo.'], act: ['go to the lake.', 'stay home with Mum.', 'ask Mum to come too.'] };
const at = { mum: 0, juno: 0, photo: 0, act: 0 }, out = document.getElementById('result'), words = document.querySelectorAll('.say button');
const show = () => {
  words.forEach(b => (b.textContent = WORDS[b.dataset.k][at[b.dataset.k]])); const mum = !at.mum, juno = !at.juno, photo = !!at.photo;
  if (at.act === 2 && !(mum && juno && photo)) { const miss = [!mum && 'trust from Mum', !juno && 'trust from Juno', !photo && 'the photo'].filter(Boolean); out.innerHTML = `<strong>Locked</strong><span>You still need ${miss.join(' and ')}. Players see this option greyed out, so they know there is more to find.</span>`; return; }
  const e = ENDINGS[at.act === 2 ? 'knock' : at.act === 0 ? (juno ? 'lake' : 'alone') : mum ? 'porch' : 'alone']; out.innerHTML = `<strong>${e.name}</strong><span>${e.line}</span>`;
};
words.forEach(b => (b.onclick = () => { const k = b.dataset.k; at[k] = (at[k] + 1) % WORDS[k].length; show(); })); show();
// ---------- the town flies along with the story
const { Stage, VIEWS } = await import('../stage.js'); await document.fonts.load('800 40px Gabarito').catch(() => {});
const canvas = document.getElementById('view'), story = document.querySelector('.story'), root = document.documentElement;
const V = { hero: [{ at: [0, 0, 40], yaw: 34, pitch: 33, span: 520 }, 7.5], home: [VIEWS.home, 8.5], school: [VIEWS.school, 12.2], diner: [VIEWS.diner, 17.7], lake: [{ at: [10, 4, 150], yaw: 40, pitch: 18, span: 170 }, 21.08], last: [{ at: [8, -2, 150], yaw: 168, pitch: 30, span: 124 }, 'out'] };
let stage; try { stage = new Stage(canvas, { view: V.hero[0] }); } catch { story.classList.add('still'); }
if (stage) {
  stage.spin = 0.12; stage.town.setPeople({ ...SCENES.sunday.people, juno: [84, 40, 200] }, CAST); stage.town.setHour(7.5, true); document.body.classList.add('ready'); let now = 'hero';
  const paint = () => { const c = stage.town.cur.low.getStyle(); if (paint.c !== c) story.style.setProperty('--sky', (paint.c = c)); }; story.style.transition = 'none';
  stage.onframe = paint; const go = k => { if (k === now) return; now = k; const [v, h] = V[k]; stage.fly(v, 1.9); if (h === 'out') { stage.town.setClock(21, 10); stage.town.setLight('blackout'); } else stage.town.setHour(h); root.classList.toggle('dark', k === 'lake' || k === 'last'); };
  const steps = [...document.querySelectorAll('.steps5>div')]; const pick = () => { const y = innerHeight * (innerWidth < 860 ? 0.8 : 0.55); go((steps.filter(s => s.getBoundingClientRect().top < y).pop() || steps[0]).dataset.view); };
  addEventListener('scroll', pick, { passive: true }); pick(); window.preview = { stage };
}
