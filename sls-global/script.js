(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

/* ---------- Needle fields: one engine, four uses ---------- */
const TAU = Math.PI * 2, REST = -70 * Math.PI / 180;
const noise = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
class Field {
  // o.layout(w,h) -> [{x,y,len,a,w}], o.angle(n,i,t) -> target angle, o.color, o.speed, o.live(t) -> keep animating
  constructor(cv, o) {
    this.cv = cv; this.o = o; this.c = cv.getContext('2d'); this.n = []; this.on = false; this.raf = 0;
    new ResizeObserver(() => this.size()).observe(cv);
    new IntersectionObserver(e => { this.on = e[e.length - 1].isIntersecting; if (this.on) this.kick(); }).observe(cv);
  }
  size() {
    const w = this.cv.clientWidth, h = this.cv.clientHeight; if (!w || !h) return;
    const d = Math.min(devicePixelRatio || 1, 2);
    this.w = w; this.h = h; this.cv.width = w * d; this.cv.height = h * d; this.c.setTransform(d, 0, 0, d, 0, 0);
    const old = this.n;
    this.n = this.o.layout(w, h).map((n, i) => ({ ...n, r: noise(i) * TAU, t: old[i] ? old[i].t : noise(i + 9) * TAU }));
    this.draw(true); this.kick();
  }
  kick() { if (!this.raf && this.on) this.raf = requestAnimationFrame(t => { this.raf = 0; this.draw(still, t); }); }
  draw(snap, t = performance.now()) {
    const { c, o } = this; let moving = 0; c.clearRect(0, 0, this.w, this.h);
    const groups = {};
    this.n.forEach((n, i) => {
      const goal = o.angle(n, i, t); let d = (goal - n.t) % Math.PI;               // a needle has no front or back
      if (d > Math.PI / 2) d -= Math.PI; if (d < -Math.PI / 2) d += Math.PI;
      if (still) n.t = goal; else if (!snap) n.t += d * (o.speed || .07);
      if (Math.abs(d) > .004) moving++;
      const k = (n.col || o.color) + '|' + Math.round(n.a * 10) / 10 + '|' + n.w; (groups[k] = groups[k] || []).push(n);
    });
    for (const k in groups) {
      const [col, a] = k.split('|'); if (+a <= 0) continue;
      c.fillStyle = col; c.globalAlpha = +a; c.beginPath();
      for (const n of groups[k]) { const x = Math.cos(n.t) * n.len / 2, y = Math.sin(n.t) * n.len / 2, q = n.w / n.len * 1.5; c.moveTo(n.x - x, n.y - y); c.lineTo(n.x + y * q, n.y - x * q); c.lineTo(n.x + x, n.y + y); c.lineTo(n.x - y * q, n.y + x * q); c.closePath(); }
      c.fill();
    }
    if (!still && (moving || (o.live && o.live(t)))) this.kick();
  }
}


/* ---------- Film: the 3D organization, driven by scroll ---------- */
const film = $('#film'), cv = $('#scene'), shots = $$('.shot'), top = $('#top');
const small = () => innerWidth < 821;
const S3 = (() => { try { return window.SLSScene && SLSScene(cv, { rings: small() ? 18 : 26 }); } catch { return null; } })();
if (S3) document.documentElement.classList.add('gl');
const KEYS = [
  { p: 0,   eye: [-5, 6.4, 16.5], at: [0, 2.4, 0], fov: .62, off: [.36, -.30], align: 1, far: 50 },
  { p: .14, eye: [-5, 6.4, 16.5], at: [0, 2.4, 0], fov: .62, off: [.36, -.30], align: 1, far: 50 },
  { p: .33, eye: [-2.4, 2.7, 6.0], at: [0, 1.5, 0], fov: .64, off: [.40, .02], align: -.1, far: 24 },
  { p: .42, eye: [-1.2, 2.5, 6.2], at: [0, 1.5, 0], fov: .64, off: [.40, .02], align: -.1, far: 24 },
  { p: .60, eye: [5.4, 6.2, 9.6], at: [0, .5, 0], fov: .62, off: [.38, 0], align: .16, far: 36 },
  { p: .68, eye: [6.4, 6.6, 9.4], at: [0, .5, 0], fov: .62, off: [.38, 0], align: .2, far: 36 },
  { p: .90, eye: [12, 30, 27], at: [0, 0, 0], fov: .70, off: [.26, 0], align: 1, far: 100 },
  { p: 1,   eye: [7, 34, 27], at: [0, 0, 0], fov: .70, off: [.26, 0], align: 1, far: 110 }
];
const lerp = (a, b, k) => a + (b - a) * k, sm = k => k * k * (3 - 2 * k);
function state(p) {
  let i = 0; while (i < KEYS.length - 2 && p > KEYS[i + 1].p) i++;
  const a = KEYS[i], b = KEYS[i + 1], k = sm(Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p)))), s = {};
  for (const n of ['eye', 'at', 'off']) s[n] = a[n].map((v, j) => lerp(v, b[n][j], k));
  for (const n of ['fov', 'align', 'far']) s[n] = lerp(a[n], b[n], k);
  if (small()) { s.off = [0, p < .2 ? lerp(.2, .3, sm(Math.max(0, (p - .1) / .1))) : .3]; s.fov *= 1.32 + .3 * Math.max(0, 1 - Math.abs(p - .36) / .18); }
  return s;
}
let qual = small() ? 1.5 : 1.75, cost = 16, n60 = 0;
let prog = 0, shown = 0, seen = true, raf = 0, clock = 1.2, last = 0, dark = 0, night = 0; const mp = { x: 0, z: 0, on: 0, want: 0, sx: .7, sy: .7 };
const readFilm = () => { const r = film.getBoundingClientRect(); prog = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); film.style.setProperty('--p', prog);
  const i = prog < .15 ? 0 : prog < .46 ? 1 : prog < .73 ? 2 : 3; night = +(i === 1 || i === 2); film.classList.toggle('night', !!night); shots.forEach((s, n) => { s.classList.toggle('on', n === i); s.classList.toggle('off', n < i); });
  top.classList.toggle('over', r.bottom > 80); top.classList.toggle('night', r.bottom > 80 && !!night); };
