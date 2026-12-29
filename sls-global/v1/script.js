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
    const { c, o } = this; let moving = 0; c.clearRect(0, 0, this.w, this.h); c.lineCap = 'round';
    const groups = {};
    this.n.forEach((n, i) => {
      const goal = o.angle(n, i, t); let d = (goal - n.t) % Math.PI;               // a needle has no front or back
      if (d > Math.PI / 2) d -= Math.PI; if (d < -Math.PI / 2) d += Math.PI;
      if (still) n.t = goal; else if (!snap) n.t += d * (o.speed || .07);
      if (Math.abs(d) > .004) moving++;
      const k = (n.col || o.color) + '|' + Math.round(n.a * 10) / 10 + '|' + n.w; (groups[k] = groups[k] || []).push(n);
    });
    for (const k in groups) {
      const [col, a, w] = k.split('|'); if (+a <= 0) continue;
      c.strokeStyle = col; c.globalAlpha = +a; c.lineWidth = +w; c.beginPath();
      for (const n of groups[k]) { const x = Math.cos(n.t) * n.len / 2, y = Math.sin(n.t) * n.len / 2; c.moveTo(n.x - x, n.y - y); c.lineTo(n.x + x, n.y + y); }
      c.stroke();
    }
    if (!still && (moving || (o.live && o.live(t)))) this.kick();
  }
}

/* Hero: needles carry on the photo where it dissolves, and turn to face the pointer */
const hero = $('.hero'), heroImg = $('#heroImg');
let lum = null, ptr = null, ptrUntil = 0;
const sample = () => {
  const s = document.createElement('canvas'); s.width = 150; s.height = 110; const x = s.getContext('2d', { willReadFrequently: true });
  try { x.drawImage(heroImg, 0, 0, 150, 110); lum = x.getImageData(0, 0, 150, 110).data; } catch { lum = null; }
};
const heroField = new Field($('#field'), {
  color: '#d9e6ee', speed: .06,
  layout(w, h) {
    const out = [], g = w < 821 ? 15 : 17, small = w < 821;
    const b = heroImg.getBoundingClientRect(), hb = hero.getBoundingClientRect(), box = { x: b.left - hb.left, y: b.top - hb.top, w: b.width, h: b.height };
    const sc = Math.max(box.w / 150, box.h / 110), ox = (box.w - 150 * sc) * .52, oy = (box.h - 110 * sc) * .4;
    for (let y = g / 2; y < h; y += g) for (let x = g / 2; x < w; x += g) {
      let a = 0, l = .3;
      if (lum && x > box.x && y > box.y && y < box.y + box.h) {
        const ix = Math.min(149, Math.max(0, Math.round((x - box.x - ox) / sc))), iy = Math.min(109, Math.max(0, Math.round((y - box.y - oy) / sc))), p = (iy * 150 + ix) * 4;
        l = (lum[p] * .3 + lum[p + 1] * .59 + lum[p + 2] * .11) / 255;
      }
      if (small) { if (y < box.y - 10 || y > box.y + box.h) continue; a = .15 + l * .55; }
      else { const u = (x / w - .46) / .2; if (u <= 0) continue; a = Math.min(1, u) * (.12 + l * .7); if (x / w > .74) continue; }
      out.push({ x, y, len: g * (.45 + l * .5), a, w: l > .6 ? 2 : 1.4 });
    }
    return out;
  },
  angle(n, i, t) {
    const base = REST + Math.sin(n.x * .006 + n.y * .004 + t * .0004) * .28;
    if (!ptr) return base;
    const dx = ptr.x - n.x, dy = ptr.y - n.y, f = Math.exp(-(dx * dx + dy * dy) / 52000); if (f < .03) return base;
    let d = (Math.atan2(dy, dx) - base) % Math.PI; if (d > Math.PI / 2) d -= Math.PI; if (d < -Math.PI / 2) d += Math.PI;
    return base + d * f;
  },
  live: t => t < 9000 || t < ptrUntil
});
if (heroImg.complete && heroImg.naturalWidth) sample(); heroImg.addEventListener('load', () => { sample(); heroField.size(); });
if (lum) heroField.size();
if (matchMedia('(hover: hover)').matches) {
  hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); ptr = { x: e.clientX - r.left, y: e.clientY - r.top }; ptrUntil = performance.now() + 1500; heroField.kick(); });
  hero.addEventListener('pointerleave', () => { ptr = null; ptrUntil = performance.now() + 1500; heroField.kick(); });
}

