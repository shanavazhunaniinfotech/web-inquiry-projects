(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const nice = s => s.replace(/U/g, '<u>U</u>');
const FREE = 1499, SUB = .2, TIN = 1199;

const P = {
  rutu: { n: 'rUtu', dv: 'ऋतु', m: 'season', stage: 'Periods', who: 'your periods', c: '#D4142F', soft: '#FFC9D3', t: '#fff', price: TIN, img: 'img/p-rutu.webp', st: 'img/st-rutu.webp',
    d: 'For monthly cycles, low-iron days and the week before. Tastes of kokum and hibiscus.',
    ing: [['Iron, gentle form', '14 mg', 'Your body loses iron every time you bleed.'], ['Magnesium', '100 mg', 'Helps muscles relax and supports normal energy.'], ['Shatavari', '300 mg', 'The root Indian women have used for generations.'], ['Vitamin C', '40 mg', 'Helps you absorb the iron.'], ['Ginger', '150 mg', 'Warm, familiar and easy on the stomach.']] },
  rukh: { n: 'rUkh', dv: 'रुख़', m: 'a change of direction', stage: 'Perimenopause', who: 'perimenopause', c: '#F9A51B', soft: '#FFE3AC', t: '#2C0A36', price: TIN, img: 'img/p-rukh.webp', st: 'img/st-rukh.webp',
    d: 'For cycles that come early, late or not at all, with broken sleep and short moods. Orange and saffron.',
    ing: [['Saffron extract', '28 mg', 'Studied for mood and calm.'], ['Magnesium', '150 mg', 'Supports normal sleep and muscle function.'], ['Ashwagandha', '300 mg', 'A traditional herb for stressful seasons.'], ['Vitamin B6', '1.9 mg', 'Helps regulate hormonal activity.'], ['Vitamin B12', '2.2 mcg', 'Often low in vegetarian diets. Helps reduce tiredness.']] },
  sukoon: { n: 'sUkoon', dv: 'सुकून', m: 'peace', stage: 'Menopause', who: 'menopause', c: '#BE92EA', soft: '#E6D2F8', t: '#2C0A36', price: TIN, img: 'img/p-sukoon.webp', st: 'img/st-sukoon.webp',
    d: 'For warm nights, lighter sleep and bones that need more care now. Jamun and tulsi.',
    ing: [['Calcium', '400 mg', 'Helps maintain bones as estrogen drops.'], ['Vitamin D3', '15 mcg', 'Helps you use the calcium.'], ['Vitamin K2', '55 mcg', 'Works alongside D3 for bones.'], ['Flaxseed lignans', '50 mg', 'A plant source of lignans, long part of Indian kitchens.'], ['Tulsi', '200 mg', 'For flavour, and a calmer end to the day.']] },
  taster: { n: 'Taster pack', stage: 'Six sachets, two of each', c: '#FFC9D3', soft: '#FFC9D3', t: '#2C0A36', price: 299, img: 'img/p-taster.webp', up: 'Two sachets of each drink. Nice for a friend.' },
  glass: { n: 'The U glass', stage: '300 ml, marked for one sachet', c: '#FFE3AC', soft: '#FFE3AC', t: '#2C0A36', price: 349, img: 'img/p-glass.webp', up: 'Holds exactly one serving. No measuring.' },
  bottle: { n: 'Copper bottle', stage: '750 ml, pure copper', c: '#F7DCCB', soft: '#F7DCCB', t: '#2C0A36', price: 899, img: 'img/p-bottle.webp', up: 'For plain water through the day.' }
};
const TINS = ['rutu', 'rukh', 'sukoon'];

/* ---------- cart ---------- */
let S = { items: [], code: false, plain: true };
try { const v = JSON.parse(localStorage.getItem('sw-cart')); if (v && Array.isArray(v.items)) S = v; } catch {}
const save = () => { try { localStorage.setItem('sw-cart', JSON.stringify(S)); } catch {} };
const boxOff = n => n >= 3 ? .2 : n === 2 ? .1 : 0;
const full = i => i.box ? i.box.length * TIN : P[i.k].price;
const unit = i => i.box ? full(i) * (1 - boxOff(i.box.length)) : i.sub ? Math.round(P[i.k].price * (1 - SUB)) : P[i.k].price;
const cart = $('[data-cart]');
function add(k, o = {}) {
  const f = !o.box && S.items.find(i => i.k === k && !i.box && !!i.sub === !!o.sub);
  if (f) f.q += o.q || 1; else S.items.push({ k, q: o.q || 1, sub: !!o.sub, box: o.box });
  draw(); const b = $('.cartbtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  if (!o.quiet) openCart();
}
const openCart = () => { if (!cart.open) cart.showModal(); };
function draw() {
  save();
  const n = S.items.reduce((a, i) => a + i.q, 0), sub = S.items.reduce((a, i) => a + unit(i) * i.q, 0), was = S.items.reduce((a, i) => a + full(i) * i.q, 0);
  const off = S.code ? Math.round(sub * .1) : 0, total = sub - off, left = FREE - total, pc = Math.min(1, total / FREE);
  $('[data-count]').textContent = n; $('.cartbtn').setAttribute('aria-label', `Open cart, ${n} item${n === 1 ? '' : 's'}`);
  const ship = $('[data-ship]');
  if (!ship.firstChild) ship.innerHTML = '<svg viewBox="0 0 46 54" aria-hidden="true"><defs><clipPath id="lv"><rect x="0" y="54" width="46" height="60"/></clipPath></defs><path d="M9 2v25a14 14 0 0 0 28 0V2" fill="none" stroke="#fff" stroke-width="15"/><path d="M9 2v25a14 14 0 0 0 28 0V2" fill="none" stroke="#D4142F" stroke-width="11" clip-path="url(#lv)"/></svg><span></span>';
  requestAnimationFrame(() => $('rect', ship).setAttribute('style', `y:${50 - 48 * pc}px`));
  $('span', ship).textContent = !n ? `Fill the U to ${inr(FREE)} for free delivery.` : left > 0 ? `${inr(left)} more and delivery is free.` : 'Full. Your delivery is free.';
  $('[data-lines]').innerHTML = n ? S.items.map((i, x) => {
    const p = P[i.k], tin = TINS.includes(i.k) && !i.box, u = unit(i) * i.q, f = full(i) * i.q;
    const nm = i.box ? 'Home box' : p.n, sm = i.box ? i.box.map(k => P[k].n).join(', ') : tin ? `For ${p.who}, 30 sachets` : p.stage;
    return `<div class="ln"><span class="pic" style="--c:${p.soft}"><img src="${i.box ? 'img/p-trio.webp' : p.img}" alt=""${i.box ? ' style="height:52px"' : ''}></span><div><strong>${nm}</strong><small>${sm}</small></div><div class="p">${inr(u)}${f > u ? `<s>${inr(f)}</s>` : ''}</div><div class="ctl"><div class="qty"><button data-q="${x},-1" aria-label="One less ${nm}">−</button><span>${i.q}</span><button data-q="${x},1" aria-label="One more ${nm}">+</button></div>${tin ? `<button class="sub" data-sub="${x}" aria-pressed="${i.sub}">${i.sub ? 'Monthly, 20% off' : 'Go monthly, save 20%'}</button>` : ''}</div></div>`;
  }).join('') : `<div class="empty"><strong>Nothing in here yet.</strong>Start with the drink for your stage.<br><a class="btn btn-red" href="#find" data-close-cart>Find my drink</a></div>`;
  /* upsells follow what is already in the cart */
  const has = k => S.items.some(i => i.k === k && !i.box || i.box && i.box.includes(k));
  const nudge = { rutu: ['sukoon', 'For your mum. A drink for her stage.'], rukh: ['rutu', 'For your daughter or sister.'], sukoon: ['rutu', 'For your daughter. A drink for her stage.'] };
  const ups = [];
  const first = TINS.find(has);
  ['glass', 'bottle', 'taster'].forEach(k => { if (!has(k)) ups.push([k, P[k].up]); });
  if (first && !has(nudge[first][0])) ups.splice(1, 0, nudge[first]);
  $('[data-ups]').innerHTML = ups.length ? `<h3>${!n ? 'Or start small' : left > 0 ? 'Get to free delivery' : 'Goes well with your drink'}</h3><ul>${(n ? ups : ups.slice().reverse()).map(([k, t]) => `<li style="--c:${P[k].soft};--t:var(--ink)"><img src="${P[k].img}" alt=""><strong>${P[k].n}</strong><p>${t}</p><button data-up="${k}">Add ${inr(P[k].price)}</button></li>`).join('')}</ul>` : '';
  $('[data-foot]').innerHTML = n ? `<label><input type="checkbox" data-plain ${S.plain ? 'checked' : ''}> Send in a plain, unmarked box</label>${was > sub ? `<div class="t g"><span>You save</span><span>${inr(was - sub)}</span></div>` : ''}${off ? `<div class="t g"><span>Code SAYIT</span><span>−${inr(off)}</span></div>` : ''}<div class="t tt"><span>Total</span><span>${inr(total)}</span></div><button class="btn btn-red" data-checkout>Check out</button><p data-cmsg role="status">Pay by UPI, card or cash on delivery. 30-day money back.</p>` : '';
}

/* ---------- stages ---------- */
const AGE = { rutu: 'Cycles still monthly, usually 18 to late 30s', rukh: 'Cycles changing, often late 30s to mid 40s', sukoon: 'A year or more without a period' };
$('[data-stages]').innerHTML = TINS.map(k => { const p = P[k]; return `<article class="stage" style="--c:${p.c};--t:${p.t}"><div class="im"><img src="${p.st}" alt="${p.n} tin with a glass of the drink and a sachet" width="1080" height="1296" loading="lazy"></div><div class="stage-b"><h3>${p.stage}</h3><p class="nm">${p.n} <span lang="hi">${p.dv}</span>, “${p.m}”</p><p class="de">${AGE[k]}. ${p.d}</p><button class="btn ${k === 'rutu' ? 'btn-white' : 'btn-ink'}" data-add="${k}">Add ${p.n}, ${inr(p.price)}</button><small>${inr(p.price * .8)} a month if you subscribe</small></div></article>`; }).join('');

/* ---------- say it ---------- */
const words = $$('.words li'), stage = $('[data-saystage]');
const letters = w => [...w].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('');
words.forEach(l => $('button', l).addEventListener('click', () => {
  if (l.classList.contains('open')) return;
  l.classList.add('said');
  words.forEach(w => { w.classList.toggle('open', w === l); $('button', w).setAttribute('aria-pressed', w === l); });
  const { was, word, tip } = $('button', l).dataset, c = words.filter(w => w.classList.contains('said')).length;
  stage.innerHTML = `<span class="say-was">${was}</span><span class="vh">${word}.</span><strong class="say-word" aria-hidden="true">${letters(word + '.')}</strong>`;
  $('[data-sayfact]').textContent = tip;
  $('[data-saycount]').textContent = c === 5 ? 'All five. That wasn’t so hard.' : `${c} of 5 said out loud`;
  if (c === 5) { $('[data-sayh]').textContent = 'Now we say it out\u00a0loud.'; $('[data-saycount]').hidden = true; $('[data-saycode]').hidden = false; }
}));
$('[data-saycode]').addEventListener('click', e => { S.code = true; draw(); e.target.textContent = 'SAYIT is on. 10% off added'; toast('10% off is waiting in your cart.'); });

/* ---------- years ---------- */
const age = $('#age');
const est = a => { const amp = a < 38 ? 26 : a < 47 ? 26 + (a - 38) * 5 : Math.max(0, 71 - (a - 47) * 24); const base = a < 38 ? 78 : a < 46 ? 78 + (a - 38) * 2 : Math.min(172, 94 + (a - 46) * 16); return Math.max(4, Math.min(178, base + amp * Math.sin(a * (a > 38 && a < 48 ? 5.1 : 6.283)))); };
{ let d = ''; for (let i = 0; i <= 940; i += 2) d += (i ? 'L' : 'M') + i + ' ' + est(18 + 47 * i / 940).toFixed(1); $('.chart .line').setAttribute('d', d); $('.chart .area').setAttribute('d', d + 'L940 200L0 200Z'); }
const FACT = [
  [29, 'Most months it builds a new lining and then lets it go. That is a lot of work, and each period takes some iron with it. Feeling flat in that week is common. It is not weakness.'],
  [37, 'The same monthly work, now alongside everything else in your life. If your periods get heavier or longer than they used to be, that is worth a doctor’s visit.'],
  [45, 'Perimenopause often begins around here. Hormones rise and fall less evenly, so periods, sleep and mood can all shift. It can last for years, and few of us are told to expect it.'],
  [50, 'In India, menopause arrives at about 46 on average. That is around five years earlier than in the West. It means twelve months in a row without a period.'],
  [99, 'Its monthly work is done. Estrogen now stays low, so bones, heart and sleep need more care. Any bleeding after menopause should always be checked by a doctor.']
];
let lastK, lastF;
function setAge() {
  const a = +age.value, x = (a - 18) / 47 * 100, k = a < 38 ? 'rutu' : a < 46 ? 'rukh' : 'sukoon', f = FACT.find(r => a <= r[0])[1];
  $('[data-age]').textContent = a; $('.needle').style.left = x + '%';
  if (f !== lastF) $('[data-fact]').textContent = lastF = f;
  if (k !== lastK) { lastK = k; const p = P[k]; $$('.uframe img').forEach((im, i) => im.classList.toggle('on', TINS[i] === k)); $('[data-pick]').innerHTML = `<img src="${p.img}" alt=""><div><strong>${p.n}</strong><br>Made for ${p.who}</div><button class="btn btn-red" data-add="${k}">Add ${inr(p.price)}</button>`; }
}
age.addEventListener('input', setAge); setAge();

/* ---------- finder ---------- */
const Q = [
  ['How are your periods these days?', [['Fairly regular', 'rutu'], ['Changing: early, late, heavier or skipped', 'rukh'], ['None for a year or more', 'sukoon'], ['I’m pregnant, trying or breastfeeding', 'stop']]],
  ['What would you most like help with?', [['Energy', 'energy'], ['The days before and during my period', 'days'], ['Sleep and mood', 'sleep'], ['Strong bones', 'bones']]],
  ['How do you want to start?', [['One tin, just to see', 'one'], ['Every month, for 20% off', 'sub'], ['A few sachets first', 'taster']]]
];
const quiz = $('[data-quiz]'); let ans = [];
const WHY = { energy: { rutu: 'It leads with a gentle iron and vitamin C, because bleeding uses up iron.', rukh: 'B12 and magnesium both help reduce tiredness.', sukoon: 'It supports sleep and bones, and better rest is where daytime energy starts.' }, days: { rutu: 'Magnesium, ginger and shatavari are there for exactly that week.', rukh: 'B6 helps regulate hormonal activity while your cycle is shifting.', sukoon: 'Your cycles are behind you, so this one looks after what comes next.' }, sleep: { rutu: 'Magnesium supports normal muscle and nerve function through the month.', rukh: 'Saffron and magnesium are both there for mood and sleep.', sukoon: 'Tulsi makes it an easy evening ritual.' }, bones: { rutu: 'Magnesium helps maintain normal bones, and this is the decade to build them.', rukh: 'Magnesium helps maintain normal bones as hormones shift.', sukoon: 'Calcium, D3 and K2 work together for bones as estrogen drops.' } };
function drawQuiz(focus) {
  const s = ans.length;
  if (ans[0] === 'stop') quiz.innerHTML = `<div class="st"><span>Please wait on this one</span><button data-back>Back</button></div><h3>Talk to your doctor first.</h3><p>Some herbs aren’t suitable while you’re pregnant, trying or breastfeeding. We would rather lose the sale than guess. Take our label to your next appointment.</p><div class="row"><a class="btn btn-ink" href="#inside">See the labels</a></div>`;
  else if (s < 3) quiz.innerHTML = `<div class="st"><span>Question ${s + 1} of 3</span>${s ? '<button data-back>Back</button>' : ''}</div><h3>${Q[s][0]}</h3><div>${Q[s][1].map(o => `<button class="opt" data-a="${o[1]}">${o[0]}</button>`).join('')}</div>`;
  else {
    const [k, w, h] = ans, p = P[k], cta = h === 'taster' ? ['taster', 0, 'Add the taster, ₹299'] : h === 'sub' ? [k, 1, `Start monthly, ${inr(p.price * .8)}`] : [k, 0, `Add ${p.n}, ${inr(p.price)}`];
    quiz.innerHTML = `<div class="st"><span>Your drink</span><button data-back>Back</button></div><div class="res"><img src="${p.img}" alt="${p.n} tin" width="800" height="1000"><div><h3>${p.n}, for ${p.who}</h3><p>${WHY[w][k]}</p><p>30-day money back if it isn’t for you.</p></div></div><div class="row"><button class="btn btn-red" data-add="${cta[0]}" ${cta[1] ? 'data-monthly' : ''}>${cta[2]}</button>${h === 'taster' ? `<button class="link-d" data-add="${k}">Or the full tin, ${inr(p.price)}</button>` : '<a class="link-d" href="#inside">See what’s inside</a>'}</div>`;
  }
  if (focus) { const h = $('h3', quiz); h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }); }
}
quiz.addEventListener('click', e => { const o = e.target.closest('[data-a]'); if (o) { ans.push(o.dataset.a); drawQuiz(1); } else if (e.target.closest('[data-back]')) { ans.pop(); drawQuiz(1); } });
drawQuiz();