function frame(t) {
  raf = 0; const gap = t - last; if (gap < 400) { cost += (gap - cost) * .06; if (++n60 > 50 && cost > 27 && qual > .7) { qual = Math.max(.7, qual * .75); n60 = 0; cost = 16; } }  // slower machines get fewer pixels, not fewer frames
  const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; if (!still) clock += dt;
  shown = still ? prog : shown + (prog - shown) * Math.min(1, dt * 7);
  dark = still ? night : dark + (night - dark) * Math.min(1, dt * 5);
  const s = state(shown); s.dark = dark; mp.on += (mp.want - mp.on) * Math.min(1, dt * 5);
  if (mp.want) { const g = S3.ground(mp.sx, mp.sy, s); if (g) { mp.x += (g[0] - mp.x) * .12; mp.z += (g[1] - mp.z) * .12; } }
  s.eye = [s.eye[0] + (mp.sx - .5) * mp.on * .9, s.eye[1], s.eye[2]];
  S3.resize(qual); S3.draw({ ...s, t: still ? 2.6 : clock, ptr: [mp.x, mp.on, mp.z] });
  if (seen && !still && !document.hidden) loop();
}
const loop = () => { if (S3 && !raf) raf = requestAnimationFrame(frame); };
if (S3) {
  new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; if (seen) loop(); }).observe(film);
  addEventListener('resize', loop); document.addEventListener('visibilitychange', loop);
  if (matchMedia('(hover: hover)').matches && !still) { film.addEventListener('pointermove', e => { mp.sx = e.clientX / innerWidth; mp.sy = e.clientY / innerHeight; mp.want = 1; }); film.addEventListener('pointerleave', () => { mp.want = 0; }); }
}