/* Process: scattered needles line up, step by step */
let order = 0;
const alignField = new Field($('#align'), {
  color: '#d9e6ee', speed: .08,
  layout(w, h) { const g = w < 500 ? 20 : 26, out = [], nx = Math.floor(w / g), ny = Math.floor(h / g), ox = (w - (nx - 1) * g) / 2, oy = (h - (ny - 1) * g) / 2;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const lead = i === Math.floor(nx / 2) && j === Math.floor(ny / 2); const dist = Math.hypot(i - nx / 2, j - ny / 2) / Math.hypot(nx / 2, ny / 2);
      out.push({ x: ox + i * g, y: oy + j * g, len: g * .82, a: lead ? 1 : .8, w: lead ? 4 : 2, col: lead ? '#ffb53e' : '#d9e6ee', dist }); } return out; },
  angle(n) { const k = Math.min(1, Math.max(0, order * 1.35 - n.dist * 1.05) * 3); return REST + (n.r - Math.PI) * .5 * (1 - k); }
});
const steps = $$('.steps li');
const onScroll = () => {
  const mid = innerHeight * (innerWidth < 821 ? .66 : .55); let cur = 0; steps.forEach((s, i) => { if (s.getBoundingClientRect().top < mid) cur = i; });
  steps.forEach((s, i) => s.classList.toggle('on', i === cur));
  const next = [.06, .38, .7, 1.6][cur]; if (next !== order) { order = next; alignField.kick(); }
  $('.mbar').classList.toggle('on', scrollY > innerHeight * .7 && $('#contact').getBoundingClientRect().top > innerHeight * .6);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* Portrait placeholder: rings of needles around a head-and-shoulders shape */
new Field($('#portrait'), {
  color: '#561429', speed: .05,
  layout(w, h) { const g = 15, out = [], cx = w / 2, hy = h * .37, hr = w * .19;
    for (let y = g / 2; y < h; y += g) for (let x = g / 2; x < w; x += g) {
      const head = Math.hypot((x - cx) / hr, (y - hy) / (hr * 1.25)) < 1, sh = Math.hypot((x - cx) / (w * .4), (y - h * 1.02) / (h * .37)) < 1;
      out.push({ x, y, len: g * (head || sh ? .95 : .6), a: head || sh ? .9 : .3, w: head || sh ? 2.4 : 1.2, ang: Math.atan2(y - hy, x - cx) + Math.PI / 2, in: head || sh }); } return out; },
  angle: n => n.in ? REST : n.ang
});

/* ---------- Brief drawer ---------- */
const P = {}; $$('.panel li').forEach(li => P[li.dataset.id] = { t: $('h3', li).textContent, d: $('p', li).textContent });
P.crisis = { t: 'Executive Crisis Advisement and Coaching', d: 'Steady, private counsel while the pressure is on.' };
P.eq = { t: 'EQ-i 2.0 emotional intelligence assessment', d: 'A clear baseline before coaching starts.' };
P.senior = { t: 'Specialized Senior Level Assessments', d: 'Evidence for a hiring, promotion or role decision.' };
const PAIR = { topgun: ['eq', 'ceo'], hipo: ['succession', 'eq'], onboard: ['eq', 'align'], develop: ['eq', 'topgun'], ceo: ['board', 'topgun'], align: ['hpteam', 'culture'], hpteam: ['align', 'eq'], board: ['ceo', 'senior'], managers: ['group', 'coach'], group: ['managers', 'eq'], change: ['culture', 'align'], succession: ['hipo', 'senior'], culture: ['change', 'employer'], employer: ['culture', 'managers'], coach: ['managers', 'group'], crisis: ['ceo', 'align'], eq: ['topgun', 'develop'], senior: ['succession', 'onboard'] };
let brief = (store.get('sls-brief') || []).filter(id => P[id]);
const ICON = { add: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v10M1 6h10"/></svg>', ok: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 6.5 4.5 10 11 2.5"/></svg>' };
const addBtn = id => `<button type="button" class="add" data-add="${id}"></button>`;
$$('.panel li').forEach(li => li.insertAdjacentHTML('beforeend', addBtn(li.dataset.id)));
const dlg = $('#brief');
function paint() {
  store.set('sls-brief', brief);
  $$('[data-count]').forEach(c => { c.textContent = brief.length; c.classList.toggle('on', brief.length > 0); });
  $$('[data-add]').forEach(b => { const on = brief.includes(b.dataset.add); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', (on ? 'Remove from brief: ' : 'Add to brief: ') + P[b.dataset.add].t); b.innerHTML = on ? ICON.ok + 'Added' : ICON.add + 'Add'; });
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
  ans.classList.remove('swap'); void ans.offsetWidth; if (showS.ready) ans.classList.add('swap'); showS.ready = 1;
  ans.innerHTML = `<h3>${P[id].t}</h3><p class="why-this">${why}</p><div class="cta-row">${k === 'crisis' ? '<a class="btn" href="tel:+12023627594">Call 202-362-7594</a>' : `<a class="btn" href="#contact" data-pick="${id}">Request a call about this</a>`}</div><div class="also"><p>Often discussed together</p>${also.map(i => `<div class="pair"><span>${P[i].t}</span>${addBtn(i)}</div>`).join('')}</div>`;
  paint();
}
$('#situations').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; showS(b.dataset.s); if (innerWidth < 821) ans.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' }); });
ans.addEventListener('click', e => { const p = e.target.closest('[data-pick]'); if (p && !brief.includes(p.dataset.pick)) { brief.push(p.dataset.pick); paint(); } });

$$('[data-soon]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); toast('This page is part of the next design stage'); }));

/* ---------- Tabs ---------- */
const tabs = $$('[role=tab]');
const pick = (t, f) => { tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; }); if (f) t.focus(); };
tabs.forEach((t, i) => { t.addEventListener('click', () => pick(t)); t.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick(tabs[(i + d + 3) % 3], 1); } }); });
$$('[data-tab]').forEach(a => a.addEventListener('click', () => pick($('#' + a.dataset.tab))));

