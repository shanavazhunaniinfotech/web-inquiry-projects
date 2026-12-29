(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k, sm = k => k * k * (3 - 2 * k), step = (p, a, b) => sm(clamp((p - a) / (b - a)));
const small = () => innerWidth < 821;

/* ---------- First screen: one leader, then the team, then everyone. Together they form the logo ---------- */
const film = $('#film'), cv = $('#people'), cx = cv.getContext('2d'), shots = $$('.shot');
const faces = [], cells = []; let leader = null, prog = 0, shown = 0, seen = true, raf = 0, last = 0, clock = 0; const mp = { x: 0, y: 0, tx: 0, ty: 0 };
const cutGem = (img, sx, sy, sw, size) => { const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d'), m = size / 2; g.beginPath(); g.moveTo(m, 0); g.lineTo(size, m); g.lineTo(m, size); g.lineTo(0, m); g.closePath(); g.clip(); g.drawImage(img, sx, sy, sw, sw, 0, 0, size, size); return c; };
const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
load('assets/leader.webp').then(i => { if (i) { leader = cutGem(i, 0, 0, 900, 900); kick(); } });
load('assets/people.webp').then(i => { if (i) { for (let n = 0; n < 16; n++) faces.push(cutGem(i, n % 4 * 380 + 2, (n >> 2) * 380 + 2, 376, 376)); kick(); } });
const SOLID = { '0,1': '#c00', '1,-1': '#e4e6e9', '-2,1': '#17191c', '2,2': '#c00', '-1,-2': '#e4e6e9', '3,-1': '#c00', '-3,-2': '#17191c', '-3,3': '#e4e6e9', '1,3': '#17191c', '0,-3': '#c00', '2,-3': '#e4e6e9', '-2,3': '#c00', '3,1': '#e4e6e9' };
for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) cells.push({ i, j, d: Math.max(Math.abs(i), Math.abs(j)), c: SOLID[i + ',' + j], f: (i * 3 + j * 7 + 160) % 16, r: Math.abs(Math.sin(i * 12.9 + j * 78.2) * 43758.5) % 1 });
cells.sort((a, b) => b.d - a.d);
const KEY = () => { const W = innerWidth, H = cv.clientHeight, m = small();   // p, half size of one diamond, center x, center y
  return m ? [[0, Math.min(W * .42, H * .23), W * .5, H * .87], [.1, Math.min(W * .42, H * .23), W * .5, H * .87], [.27, Math.min(W * .46, H * .26), W * .5, H * .68], [.42, Math.min(W * .46, H * .26), W * .5, H * .68], [.58, Math.min(W * .155, H * .082), W * .5, H * .655], [.68, Math.min(W * .155, H * .082), W * .5, H * .655], [.9, Math.min(W * .066, H * .0345), W * .5, H * .655], [1, Math.min(W * .066, H * .0345), W * .5, H * .655]]
    : [[0, Math.min(H * .43, W * .25), W * .74, H * .515], [.1, Math.min(H * .43, W * .25), W * .74, H * .515], [.27, Math.min(H * .66, W * .36), W * .8, H * .54], [.42, Math.min(H * .66, W * .36), W * .8, H * .54], [.58, Math.min(H * .15, W * .083), W * .73, H * .52], [.68, Math.min(H * .15, W * .083), W * .73, H * .52], [.9, Math.min(H * .063, W * .036), W * .73, H * .52], [1, Math.min(H * .063, W * .036), W * .73, H * .52]]; };
function draw(p) {
  const W = cv.clientWidth, H = cv.clientHeight, d = Math.min(devicePixelRatio || 1, 2); if (!W) return;
  if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
  cx.setTransform(d, 0, 0, d, 0, 0); cx.clearRect(0, 0, W, H); cx.imageSmoothingQuality = 'high';
  const K = KEY(); let n = 0; while (n < K.length - 2 && p > K[n + 1][0]) n++;
  const a = K[n], b = K[n + 1], k = sm(clamp((p - a[0]) / (b[0] - a[0]))), s = a[1] * Math.pow(b[1] / a[1], k), ox = lerp(a[2], b[2], k) + mp.x * 14, oy = lerp(a[3], b[3], k) + mp.y * 10, g = s * 1.055;
  const wave = still ? 9 : (clock * 1.5) % 7 - .5;
  for (const c of cells) {
    let z = 1, f = 1;
    if (c.d) { const t = c.d === 1 ? .42 : c.d === 2 ? .7 : .77, kk = step(p, t + c.r * .05, t + .13 + c.r * .05);
      if (c.i === 0 && c.j === 1) { z = lerp(.2, 1, kk) * (p < .5 ? 1 - step(p, .1, .24) + kk : 1); f = lerp(.62, 1, kk); if (p < .42) z = .2 * (1 - step(p, .1, .24)); } else z = kk;
      if (z < .01) continue; }
    if (p > .4) z *= 1 - .13 * Math.exp(-Math.pow((c.d - wave) * 1.7, 2)) * step(p, .5, .6);      // one change at the center travels outward
    const x = ox + (c.i - c.j) * g * f, y = oy + (c.i + c.j) * g * f, r = s * z; if (x + r < 0 || x - r > W || y + r < 0 || y - r > H) continue;
    const im = c.d ? faces[c.f] : leader;
    if (c.c || !im) { cx.fillStyle = c.c || '#e4e6e9'; cx.beginPath(); cx.moveTo(x, y - r); cx.lineTo(x + r, y); cx.lineTo(x, y + r); cx.lineTo(x - r, y); cx.fill(); } else cx.drawImage(im, x - r, y - r, r * 2, r * 2);
  }
}
function frame(t) { raf = 0; const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; clock += dt; shown = still ? prog : shown + (prog - shown) * Math.min(1, dt * 8); mp.x += (mp.tx - mp.x) * .06; mp.y += (mp.ty - mp.y) * .06;
  draw(shown); if (seen && !still && !document.hidden && (shown > .4 || Math.abs(shown - prog) > .0005 || Math.abs(mp.tx - mp.x) + Math.abs(mp.ty - mp.y) > .003)) kick(); }
const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; if (seen) kick(); }).observe(film);
new ResizeObserver(kick).observe(cv); document.addEventListener('visibilitychange', kick);
if (matchMedia('(hover: hover)').matches && !still) film.addEventListener('pointermove', e => { mp.tx = .5 - e.clientX / innerWidth; mp.ty = .5 - e.clientY / innerHeight; kick(); });