/* ---------- Scroll details ---------- */
const quote = $('#quote'); quote.innerHTML = quote.textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');
const words = $$('span', quote), voice = $('.voice'), giant = $$('#giant span'), path = $('#path'), steps = $$('li', path);
const onScroll = () => {
  readFilm(); if (still) loop();
  const h = innerHeight; if (!still) {
    const q = quote.getBoundingClientRect(), k = (h * .86 - q.top) / (q.height + h * .3); words.forEach((w, i) => w.style.setProperty('--o', Math.min(1, Math.max(.22, .22 + (k * words.length * 1.1 - i) * .3))));
    const v = voice.getBoundingClientRect(); if (v.bottom > 0 && v.top < h) voice.style.setProperty('--par', (v.top / h * -7).toFixed(2) + '%');
    const g = $('#stovall').getBoundingClientRect(); if (g.top < h && g.bottom > 0 && !small()) { const m = Math.max(0, g.top / h); giant[0].style.transform = `translateX(${-m * 14}%)`; giant[1].style.transform = `translateX(${m * 22}%)`; } else giant.forEach(x => x.style.transform = '');
  }
  const pr = path.getBoundingClientRect(), pk = still ? 1 : Math.min(1, Math.max(0, (h * .82 - pr.top) / (innerWidth < 1021 ? pr.height * .92 : h * .5)));
  path.style.setProperty('--p', pk); steps.forEach((li, i) => li.classList.toggle('go', pk > i / 4 + .03));
  $('.mbar').classList.toggle('on', scrollY > h * .8 && $('#contact').getBoundingClientRect().top > h * .6);
};
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll(); loop();
if (!still) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.head, .tabs, .sol, .value-grid, .path-head, .stovall-grid, .check-copy, .bento, .faq-grid, .contact-grid').forEach(e => { e.classList.add('rv'); io.observe(e); }); }

/* ---------- Solutions columns ---------- */
const tabs = $$('#tabs button'), pics = $$('.sol-img img'), count = $('.sol-count b');
const openCol = i => { tabs.forEach((t, n) => { const on = n === i; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; $('#c' + n).hidden = !on; pics[n].classList.toggle('on', on); }); count.textContent = $$(`#c${i} li`).length; };
tabs.forEach((t, i) => { t.addEventListener('click', () => openCol(i));
  t.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = (i + d + tabs.length) % tabs.length; openCol(n); tabs[n].focus(); }); });
$$('[data-col]').forEach(a => a.addEventListener('click', () => openCol(+a.dataset.col)));
$$('[data-soon]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); toast('This page is part of the next design stage'); }));

/* ---------- Brief drawer ---------- */
const P = {}; $$('.programs li').forEach(li => P[li.dataset.id] = { t: $('h4', li).textContent, d: li.dataset.d });
const PAIR = { topgun: ['eq', 'ceo'], hipo: ['succession', 'eq'], onboard: ['eq', 'align'], develop: ['eq', 'topgun'], ceo: ['board', 'topgun'], align: ['hpteam', 'culture'], hpteam: ['align', 'eq'], board: ['ceo', 'senior'], managers: ['group', 'coach'], group: ['managers', 'eq'], change: ['culture', 'align'], succession: ['hipo', 'senior'], culture: ['change', 'employer'], employer: ['culture', 'managers'], coach: ['managers', 'group'], crisis: ['ceo', 'align'], eq: ['topgun', 'develop'], senior: ['succession', 'onboard'], engage: ['attract', 'managers'], global: ['align', 'culture'], elearn: ['group', 'managers'], attract: ['engage', 'employer'], learn: ['managers', 'elearn'] };
let brief = (store.get('sls-brief') || []).filter(id => P[id]);
const ICON = { add: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v10M1 6h10"/></svg>', ok: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 6.5 4.5 10 11 2.5"/></svg>' };
const addBtn = id => `<button type="button" class="add" data-add="${id}"></button>`;
const dlg = $('#brief');
function paint() {
  store.set('sls-brief', brief);
  $$('[data-count]').forEach(c => { c.textContent = brief.length; c.classList.toggle('on', brief.length > 0); });
  $$('[data-add]').forEach(b => { const on = brief.includes(b.dataset.add); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', (on ? 'Remove from brief: ' : 'Add to brief: ') + P[b.dataset.add].t); b.innerHTML = on ? ICON.ok + '<span>Added</span>' : ICON.add + '<span>Add</span>'; });
  const line = $('[data-brief-line]'); if (line) { line.hidden = !brief.length; line.innerHTML = brief.length ? `Your brief: ${brief.map(i => P[i].t).join(', ')}. <button type="button" data-open-brief>Edit</button>` : ''; }
}
function paintDrawer() {
  $('#briefList').innerHTML = brief.length ? brief.map(id => `<li><div><b>${P[id].t}</b><span>${P[id].d}</span></div><button type="button" class="rm" data-rm="${id}" aria-label="Remove ${P[id].t}">Remove</button></li>`).join('')
    : '<li class="empty"><b>Nothing added yet</b><span>Add a program so we can prepare for your call, or just send your details below.</span></li>';
  const sug = [...new Set(brief.flatMap(id => PAIR[id]))].filter(id => !brief.includes(id)); if (!brief.length) sug.push('topgun', 'align', 'change');
  $('#paired').hidden = !sug.length;
  $('#paired').innerHTML = `<h3>${brief.length ? 'Often discussed together' : 'Good places to start'}</h3>` + sug.slice(0, 3).map(id => `<div class="pair"><span>${P[id].t}</span>${addBtn(id)}</div>`).join('');
  paint();
}
const openBrief = () => { paintDrawer(); if (!dlg.open) dlg.showModal(); document.documentElement.style.overflow = 'hidden'; };
dlg.addEventListener('close', () => document.documentElement.style.overflow = '');
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
let tt; const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); };
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'), r = e.target.closest('[data-rm]');
  if (a) { const id = a.dataset.add, had = brief.includes(id), first = !had && !brief.length; brief = had ? brief.filter(x => x !== id) : [...brief, id];
    if (dlg.open) { paintDrawer(); $('.x').focus(); } else { paint(); first ? openBrief() : toast(had ? 'Removed from your brief' : 'Added to your brief'); } }
  if (r) { brief = brief.filter(x => x !== r.dataset.rm); paintDrawer(); $('.x').focus(); }
  if (e.target.closest('[data-open-brief]')) openBrief();
  if (e.target.closest('[data-close]')) dlg.close();
});