/* ---------- label tabs ---------- */
const tabs = $('[data-tabs]'), lab = $('[data-label]');
tabs.innerHTML = TINS.map(k => `<button role="tab" id="t-${k}" data-t="${k}">${P[k].n}<span class="tl"> for ${P[k].who}</span></button>`).join('');
lab.id = 'label-panel';
function setTab(k, f) {
  const p = P[k];
  $$('button', tabs).forEach(b => { const on = b.dataset.t === k; b.setAttribute('aria-selected', on); b.setAttribute('aria-controls', 'label-panel'); b.tabIndex = on ? 0 : -1; if (on && f) b.focus(); });
  lab.setAttribute('aria-labelledby', 't-' + k);
  lab.innerHTML = `<div class="l" style="--c:${p.soft}"><img src="${p.img}" alt="${p.n} tin" width="800" height="1000" loading="lazy"></div><div class="r"><dl>${p.ing.map(i => `<div><dt>${i[0]}</dt><dd class="am">${i[1]}</dd><dd>${i[2]}</dd></div>`).join('')}</dl><p class="free">No added sugar, artificial colour or animal ingredients.</p><button class="btn btn-red" data-add="${k}">Add ${p.n}, ${inr(p.price)}</button></div>`;
}
tabs.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) setTab(b.dataset.t); });
tabs.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? 2 : 0; if (d) setTab(TINS[(TINS.indexOf(document.activeElement.dataset.t) + d) % 3], 1); });
setTab('rutu');