/* ---------- Self-check ---------- */
const K = ['candor', 'composure', 'awareness', 'delegation', 'direction'], val = {};
const R = {
  candor: ['Start with candor', 'What goes unsaid in senior meetings usually comes back as a slow decision. This is a team habit as much as a personal one.', 'align'],
  composure: ['Start with composure', 'People copy the leader’s stress before they hear the plan. It is also one of the most coachable skills there is.', 'topgun'],
  awareness: ['Start with self-awareness', 'It is hard to change an effect you cannot see. An emotional intelligence baseline shows you what the room already knows.', 'eq'],
  delegation: ['Start with letting go', 'If the work keeps coming back to you, your team stops growing. This often appears just after a promotion.', 'develop'],
  direction: ['Start with direction', 'If the team would give five different answers, it is working on five different companies. That is fixable, and quickly.', 'align']
};
const dial = new Field($('#dial'), {
  color: '#561429', speed: .1,
  layout(w) { const out = [], R0 = w / 2; K.forEach((k, s) => { for (let r = 0; r < 7; r++) { const rad = R0 * (.24 + r * .112), m = 3 + r * 2; for (let i = 0; i < m; i++) { const th = -Math.PI / 2 + (s + (i + .5) / m * .86 + .07) * TAU / 5; out.push({ x: R0 + Math.cos(th) * rad, y: R0 + Math.sin(th) * rad, len: R0 * .092, a: .9, w: 2.6, th, k, ring: r }); } } }); return out; },
  angle(n) { const v = (val[n.k] - 1) / 4; const lit = Math.min(1, Math.max(0, v * 1.5 - n.ring / 6 * .55)); return n.th + (n.r - Math.PI) * .5 * (1 - lit); }
});
function check() {
  $$('#checkForm input').forEach(i => { val[i.dataset.k] = +i.value; i.style.setProperty('--v', (i.value - 1) * 25 + '%'); i.setAttribute('aria-valuetext', ['Rarely', 'Sometimes', 'About half the time', 'Usually', 'Almost always'][i.value - 1]); });
  const low = K.reduce((a, b) => val[b] < val[a] ? b : a), top = Math.min(...K.map(k => val[k])) >= 4;
  const [h, p, id] = top ? ['You are well aligned', 'The next question is whether your team would score you the same way. An outside baseline will tell you.', 'eq'] : R[low];
  if (!check.used) { $('#result').innerHTML = '<h3>Move the sliders to match you</h3><p>Your pattern forms in the middle, and a suggestion appears here.</p>'; dial.kick(); return; }
  const key = h; if (check.k !== key) { check.k = key; $('#result').innerHTML = `<h3>${h}</h3><p>${p}</p><p><b>${P[id].t}</b></p>${addBtn(id)}`; paint(); }
  dial.kick();
}
$('#checkForm').addEventListener('input', () => { check.used = 1; check(); });
$('#checkForm').addEventListener('submit', e => e.preventDefault());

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