/* ---------- Challenge finder ---------- */
const S = {
  role: ['onboard', 'The first months decide how people read you. This coaching helps you understand the culture, build the right alliances and settle in with fewer costly surprises.', ['topgun', 'eq']],
  team: ['align', 'When strong people pull in different directions, the cost shows up everywhere below them. We bring the team to one direction and agree how it will work.', ['hpteam', 'eq']],
  struggle: ['develop', 'Good leaders often stall because an old strength is now a weakness. We find the pattern and work on it, without taking away what makes them good.', ['eq', 'topgun']],
  change: ['change', 'A new structure on paper is the easy part. We help leaders carry people through it, so the plan survives contact with the day to day.', ['culture', 'align']],
  succession: ['succession', 'You need to know who is ready before the seat is empty. We assess your bench and build a plan for each person on it.', ['hipo', 'senior']],
  board: ['board', 'Some questions are hard to ask inside the building. We give the board and CEO an experienced, independent view.', ['ceo', 'senior']],
  crisis: ['crisis', 'You need someone calm, private and quick to understand. Please call us rather than fill in a form.', ['ceo', 'align']]
};
const ans = $('#answer');
function showS(k) {
  const [id, why, also] = S[k];
  $$('#situations button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === k));
  $$('.finder-img img').forEach(i => i.classList.toggle('on', i.dataset.si === k));
  ans.classList.remove('swap'); void ans.offsetWidth; if (showS.ready) ans.classList.add('swap'); showS.ready = 1;
  ans.innerHTML = `<h3>${P[id].t}</h3><p class="why-this">${why}</p><div class="cta-row">${k === 'crisis' ? '<a class="btn" href="tel:+12023627594">Call 202-362-7594</a>' : `<a class="btn" href="#contact" data-pick="${id}">Request a call about this</a>`}</div><div class="also"><p>Often discussed together</p>${also.map(i => `<div class="pair"><span>${P[i].t}</span>${addBtn(i)}</div>`).join('')}</div>`;
  paint();
}
$('#situations').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; showS(b.dataset.s); if (innerWidth < 821) $('.finder-stage').scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' }); });
ans.addEventListener('click', e => { const p = e.target.closest('[data-pick]'); if (p && !brief.includes(p.dataset.pick)) { brief.push(p.dataset.pick); paint(); } });



/* ---------- Self-check: one question at a time ---------- */
const K = ['candor', 'composure', 'awareness', 'delegation', 'direction'], val = {};
const Q = { candor: 'I say what I really think in senior meetings', composure: 'I stay calm when the numbers are bad', awareness: 'I know how my mood affects the room', delegation: 'I hand over work and do not take it back', direction: 'My team could state our top priority today' };
const A = ['Rarely', 'Some&shy;times', 'Half the time', 'Usually', 'Almost always'];
const R = {
  candor: ['Start with candor', 'What goes unsaid in senior meetings usually comes back as a slow decision. This is a team habit as much as a personal one.', 'align'],
  composure: ['Start with composure', 'People copy the leader’s stress before they hear the plan. It is also one of the most coachable skills there is.', 'topgun'],
  awareness: ['Start with self-awareness', 'It is hard to change an effect you cannot see. An emotional intelligence baseline shows you what the room already knows.', 'eq'],
  delegation: ['Start with letting go', 'If the work keeps coming back to you, your team stops growing. This often appears just after a promotion.', 'develop'],
  direction: ['Start with direction', 'If the team would give five different answers, it is working on five different companies. That is fixable, and quickly.', 'align']
};
const HUE = ['#cc0000', '#17191c', '#8f0000', '#5b6168', '#e2403a'];
const dial = new Field($('#dial'), {
  color: '#17191c', speed: .075,
  layout(w) { const out = [], C = w / 2; K.forEach((k, s) => { for (let r = 0; r < 9; r++) { const rad = C * (.17 + r * .095), m = 2 + r * 2; for (let i = 0; i < m; i++) { const th = -Math.PI / 2 + (s + (i + .5) / m * .88 + .06) * TAU / 5; out.push({ x: C + Math.cos(th) * rad, y: C + Math.sin(th) * rad, len: C * .08, a: .4, w: 3, th, k, ring: r, s }); } } }); return out; },
  angle(n) { const v = val[n.k] ? (val[n.k] + .6) / 5.6 : 0, lit = v > n.ring / 9 ? 1 : 0; n.col = lit ? HUE[n.s] : '#17191c'; n.a = lit ? 1 : .4; n.w = lit ? 7.5 : 3; return n.th + (n.r - Math.PI) * .5 * (1 - lit); }
});
const quiz = $('#quiz'); let qi = 0;
function ask(focus) {
  const k = K[qi]; quiz.innerHTML = `<div class="swap"><p>Question ${qi + 1} of 5</p><p class="q" tabindex="-1">${Q[k]}</p><div class="rate" role="group" aria-label="${Q[k]}">${A.map((a, i) => `<button type="button" data-v="${i + 1}" aria-pressed="${val[k] === i + 1}">${a}</button>`).join('')}</div><div class="qnav">${qi ? '<button type="button" class="lnk" data-back>Back</button>' : ''}</div></div>`;
  if (focus) $('.q', quiz).focus({ preventScroll: true });
}
function result() {
  const low = K.reduce((a, b) => val[b] < val[a] ? b : a), top = Math.min(...K.map(k => val[k])) >= 4;
  const [h, p, id] = top ? ['You are well aligned', 'The next question is whether your team would score you the same way. An outside baseline will tell you.', 'eq'] : R[low];
  quiz.innerHTML = `<div class="swap res"><h3 tabindex="-1">${h}</h3><p>${p}</p><div class="rec"><span>${P[id].t}</span>${addBtn(id)}</div><div class="cta-row"><a class="btn" href="#contact" data-pick="${id}">Request a call about this</a><button type="button" class="lnk" data-again>Start again</button></div></div>`;
  paint(); $('h3', quiz).focus({ preventScroll: true });
}
quiz.addEventListener('click', e => {
  const v = e.target.closest('[data-v]'), pk = e.target.closest('[data-pick]');
  if (v) { val[K[qi]] = +v.dataset.v; dial.kick(); qi < 4 ? (qi++, ask(1)) : result(); }
  else if (e.target.closest('[data-back]')) { qi--; ask(1); }
  else if (e.target.closest('[data-again]')) { K.forEach(k => delete val[k]); qi = 0; dial.kick(); ask(1); }
  else if (pk && !brief.includes(pk.dataset.pick)) { brief.push(pk.dataset.pick); paint(); }
});
/* ---------- Forms (preview only: nothing is sent) ---------- */
$$('[data-demo]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault(); const n = f.elements.name, m = f.elements.email, bad = !n.value.trim() ? [n, 'Please add your name.'] : !/^\S+@\S+\.\S+$/.test(m.value) ? [m, 'Please check your email address, for example name@company.com.'] : null;
  [n, m].forEach(i => i.removeAttribute('aria-invalid')); $('.err', f).textContent = bad ? bad[1] : '';
  if (bad) { bad[0].setAttribute('aria-invalid', 'true'); bad[0].focus(); return; }
  const d = document.createElement('div'); d.className = 'done'; d.tabIndex = -1; d.innerHTML = '<h3></h3><p>On the live site, your request and brief would now be with Dr. Stovall’s office. This is a design preview, so nothing has been sent.</p>';
  $('h3', d).textContent = `Thank you, ${n.value.trim().split(' ')[0]}.`; f.replaceChildren(d); d.focus();
}));