/* ---------- filling U ---------- */
const fill = $('.fill'), liq = $('.liq'), wk = $$('[data-weeks] li'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const LOW = 86, HIGH = 15; let level = -1, live = false;
new IntersectionObserver(([e]) => { live = e.isIntersecting; if (live) requestAnimationFrame(tick); }, { rootMargin: '100px' }).observe(fill);
function tick(t) {
  if (!live) return;
  const r = fill.getBoundingClientRect(), g = Math.max(0, Math.min(1, -(r.top - 68) / (r.height - innerHeight + 68))), to = Math.min(1, .1 + g * 1.05);
  level = level < 0 || calm ? to : level + (to - level) * .12;
  const y = LOW - (LOW - HIGH) * level, a = calm || level > .97 ? 0 : .45; let pts = '100% 100%,0% 100%';
  for (let i = 0; i <= 40; i++) pts += `,${i * 2.5}% ${(y + a * Math.sin(i * 1.1 + t / 420)).toFixed(2)}%`;
  liq.style.clipPath = `polygon(${pts})`;
  const w = Math.min(3, Math.floor(g * 4)); wk.forEach((l, i) => l.classList.toggle('on', i === w));
  requestAnimationFrame(tick);
}
$('[data-three]').addEventListener('click', () => add(lastK, { sub: true }));

/* ---------- home box ---------- */
const box = [['You', 'rutu'], ['Mum', 'sukoon'], ['Sister, daughter or friend', null]];
function drawBox(f) {
  $('[data-slots]').innerHTML = box.map(([w, k], i) => `<div class="slot" style="${k ? `--c:${P[k].soft}` : ''}"><h3>${w}</h3><div class="v">${k ? `<img src="${P[k].img}" alt="${P[k].n}">` : '<i>Pick a<br>drink</i>'}</div><div class="chips" role="group" aria-label="Drink for ${w}">${TINS.map(t => `<button data-b="${i},${t}" aria-pressed="${t === k}">${P[t].stage}</button>`).join('')}</div></div>`).join('');
  const s = box.map(b => b[1]).filter(Boolean), n = s.length, was = n * TIN, now = was * (1 - boxOff(n));
  $('[data-boxsum]').innerHTML = `<div><span class="pr">${inr(now)}</span>${now < was ? `<s>${inr(was)}</s>` : ''}</div><span>${n === 3 ? `You save ${inr(was - now)} and delivery is free.` : n === 2 ? 'Add a third tin and save 20% on the whole box.' : 'Pick two or more tins to start saving.'}</span><button class="btn btn-red" data-boxadd ${n ? '' : 'disabled'}>Add box to cart</button>`;
  if (f) $(`[data-b="${f}"]`).focus();
}
drawBox();

/* ---------- clicks ---------- */
document.addEventListener('click', e => {
  const c = s => e.target.closest(s); let b;
  if (b = c('[data-add]')) add(b.dataset.add, { sub: b.hasAttribute('data-monthly') });
  else if (b = c('[data-up]')) add(b.dataset.up, { quiet: true });
  else if (c('[data-open-cart]')) openCart();
  else if (c('[data-close-cart]') || e.target === cart) cart.close();
  else if (b = c('[data-q]')) { const [i, d] = b.dataset.q.split(',').map(Number); S.items[i].q += d; if (S.items[i].q < 1) S.items.splice(i, 1); draw(); ($(`[data-q="${i},${d}"]`) || $('[data-close-cart]')).focus(); }
  else if (b = c('[data-sub]')) { const i = +b.dataset.sub, it = S.items[i]; it.sub = !it.sub; const j = S.items.findIndex((o, x) => x !== i && o.k === it.k && !o.box && o.sub === it.sub); if (j > -1) { S.items[j].q += it.q; S.items.splice(i, 1); } draw(); }
  else if (b = c('[data-b]')) { const [i, k] = b.dataset.b.split(','); box[i][1] = box[i][1] === k ? null : k; drawBox(b.dataset.b); }
  else if (c('[data-boxadd]')) { const s = box.map(x => x[1]).filter(Boolean); s.length === 1 ? add(s[0]) : add('rutu', { box: s }); }
  else if (b = c('[data-demo]')) toast(b.dataset.demo);
  else if (c('[data-checkout]')) $('[data-cmsg]').textContent = 'Shopify checkout opens here once the store is live.';
  else if (c('.burger')) menu(!document.body.classList.contains('m-on'));
  if (c('#nav a')) menu(false);
});
document.addEventListener('change', e => { if (e.target.matches('[data-plain]')) { S.plain = e.target.checked; save(); } });
const menu = on => { document.body.classList.toggle('m-on', on); $('.head').classList.toggle('menu', on); $('.burger').setAttribute('aria-expanded', on); };
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
let tt; function toast(m) { const t = $('[data-toast]'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3200); }
$('[data-news]').addEventListener('submit', e => { e.preventDefault(); $('p', e.target).textContent = 'Thank you. This connects to your email tool at launch.'; });
new IntersectionObserver(([e]) => { const on = !e.isIntersecting; $('[data-sticky]').classList.toggle('on', on); document.body.classList.toggle('stk', on); }).observe($('.hero'));

/* ---------- layout notes for the client ---------- */
const N = {
  hero: ['One idea, one button.', 'The capital U is your brand story, so it is the first thing people see. Each tin carries its own price and + button, so a returning buyer can add to cart without scrolling.'],
  shop: ['Shop by stage, right after the hero.', 'She knows her stage before she knows a product name. We lead with “Periods” or “Menopause” and put the brand name second. Only three choices, each with one button.'],
  say: ['The taboo, made into something she does.', 'This is the part people remember and share. One portrait, one word at a time, like a magazine cover. It comes after the shop so it never blocks a buyer, and finishing it earns a real discount.'],
  years: ['She finds herself in the story.', 'Dragging to her own age makes it personal, and the matching drink sits right below. The age 46 fact is from an Indian Menopause Society survey, so this speaks to Indian women specifically.'],
  find: ['Help for anyone still unsure.', 'Three taps, no email wall. If she is pregnant we tell her to see a doctor. Turning one sale away earns trust with everyone else.'],
  inside: ['Proof before price doubts.', 'Exact amounts answer “what am I putting in my body?”. Biologica wins on this too. The buy button stays beside the label.'],
  weeks: ['Sets honest expectations.', 'People who expect change in a week give up in a week. The U fills over twelve weeks, which also makes the monthly plan feel sensible.'],
  vs: ['Answers “why not a cheap multivitamin?”', 'She will compare anyway. Doing it here keeps her on the page.'],
  reviews: ['Real words, close to the decision.', 'Each review links to the exact drink. These are samples and must be replaced with real reviews.'],
  box: ['Raises order value the Indian way.', 'Daughters buy for mothers. Two tins are already picked, so the easy next step is adding a third for 20% off.'],
  ask: ['Removes the last quiet worries.', 'Parcel privacy, heavy bleeding, thyroid tablets, refunds. These are the reasons women hesitate and rarely say so.'],
  last: ['A small yes for people not ready.', 'A ₹299 taster catches visitors who would otherwise leave, and credits towards the full tin.']
};
$$('[data-note]').forEach(s => { const [h, t] = N[s.dataset.note], d = document.createElement('aside'); d.className = 'note'; d.innerHTML = `<b>${h}</b> ${t}`; (s.matches('.fill') ? $('.fill-img') : s).prepend(d); });
const why = $('[data-why]'), notes = on => { document.body.classList.toggle('notes', on); why.setAttribute('aria-pressed', on); why.textContent = on ? 'Hide notes' : 'Why this layout?'; };
why.addEventListener('click', () => notes(!document.body.classList.contains('notes')));
if (/[?&]notes=1/.test(location.search)) notes(true);
draw();
})();