/* ---------- Scroll details ---------- */
const quote = $('#quote'); quote.innerHTML = quote.textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');
const words = $$('span', quote), groups = $$('.group'), idx = $$('#idx a'), pics = $$('.sol-pic img'); let cur = 0;
const setGroup = n => { if (n === cur && idx[n].classList.contains('on')) return; cur = n; idx.forEach((a, i) => { a.classList.toggle('on', i === n); i === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); pics.forEach((p, i) => p.classList.toggle('on', i === n)); };
const onScroll = () => {
  const h = innerHeight, r = film.getBoundingClientRect(); prog = clamp(-r.top / (r.height - h)); const i = prog < .15 ? 0 : prog < .45 ? 1 : prog < .7 ? 2 : 3;
  shots.forEach((s, n) => { s.classList.toggle('on', n === i); s.classList.toggle('off', n < i); }); kick();
  if (!still) { const q = quote.getBoundingClientRect(), k = (h * .86 - q.top) / (q.height + h * .3); words.forEach((w, n) => w.classList.toggle('lit', k * words.length * 1.1 > n)); }
  let n = 0; groups.forEach((g, m) => { if (g.getBoundingClientRect().top < h * .45) n = m; }); setGroup(n);
  $('#top').classList.toggle('line', scrollY > 10);
  $('.mbar').classList.toggle('on', scrollY > h * .8 && $('#contact').getBoundingClientRect().top > h * .6);
};
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
if (still) words.forEach(w => w.classList.add('lit'));
else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' }); $$('.head, .value-grid, .value dl, .stair, .st, .ins, .qs, .contact-grid').forEach(e => { e.classList.add('rv'); io.observe(e); }); }

$$('[data-col]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); menu(false); groups[+a.dataset.col].scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); }));
$$('.more-b').forEach(b => b.addEventListener('click', () => { const g = b.closest('.group'); g.classList.add('all'); $$('.add', g)[4].focus(); }));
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


/* ---------- Challenge finder: each line opens in place ---------- */
const S = {
  role: ['onboard', 'The first months decide how people read you. This coaching helps you understand the culture, build the right alliances and settle in with fewer costly surprises.', ['topgun', 'eq']],
  team: ['align', 'When strong people pull in different directions, the cost shows up everywhere below them. We bring the team to one direction and agree how it will work.', ['hpteam', 'eq']],
  struggle: ['develop', 'Good leaders often stall because an old strength is now a weakness. We find the pattern and work on it, without taking away what makes them good.', ['eq', 'topgun']],
  change: ['change', 'A new structure on paper is the easy part. We help leaders carry people through it, so the plan survives contact with the day to day.', ['culture', 'align']],
  succession: ['succession', 'You need to know who is ready before the seat is empty. We assess your bench and build a plan for each person on it.', ['hipo', 'senior']],
  board: ['board', 'Some questions are hard to ask inside the building. We give the board and CEO an experienced, independent view.', ['ceo', 'senior']],
  crisis: ['crisis', 'You need someone calm, private and quick to understand. Please call us rather than fill in a form.', ['ceo', 'align']]
};

$$('.row').forEach(row => { const k = row.dataset.row, [id, why, also] = S[k];
  $('.ans-t', row).innerHTML = `<h4>${P[id].t}</h4><p>${why}</p>${k === 'crisis' ? '<a class="btn" href="tel:+12023627594">Call 202-362-7594</a>' : `<a class="btn" href="#contact" data-pick="${id}">Request a call about this</a>`}<div class="also"><p>Often discussed together</p>${also.map(i => `<div class="pair"><span>${P[i].t}</span>${addBtn(i)}</div>`).join('')}</div>`; });
function showS(k) { $$('.row').forEach(r => { const on = r.dataset.row === k; r.classList.toggle('on', on); $('button', r).setAttribute('aria-expanded', on); }); }
let holdId = 0; ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(n => addEventListener(n, () => holdId++, { passive: true, capture: true }));
$('#situations').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; const y = b.getBoundingClientRect().top, t0 = performance.now(); showS(b.closest('.row').classList.contains('on') ? '' : b.dataset.s);
  const id = ++holdId, hold = () => { if (id !== holdId) return; scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' }); if (performance.now() - t0 < 680) requestAnimationFrame(hold); }; hold(); });   // the line you clicked stays under your finger
document.addEventListener('click', e => { const p = e.target.closest('[data-pick]'); if (p && !brief.includes(p.dataset.pick)) { brief.push(p.dataset.pick); paint(); } });

/* ---------- Self-check ---------- */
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

const quiz = $('#quiz'); let qi = 0;
function ask(focus) {
  const k = K[qi]; quiz.innerHTML = `<div class="swap"><p class="qn">Question ${qi + 1} of 5</p><p class="q" tabindex="-1">${Q[k]}</p><div class="rate" role="group" aria-label="${Q[k]}">${A.map((a, i) => `<button type="button" data-v="${i + 1}" aria-pressed="${val[k] === i + 1}"><i style="--z:${.42 + i * .145}"></i><span>${a}</span></button>`).join('')}</div>${qi ? '<button type="button" class="lnk" data-back>Back</button>' : ''}</div>`;
  if (focus) $('.q', quiz).focus({ preventScroll: true });
}
function result() {
  const low = K.reduce((a, b) => val[b] < val[a] ? b : a), top = Math.min(...K.map(k => val[k])) >= 4;
  const [h, p, id] = top ? ['You are well aligned', 'The next question is whether your team would score you the same way. An outside baseline will tell you.', 'eq'] : R[low];
  quiz.innerHTML = `<div class="swap res"><div class="score" role="img" aria-label="Your answers: ${K.map(k => k + ' ' + val[k] + ' of 5').join(', ')}">${K.map(k => `<div${k === low && !top ? ' class="low"' : ''}><i style="--z:${.42 + (val[k] - 1) * .145}"></i><span>${k[0].toUpperCase() + k.slice(1)}</span></div>`).join('')}</div><h3 tabindex="-1">${h}</h3><p>${p}</p><div class="pair"><span>${P[id].t}</span>${addBtn(id)}</div><div class="cta-row"><a class="btn" href="#contact" data-pick="${id}">Request a call about this</a><button type="button" class="lnk" data-again>Start again</button></div></div>`;
  paint(); $('h3', quiz).focus({ preventScroll: true });
}
quiz.addEventListener('click', e => { const v = e.target.closest('[data-v]');
  if (v) { val[K[qi]] = +v.dataset.v; qi < 4 ? (qi++, ask(1)) : result(); }
  else if (e.target.closest('[data-back]')) { qi--; ask(1); }
  else if (e.target.closest('[data-again]')) { K.forEach(k => delete val[k]); qi = 0; ask(1); } });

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
    hero: ["1. First screen: a real leader inside your logo", "A busy executive decides in seconds, so there is one promise and one red button. The diamond from your logo becomes a window with a leader in it. She is the only person in color. As visitors scroll, the view pulls back to her team, then to the whole organization, and all the people together form your logo."],
    finder: ["2. Start with their problem, not your service names", "Visitors know what is going wrong. They do not know which program fixes it. Each line opens in place and names the right service, with a button to act. In a crisis, the button becomes a phone call."],
    solutions: ["3. All your services, visible on one page", "These are the four groups and the program names from your current website, so nothing is lost. The list on the left stays in view and shows where you are. Every program has a short description and can be added to “Your brief” in one click. Every name is real text, which also helps Google."],
    value: ["4. Who you are, in your own words", "“High value, high impact” and “the psychology of high performance” come from your current website. The three facts below are easy to scan for people who do not read long text."],
    voice: ["5. Proof from a real client", "This is the quote from your current website. The words light up as you scroll, so people read all of it."],
    process: ["6. Remove the fear of the unknown", "Many people do not call because they do not know what happens next. Four short steps answer that. The diamond grows with each step and turns red at the result. Please confirm these steps match how you work."],
    stovall: ["7. Dr. Stovall is the reason to choose you", "RHR, CCL and Blanchard are large companies. They cannot offer one trusted expert, and you can. That is why she gets a full screen of her own. Please send a portrait and confirm the background details, which come from public profiles."],
    check: ["8. Something useful for people who are not ready", "Most visitors will not call on the first visit. Five quick answers give them a personal result and a relevant next step. It is clearly labeled as not a formal assessment."],
    insights: ["9. Thought leadership builds trust and Google traffic", "These are the same resources as your current menu: case studies, articles, white papers, research, podcasts and the EQ-i 2.0. They help companies in the US find you through search, and help HR teams make the case for you inside their company."],
    faq: ["10. Answer the last doubts before the form", "Privacy, cost and “is this therapy?” stop people from calling. Here every answer is open, so nobody has to click to find it. The therapy answer also keeps this site clearly separate from the clinical practice."],
    contact: ["11. A short form with the phone beside it", "Only two fields are required, because every extra field loses people. If the visitor built a brief, it appears here automatically."]
  };
  document.documentElement.classList.add('noted');
  $$('[data-note]').forEach(s => { const [t, b] = N[s.dataset.note], d = document.createElement('div'); d.className = 'why-wrap'; d.innerHTML = `<aside class="why"><b>${t}</b>${b}</aside>`; s.before(d); });
}
})();