/* ---------- Menu ---------- */
const bg = $('.burger'), nav = $('#nav'), menu = o => { nav.classList.toggle('open', o); bg.setAttribute('aria-expanded', o); };
bg.addEventListener('click', () => menu(!nav.classList.contains('open')));
nav.addEventListener('click', e => e.target.closest('a') && menu(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); bg.focus(); } });

paint(); showS('role'); ask();

/* ---------- Layout notes for the client: add ?notes=1 to the link ---------- */
if (new URLSearchParams(location.search).get('notes') === '1') {
  const N = {
    hero: ["1. First screen: your logo becomes the story", "A busy executive decides in seconds, so the first screen has one promise and one red button. The red diamond is your own logo, standing in for the leader. When it turns, every other diamond follows, so visitors see your message before they read it. As they scroll, the camera moves from one leader, to the team, to the whole organization."],
    finder: ["2. Start with their problem, not your service names", "Visitors know what is going wrong. They do not know which program fixes it. CCL has a “Your Challenges” menu for the same reason. Here one click changes the picture, names the right service and gives a button. In a crisis, the button becomes a phone call."],
    solutions: ["3. All your services, in your own four groups", "These are the four groups and the program names from your current website, so nothing is lost. The old menu showed more than 20 links at once. Now all four groups sit side by side, each with a line that says who it is for, so a visitor finds their place in seconds. One click adds a program to “Your brief”. The photo is cut to the point of your logo diamond. Every program name is real text on the page, which also helps Google."],
    value: ["4. Who you are, in your own words", "“High value, high impact” and “the psychology of high performance” come from your current website. They sit here because a visitor who has found the right service now asks: why SLS Global? The pictures form your logo diamond."],
    voice: ["5. Proof from a real client", "This is the quote from your current website. The words light up as you scroll, so people read all of it."],
    process: ["6. Remove the fear of the unknown", "Many people do not call because they do not know what happens next. One path with four short steps answers that at a glance, and the button is right there when they feel ready. The drawings are made from your logo diamond. Please confirm these steps match how you work."],
    stovall: ["7. Dr. Stovall is the reason to choose you", "RHR, CCL and Blanchard are large companies. They cannot offer one trusted expert, and you can. That is why her name is the largest on the page. Please send a portrait and confirm the background details, which come from public profiles."],
    check: ["8. Something useful for people who are not ready", "Most visitors will not call on the first visit. Five quick answers give them a personal result and a relevant next step. It is clearly labeled as not a formal assessment."],
    insights: ["9. Thought leadership builds trust and Google traffic", "These are the same resources as your current menu: case studies, articles, white papers, research, podcasts and the EQ-i 2.0. They help companies in the US find you through search, and help HR teams make the case for you inside their company."],
    faq: ["10. Answer the last doubts before the form", "Privacy, cost and “is this therapy?” stop people from calling. The therapy answer also keeps this site clearly separate from the clinical practice."],
    contact: ["11. A short form with the phone beside it", "Only two fields are required, because every extra field loses people. If the visitor built a brief, it appears here automatically."]
  };
  document.documentElement.classList.add('noted');
  $$('[data-note]').forEach(s => { const [t, b] = N[s.dataset.note], d = document.createElement('div'); d.className = 'why-wrap'; d.innerHTML = `<aside class="why"><b>${t}</b>${b}</aside>`; s.before(d); });
}
})();