paint(); showS('role'); check();

/* ---------- Layout notes for the client: add ?notes=1 to the link ---------- */
if (new URLSearchParams(location.search).get('notes') === '1') {
  const N = {
    hero: ['1. First screen: what you do, who it is for, one next step', 'A busy executive decides in a few seconds. So the first screen gives the promise, the audience and one marigold button. That color is used only for actions, so the next step is always easy to spot. The photo shows a real conversation because that is what clients are buying. The small needles that turn together are the idea of the whole site: one leader moves and everyone moves. Like RHR, there is one strong message and not a slider.'],
    finder: ['2. Start with their problem, not your service names', 'Visitors know what is going wrong. They do not know which program fixes it. CCL has a “Your Challenges” menu for the same reason. Here it takes one click and gives a direct answer with a button. In a crisis, the button changes to a phone call.'],
    voice: ['3. Proof right after the first answer', 'This is a real quote from your current website. It sits here because doubt usually comes just after interest. It is large and alone so people actually read it.'],
    solutions: ['4. Your services, grouped by who they help', 'The current menu has more than 20 links. We grouped them as leaders, teams and organizations so a visitor finds their place in seconds. Each one can be added to “Your brief”, so a person can ask about three things in one call. Each service can later have its own page for Google.'],
    process: ['5. Remove the fear of the unknown', 'Many people do not call because they do not know what happens next. Four plain steps answer that. The needles go from scattered to aligned as you scroll, so the result is seen as well as read. Please confirm these steps match how you work.'],
    stovall: ['6. Dr. Stovall is the reason to choose you', 'RHR, CCL and Blanchard are large companies. They cannot offer one trusted expert, and you can. This comes after the process because now the visitor asks “who will do this?”. Please send a portrait and confirm the background details, which come from public profiles.'],
    check: ['7. Something useful for people who are not ready', 'Most visitors will not call on the first visit. This one-minute reflection gives them a personal result and a relevant next step. It also shows your psychology background in action. It is clearly labeled as not a formal assessment.'],
    insights: ['8. Resources build trust and Google traffic', 'Your articles, case studies and white papers help companies find you through search, and help HR teams make the case for you internally. The podcast is a quick way to hear Dr. Stovall’s voice before calling.'],
    faq: ['9. Answer the last doubts before the form', 'Privacy, cost and “is this therapy?” are the questions that stop people from calling. The therapy answer also keeps this site clearly separate from the clinical practice.'],
    contact: ['10. A short form with the phone beside it', 'Only two fields are required, because every extra field loses people. If the visitor built a brief, it appears here automatically. The phone number is large for people who prefer to talk.']
  };
  $$('[data-note]').forEach(s => { const [t, b] = N[s.dataset.note], d = document.createElement('aside'); d.className = 'why'; d.innerHTML = `<b>${t}</b>${b}`; if (s.dataset.note === 'hero') { const w = document.createElement('div'); w.className = 'wrap'; w.style.cssText = 'position:relative;z-index:2;width:100%'; w.append(d); s.prepend(w); } else $('.wrap', s).before(Object.assign(document.createElement('div'), { className: 'wrap' })), s.querySelector('.wrap').append(d); });
}
})();
