(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const chf = n => 'CHF ' + n.toLocaleString('en-US');
const icon = n => `<svg class="i"><use href="#i-${n}"/></svg>`;
const body = document.body;

/* Products: names, prices and contents as on moedpizzaovens.com, December 2026 */
const P = {
  oven:   { n: 'Vulcano, dark grey', p: 699, img: 'oven-terrace', has: ['oven'] },
  table:  { n: 'Pizza Oven Table', s: 'Table', p: 299, img: 'table', has: ['table'], t: 'Solid base, hooks for gear and wheels to go.' },
  peel:   { n: 'Pizza Peel', s: 'Peel', p: 49, img: 'peel', has: ['peel'], t: 'Don’t drop the dough. Grab your peel, let’s go.' },
  rotator:{ n: 'Pizza Rotator', s: 'Rotator', p: 49, img: 'rotator', has: ['rotator'], t: 'Turn the pizza every 20 to 30 seconds without lifting it.' },
  rocker: { n: 'Pizza Rocker', s: 'Rocker', p: 29, img: 'rocker', has: ['rocker'], t: 'Grab the wood and rock the steel.' },
  plate:  { n: 'Pizza Plate', s: 'Plate', p: 35, img: 'plate', has: ['plate'], t: 'Wooden board with cutting lines for even slices.' },
  cover:  { n: 'All Weather & UV Cover', s: 'Cover', p: 35, img: 'cover', has: ['cover'], t: 'Beats the sun and the wet. Just cover up and you’re set.' },
  b1: { n: 'Ultimate Oven Bundle', s: 'Ultimate', d: 'Oven, table, cover', p: 829, was: 1030, img: 'bundle-1', has: ['oven', 'table', 'cover'] },
  b2: { n: 'Ultimate Bundle Deluxe', s: 'Deluxe', d: 'Plus all four tools', p: 959, was: 1195, img: 'bundle-2', has: ['oven', 'table', 'cover', 'peel', 'rotator', 'rocker', 'plate'] },
  b3: { n: 'Ultimate Bundle For 2', s: 'For two', d: 'Deluxe with a second plate', p: 989, was: 1230, img: 'bundle-3', has: ['oven', 'table', 'cover', 'peel', 'rotator', 'rocker', 'plate', 'plate'] }
};

/* ---------- intro ---------- */
const pre = $('[data-preheat]');
if (pre && !calm) {
  let seen; try { seen = sessionStorage.moed; sessionStorage.moed = 1; } catch (e) {}
  if (seen || scrollY > 100) pre.classList.add('done');
  else {
    const num = $('[data-preheat-num]'), t0 = performance.now(), D = 1000;
    (function f(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / D));
      num.textContent = Math.round(20 + 480 * (1 - (1 - k) ** 2));
      if (k < 1) requestAnimationFrame(f); else pre.classList.add('go');
    })(t0);
    setTimeout(() => pre.classList.add('done'), D + 1150);
  }
}

/* ---------- nav, menu ---------- */
const nav = $('[data-nav]'), hero = $('.hero'), sticky = $('[data-sticky]'), watch = $('[data-watch]'), fin = $('.fin'), bnd = $('.kit');
const onScroll = () => {
  nav.classList.toggle('solid', scrollY > hero.offsetHeight - 60);
  const on = watch.getBoundingClientRect().bottom < 0 && fin.getBoundingClientRect().top > innerHeight * .8 && !(bnd.getBoundingClientRect().top < innerHeight * .7 && bnd.getBoundingClientRect().bottom > innerHeight * .4);
  sticky.classList.toggle('on', on); sticky.inert = !on;
};
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
const panel = $('[data-menu-panel]'), burger = $('[data-menu]');
const setMenu = o => { body.classList.toggle('menu-open', o); body.classList.toggle('lock', o); panel.inert = !o; panel.setAttribute('aria-hidden', !o); burger.setAttribute('aria-expanded', o); };
burger.onclick = () => setMenu(!body.classList.contains('menu-open'));
$$('a', panel).forEach(a => a.onclick = () => setMenu(false));

/* ---------- headings + lazy video ---------- */
const seenIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seenIO.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('.h1').forEach(h => { const w = document.createElement('div'); h.before(w); w.append(h); h.classList.add('rv'); if (h.closest('.fin')) w.style.gridColumn = '1/-1'; new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { h.classList.add('in'); o.disconnect(); } }, { rootMargin: '0px 0px -8% 0px' }).observe(w); });
$$('.batch').forEach(b => seenIO.observe(b));
const play = v => { if (!calm) v.play().catch(() => {}); };
const vidIO = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? play(e.target) : e.target.pause()));
$$('video[data-lazy]').forEach(v => vidIO.observe(v));
if (calm) $('.hero__v').pause(); else vidIO.observe($('.hero__v'));

/* ---------- turn the oven ---------- */
{
  const el = $('[data-turn]'), im = $$('.turn__stage img', el), dots = $('[data-turn-dots]');
  let i = 2, start = null;
  dots.innerHTML = im.map((_, k) => `<button tabindex="-1" aria-label="View ${k + 1}"></button>`).join('');
  const go = k => { i = Math.max(0, Math.min(4, k)); im.forEach((x, j) => x.classList.toggle('on', j === i)); [...dots.children].forEach((x, j) => x.setAttribute('aria-pressed', j === i)); el.setAttribute('aria-valuenow', i + 1); };
  [...dots.children].forEach((b, k) => b.onclick = () => go(k));
  el.addEventListener('pointerdown', e => { if (!e.target.closest('button')) { start = { x: e.clientX, i }; el.setPointerCapture(e.pointerId); } });
  el.addEventListener('pointermove', e => { if (start) go(start.i - Math.round((e.clientX - start.x) / 85)); });
  ['pointerup', 'pointercancel'].forEach(t => el.addEventListener(t, () => start = null));
  el.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); go(i + d); } });
  go(2);
}

/* ---------- gas pressure by country ---------- */
const GAS = { Austria: 50, Belgium: 30, Denmark: 30, Finland: 30, France: 30, Germany: 50, Ireland: 30, Italy: 30, Netherlands: 30, Norway: 30, Poland: 37, Spain: 30, Sweden: 30, Switzerland: 50, 'United Kingdom': 30 };
const sel = $('[data-country]'), out = $('[data-mbar]');
sel.innerHTML = Object.keys(GAS).map(c => `<option${c === 'Switzerland' ? ' selected' : ''}>${c}</option>`).join('');
const mbar = () => GAS[sel.value];
sel.onchange = () => { out.innerHTML = `<b>${mbar()}</b> mbar`; render(); };

/* ---------- pizza style coach ---------- */
{
  const S = {
    NAP: { n: 'Neapolitan', amb: 500, st: 450, f: 'Stone at 450 to 500 °C. Bakes in 60 to 90 seconds.', sec: 90 },
    NYS: { n: 'New York', amb: 350, st: 325, f: 'Stone at 300 to 350 °C. Bakes in 3 to 5 minutes.', sec: 240 },
    DET: { n: 'Detroit', amb: 350, st: 310, f: 'In the pan at 300 to 350 °C. Give it 3 to 5 minutes.', sec: 270 },
    SIC: { n: 'Sicilian', amb: 340, st: 300, f: 'In the pan at 300 to 350 °C. Give it 3 to 5 minutes.', sec: 300 }
  };
  const box = $('[data-styles]'), fact = $('[data-fact]'), btn = $('[data-launch]'), vul = $('[data-vulc]'), timer = $('[data-timer]');
  const lamps = $$('[data-lamp]'), segs = { amb: $('[data-seg=amb]'), stone: $('[data-seg=stone]') };
  const poly = ['10,2 34,2 30,8 14,8', '36,4 36,32 30,28 30,10', '36,38 36,66 30,60 30,42', '10,68 34,68 30,62 14,62', '8,38 8,66 14,60 14,42', '8,4 8,32 14,28 14,10', '11,35 15,32 29,32 33,35 29,38 15,38'];
  const map = ['012345', '12', '01643', '01623', '5612', '05623', '056234', '012', '0123456', '012356'];
  Object.values(segs).forEach(s => s.innerHTML = Array(3).fill(`<svg viewBox="4 0 36 70">${poly.map(p => `<polygon points="${p}"/>`).join('')}</svg>`).join(''));
  const show = (s, v) => { const d = String(Math.round(v)).padStart(3, ' '); [...s.children].forEach((g, i) => [...g.children].forEach((p, k) => p.classList.toggle('l', d[i] !== ' ' && map[+d[i]].includes(k)))); };
  let cur = 'NAP', amb = 20, st = 20, state = 'cold', run = 0;
  const paint = () => { show(segs.amb, amb); show(segs.stone, st); vul.style.setProperty('--heat', Math.max(0, Math.min(1, (st - 20) / 400)).toFixed(3)); };
  const anim = (ms, step, end) => { const id = ++run, t0 = performance.now(); if (calm) { step(1); return end && end(); } (function f(t) { if (id !== run) return; const k = Math.min(1, Math.max(0, (t - t0) / ms)); step(k); k < 1 ? requestAnimationFrame(f) : end && end(); })(t0); };
  const lamp = c => lamps.forEach(l => { l.classList.toggle('lit', l.dataset.lamp === cur && c !== ''); l.classList.toggle('blink', l.dataset.lamp === cur && c === 'blink'); });
  const heat = () => {
    const s = S[cur], a0 = amb, s0 = st; state = 'heat'; timer.hidden = true; btn.disabled = true; btn.textContent = 'Heating…'; lamp('');
    anim(1800, k => { const e = 1 - (1 - k) ** 3; amb = a0 + (s.amb - a0) * Math.min(1, e * 1.08); st = s0 + (s.st - s0) * e; paint(); },
      () => { state = 'ready'; lamp('blink'); btn.disabled = false; btn.textContent = `Ready. Launch the ${s.n}`; });
  };
  const bake = () => {
    const s = S[cur], big = $('b', timer), unit = $('span', timer); state = 'bake'; lamp('on'); btn.disabled = true; btn.textContent = 'Baking…'; timer.hidden = false; unit.textContent = 'seconds';
    anim(3600, k => { big.textContent = Math.ceil(s.sec * (1 - k)); }, () => { big.textContent = 'Fatto!'; unit.textContent = 'Out it comes'; state = 'done'; btn.disabled = false; btn.textContent = 'Bake another'; });
  };
  const pick = (c, go) => { cur = c; $$('button', box).forEach(b => { const on = b.dataset.s === c; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; }); fact.textContent = S[c].f; if (go) heat(); };
  box.innerHTML = Object.entries(S).map(([k, s]) => `<button role="radio" data-s="${k}">${s.n}</button>`).join('');
  radios(box, b => pick(b.dataset.s, true));
  btn.onclick = () => state === 'ready' ? bake() : state === 'done' ? (timer.hidden = true, state = 'ready', lamp('blink'), btn.textContent = `Ready. Launch the ${S[cur].n}`) : heat();
  pick('NAP'); paint();
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); if (state === 'cold') heat(); } }, { threshold: .45 }).observe(vul);
}
function radios(box, cb) {
  box.addEventListener('click', e => { const b = e.target.closest('[role=radio]'); if (b) cb(b); });
  box.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const l = $$('[role=radio]', box), n = l[(l.indexOf(document.activeElement) + d + l.length) % l.length]; n.focus(); cb(n); });
}

/* ---------- inside ---------- */
{
  const arts = $$('[data-parts] article'), pins = $$('[data-part]');
  let vis = false, cur = 0;
  const go = k => { cur = k; arts.forEach((a, i) => { const o = i === k; a.classList.toggle('open', o); $('button', a).setAttribute('aria-expanded', o); const v = $('video', a); o && vis ? play(v) : v.pause(); }); pins.forEach((p, i) => p.classList.toggle('on', i === k)); };
  arts.forEach((a, i) => $('button', a).onclick = () => go(i)); pins.forEach((p, i) => p.onclick = () => go(i));
  new IntersectionObserver(e => { vis = e[0].isIntersecting; go(cur); }).observe($('[data-parts]')); go(0);
}

/* ---------- drawn pizza, six slices to match the cutting lines on the MOED plate ---------- */
const slice = i => {
  const pt = (r, a) => { const t = a * Math.PI / 180; return `${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`; };
  const wob = [3, -2, 4, 0, -3, 2], a0 = -30, a1 = 30, R = 214 + wob[i % 6];
  const wedge = (r, g) => `M${pt(g, 0)}L${pt(r, a0 + g / 4)}A${r} ${r} 0 0 1 ${pt(r, a1 - g / 4)}Z`;
  const m = [[[92, -8, 25], [148, 14, 22], [150, -17, 17]], [[78, 6, 19], [142, -14, 26], [154, 16, 16]], [[104, 10, 25], [152, -12, 20], [62, -6, 12]]][i % 3];
  const l = [[118, 17, 40], [116, -19, -30], [158, 3, 80]][i % 3];
  return `<path d="${wedge(R, 3)}" fill="#dc9a50"/>
    ${[[-21, 13], [-9, 7], [6, 12], [20, 8]].map(([a, r], k) => `<ellipse cx="${pt(R - 9, a + wob[(i + k) % 6]).split(' ')[0]}" cy="${pt(R - 9, a + wob[(i + k) % 6]).split(' ')[1]}" rx="6" ry="${r}" transform="rotate(${a} ${pt(R - 9, a + wob[(i + k) % 6])})" fill="${k % 2 ? '#8d4f22' : '#5b2f16'}" opacity=".85"/>`).join('')}
    <path d="${wedge(R - 25, 5)}" fill="#b92c12"/><path d="${wedge(R - 34, 9)}" fill="#d9431f"/>
    ${m.map(([r, a, s]) => `<ellipse cx="${pt(r, a).split(' ')[0]}" cy="${pt(r, a).split(' ')[1]}" rx="${s}" ry="${s * .8}" transform="rotate(${a * 5} ${pt(r, a)})" fill="#fbf0d4"/><ellipse cx="${pt(r - 4, a).split(' ')[0]}" cy="${pt(r, a).split(' ')[1]}" rx="${s * .45}" ry="${s * .3}" fill="#f1cf8a"/>`).join('')}
    <g transform="translate(${pt(l[0], l[1])}) rotate(${l[2]})"><path d="M-23 0Q0-19 23 0Q0 19-23 0Z" fill="#3c6b3f"/><path d="M-18 0H18" stroke="#89ad72" stroke-width="2"/></g>`;
};
const pizza = () => [0, 1, 2, 3, 4, 5].map(i => `<g transform="rotate(${i * 60 - 60})">${slice(i)}</g>`).join('');

/* ---------- trust arches ---------- */
$$('[data-in]').forEach(e => seenIO.observe(e));

/* ---------- cold to crust ---------- */
{
  const box = $('[data-run]'), r = $('[data-range]'), clock = $('[data-clock]'), temp = $('[data-temp]'), stage = $('[data-stage]');
  $('[data-puck]').innerHTML = `<svg viewBox="-222 -222 444 444">${pizza()}</svg>`; $('[data-pizza]').innerHTML = pizza();
  let raf;
  const set = m => {
    box.style.setProperty('--k', m / 16.5); const s = Math.round(m * 60);
    clock.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    temp.textContent = Math.round(20 + 480 * Math.min(1, m / 15)) + '°';
    const st = m < .05 ? 'Turn the dial' : m < 15 ? 'Heating up' : m < 16.5 ? 'Ninety seconds of baking' : 'Pizza’s out';
    if (stage.textContent !== st) stage.textContent = st;
    r.setAttribute('aria-valuetext', `${clock.textContent}, ${temp.textContent}`);
  };
  r.addEventListener('input', () => { cancelAnimationFrame(raf); set(+r.value); });
  set(0);
  new IntersectionObserver((e, o) => {
    if (!e[0].isIntersecting) return; o.disconnect();
    if (calm) { r.value = 16.5; return set(16.5); }
    const t0 = performance.now();
    (function f(t) { const x = Math.max(0, t - t0) / 1000, m = x < 2.8 ? 15 * (1 - (1 - x / 2.8) ** 2) : Math.min(16.5, 15 + (x - 2.8) * .8); r.value = m; set(m); if (m < 16.5) raf = requestAnimationFrame(f); })(t0);
  }, { threshold: .5 }).observe(box);
}

/* ---------- setup builder ---------- */
{
  const ids = ['oven', 'b1', 'b2', 'b3'], stage = $('[data-kit-stage]'), steps = $('[data-kit-steps]'), price = $('[data-kit-price]'), was = $('[data-kit-was]'), line = $('[data-kit-line]'), add = $('[data-kit-add]');
  const items = [['oven', 'Vulcano oven', 'turn-3'], ['table', 'Table', 'cut-table'], ['cover', 'Cover', 'cut-cover'], ['peel', 'Peel', 'cut-peel'], ['rotator', 'Rotator', 'cut-rotator'], ['rocker', 'Rocker', 'cut-rocker'], ['plate', 'Plate', 'cut-plate']];
  const say = {
    oven: 'The Vulcano on its own. It comes in two boxes and takes minutes to put together.',
    b1: 'Table and cover for CHF 130 more. On their own they cost CHF 334.',
    b2: 'All four tools for another CHF 130. On their own they cost CHF 162.',
    b3: 'A second plate for CHF 30, so nobody waits for a slice.'
  };
  stage.innerHTML = items.map(([k, n, img], i) => `<li style="--n:${i}" data-k="${k}"><img src="images/${img}.webp" alt="" loading="lazy"><span>${n}</span>${k === 'plate' ? '<u>2×</u>' : ''}</li>`).join('');
  steps.innerHTML = [['oven', 'Just the oven'], ['b1', 'Ultimate'], ['b2', 'Deluxe'], ['b3', 'For two']].map(([k, n]) => `<button role="radio" data-b="${k}"><b>${n}</b>${chf(P[k].p)}</button>`).join('');
  let cur, shown = 699, id = 0;
  const go = k => {
    cur = k; const b = P[k], from = shown, me = ++id, t0 = performance.now();
    $$('button', steps).forEach(x => { const on = x.dataset.b === k; x.setAttribute('aria-checked', on); x.tabIndex = on ? 0 : -1; });
    steps.style.setProperty('--s', ids.indexOf(k));
    $$('li', stage).forEach(l => { const c = b.has.filter(x => x === l.dataset.k).length; l.classList.toggle('on', c > 0); l.classList.toggle('two', c > 1); $('span', l).title = c ? '' : 'Not included'; });
    was.textContent = b.was ? chf(b.was) : ''; line.textContent = say[k];
    add.innerHTML = `${b.was ? `Add it and save ${chf(b.was - b.p)}` : 'Add the oven'} ${icon('arrow')}`;
    (function f(t) { if (me !== id) return; const q = calm ? 1 : Math.min(1, Math.max(0, t - t0) / 500); shown = Math.round(from + (b.p - from) * (1 - (1 - q) ** 3)); price.textContent = chf(shown); if (q < 1) requestAnimationFrame(f); })(t0);
  };
  radios(steps, b => go(b.dataset.b)); add.onclick = () => addItem(cur);
  stage.onclick = e => { const l = e.target.closest('li:not(.on)'); if (l) go(['table', 'cover'].includes(l.dataset.k) ? 'b1' : 'b2'); };
  go('oven');
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); if (cur === 'oven') go('b1'); } }, { threshold: .5 }).observe(stage);
}

/* ---------- tools on the rail ---------- */
{
  const tag = (k, r = 0) => `<button class="tag" style="--r:${r}deg" data-add="${k}" aria-label="Add ${P[k].n}, ${chf(P[k].p)}"><span><b>${P[k].s}</b>${chf(P[k].p)}</span><i>${icon('plus')}</i></button>`;
  const hang = $('[data-hang]'), words = $('[data-words]');
  hang.innerHTML = [['peel', -3], ['rotator', 2], ['rocker', -2], ['plate', 3]].map(([k, r]) => `<article class="tool tool--${k}" data-t="${k}"><div class="tool__sw"><svg viewBox="0 0 22 46"><path d="M4 14C4 0 18 0 18 10S4 28 4 36s14 8 14-2"/></svg><img src="images/cut-${k}.webp" alt="${P[k].n}" loading="lazy"></div>${tag(k, r)}</article>`).join('');
  $('[data-side]').innerHTML = ['table', 'cover'].map(k => `<article><img src="images/cut-${k}.webp" alt="${P[k].n}" loading="lazy">${tag(k)}</article>`).join('');
  const swing = t => { t.classList.remove('sw'); void t.offsetWidth; t.classList.add('sw'); };
  $$('.tool', hang).forEach((t, i) => {
    const w = $(`[data-w=${t.dataset.t}]`, words);
    t.addEventListener('mouseenter', () => { w.classList.add('hot'); swing(t); }); t.addEventListener('mouseleave', () => w.classList.remove('hot'));
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); setTimeout(() => swing(t), i * 130); } }, { threshold: .4 }).observe(t);
  });
  $('[data-add-all]').onclick = () => { ['peel', 'rotator', 'rocker', 'plate'].forEach(k => cart[k] = (cart[k] || 0) + 1); render(); cBody.scrollTop = 0; setCart(true); };
}

/* ---------- story chapters ---------- */
{
  const sec = $('[data-tale]'), v = $('video', sec), bs = $$('.tale__ch button', sec), T = [0, 3.9, 7.8, 11.7, 15.5];
  const tick = () => { const t = v.currentTime; bs.forEach((b, i) => { const p = Math.max(0, Math.min(1, (t - T[i]) / (T[i + 1] - T[i]))); b.style.setProperty('--p', p); b.classList.toggle('on', t >= T[i] && t < T[i + 1]); }); if (!v.paused) requestAnimationFrame(tick); };
  v.addEventListener('playing', tick); v.addEventListener('seeked', tick);
  bs.forEach((b, i) => b.onclick = () => { const go = () => { v.currentTime = T[i] + .02; play(v); }; if (v.readyState) go(); else { v.addEventListener('loadedmetadata', go, { once: true }); v.load(); } });
  vidIO.observe(v);
}

/* ---------- burning questions ---------- */
{
  const Q = [
    ['Delivery', 'When will my oven arrive?', 'Batch 1 leaves our EU warehouse in mid-January with FedEx tracking, then takes 3 to 5 days. The Vulcano comes in two boxes, so they can arrive a day apart.'],
    ['Gas hose', 'Is the hose and regulator included?', 'No. Gas fittings differ from country to country, so you buy a certified hose and regulator locally that fits your bottle. Our guide shows exactly what to ask for.', ['Open the guide', 'https://moedpizzaovens.com/pages/gashose-regulator-information']],
    ['Setup', 'Is it hard to set up?', 'It takes a few minutes. Attach the four feet, set the dome on the base, slide in the stone, then connect gas and a USB power bank. You also need one AA battery for the igniter.', ['Watch the unboxing', 'https://moedpizzaovens.com/pages/unboxing-video-moed-vulcano']],
    ['Not just pizza', 'Can I cook more than pizza?', 'Yes. Sear a ribeye in a preheated cast-iron skillet, roast whole fish, char vegetables, or bake bread in the heat that is left.'],
    ['Warranty', 'How does 2+1 years work?', 'Every MOED product has a full two-year warranty. Register it within 60 days of purchase and you get the third year free.', ['Extend my warranty', 'https://moedpizzaovens.com/pages/extend-your-warranty']],
    ['Pizza parties', 'How long between pizzas?', 'About as long as it takes to stretch the next dough ball. The stone is back at temperature 60 to 90 seconds after each pizza.']
  ];
  const svg = $('[data-slices]'), tabs = $('[data-tabs]'), slip = $('[data-slip]');
  svg.innerHTML = Q.map((q, i) => { const a = i * 60 - 60, t = a * Math.PI / 180; return `<g class="slice" data-i="${i}" style="--x:${Math.cos(t).toFixed(3)};--y:${Math.sin(t).toFixed(3)}"><g transform="rotate(${a})">${slice(i)}</g><circle class="pin" r="22" cx="${(112 * Math.cos(t)).toFixed(1)}" cy="${(112 * Math.sin(t)).toFixed(1)}"/><text x="${(112 * Math.cos(t)).toFixed(1)}" y="${(112 * Math.sin(t) + 9.5).toFixed(1)}">${i + 1}</text></g>`; }).join('');
  svg.setAttribute('aria-hidden', 'true');
  tabs.innerHTML = Q.map((q, i) => `<button role="tab" id="q${i}" aria-controls="slip" data-i="${i}">${i + 1}. ${q[0]}</button>`).join('');
  const bs = $$('button', tabs), sl = $$('.slice', svg);
  let cur = 0;
  const go = (i, move) => {
    cur = (i + 6) % 6; const q = Q[cur];
    bs.forEach((b, k) => { b.setAttribute('aria-selected', k === cur); b.tabIndex = k === cur ? 0 : -1; }); sl.forEach((s, k) => s.classList.toggle('on', k === cur));
    slip.setAttribute('aria-labelledby', 'q' + cur);
    slip.innerHTML = `<h3>${q[1]}</h3><p>${q[2]}</p>${q[3] ? `<a class="link" href="${q[3][1]}" target="_blank" rel="noopener">${q[3][0]} ${icon('arrow')}</a>` : ''}`;
    if (move) tabs.scrollTo({ left: bs[cur].offsetLeft - tabs.offsetLeft - 20, behavior: calm ? 'auto' : 'smooth' });
  };
  tabs.onclick = e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i, 1); };
  tabs.onkeydown = e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); go(cur + d, 1); bs[cur].focus(); } };
  svg.onclick = e => { const g = e.target.closest('.slice'); if (g) go(+g.dataset.i, 1); };
  go(0);
}

/* ---------- cart ---------- */
const cart = {}, cBody = $('[data-cart-body]'), cFoot = $('[data-cart-foot]'), cEl = $('[data-cart]');
let lastFocus;
const setCart = o => { if (o) { lastFocus = document.activeElement; setMenu(false); } body.classList.toggle('cart-open', o); body.classList.toggle('lock', o); cEl.inert = !o; if (o) $('[data-cart-close]', cEl).focus({ preventScroll: true }); else lastFocus && lastFocus.focus({ preventScroll: true }); };
function addItem(k) { cart[k] = (cart[k] || 0) + 1; render(); cBody.scrollTop = 0; setCart(true); }
const owned = () => Object.keys(cart).flatMap(k => P[k].has);
/* Finds the bundle that saves the most compared with what is in the cart, or costs little extra for more gear */
function deal() {
  if (['b1', 'b2', 'b3'].some(k => cart[k]) || !cart.oven) return null;
  const tools = ['peel', 'rotator', 'rocker', 'plate'].some(k => cart[k]);
  const k = tools ? 'b2' : 'b1', repl = [...new Set(P[k].has)].filter(x => cart[x]);
  const now = repl.reduce((s, x) => s + P[x].p, 0), diff = P[k].p - now, news = P[k].has.filter(x => !cart[x]).map(x => P[x].s.toLowerCase());
  const list = news.length > 1 ? news.slice(0, -1).join(', ') + ' and ' + news.at(-1) : news[0];
  return { k, repl, diff, list };
}
function render() {
  const ks = Object.keys(cart), n = ks.reduce((s, k) => s + cart[k], 0);
  $$('[data-count]').forEach(x => x.textContent = n);
  if (!n) {
    cBody.innerHTML = `<div class="empty"><img src="images/turn-3.webp" alt=""><p>Nothing in here yet. Start with the oven.</p><button class="btn btn--ember btn--w" data-add="oven">Vulcano, CHF 699</button><button class="btn btn--dark btn--w" data-add="b1">With table and cover, CHF 829</button></div>`;
    cFoot.hidden = true; return;
  }
  const have = owned(), toolsN = ['peel', 'rotator', 'rocker', 'plate'].filter(t => have.includes(t)).length;
  const steps = [['oven', 'Oven', have.includes('oven')], ['table', 'Table', have.includes('table')], ['cover', 'Cover', have.includes('cover')], ['tools', 'Tools', toolsN > 0]];
  const done = steps.filter(s => s[2]).length, miss = steps.filter(s => !s[2]).map(s => s[1].toLowerCase());
  const run = steps.findIndex(s => !s[2]), p = run < 0 ? 1 : Math.max(0, run - 1) / 3;
  const d = deal(), ups = ['table', 'cover', 'peel', 'rotator', 'rocker', 'plate'].filter(k => !have.includes(k)).sort((a, b) => 0).slice(0, 4);
  const oven = have.includes('oven');
  cBody.innerHTML = `
    <ul class="track" style="--p:${p}">${steps.map(s => `<li class="${s[2] ? 'ok' : ''}"><span>${icon(s[0])}</span>${s[1]}</li>`).join('')}</ul>
    <p class="track__msg">${done === 4 ? 'Your setup is complete. Just add dough.' : done === 3 ? `Only the ${miss[0]} missing.` : `${done} of 4 parts of a full setup.`}</p>
    ${ks.map(k => { const x = P[k], b = x.has.length > 1; return `<div class="line"><img src="images/${x.img}.webp" alt=""><div><b>${x.n}</b><small>${x.has.includes('oven') ? mbar() + ' mbar, for ' + sel.value : ''}${b ? '<br>' + x.d : ''}</small><div class="qty"><button data-q="${k}" data-d="-1" aria-label="Remove one ${x.n}">−</button><span>${cart[k]}</span><button data-q="${k}" data-d="1" aria-label="Add one ${x.n}">+</button></div></div><div class="line__p">${x.was ? `<s>${chf(x.was * cart[k])}</s>` : ''}${chf(x.p * cart[k])}</div></div>`; }).join('')}
    ${d ? `<div class="deal"><div><h3>${d.diff > 0 ? `${d.list} for ${chf(d.diff)} more` : `Pay ${chf(-d.diff)} less`}</h3><p>${d.diff > 0 ? `Switch to the ${P[d.k].n} and save ${chf(P[d.k].was - P[d.k].p)}.` : `The ${P[d.k].n} has all of this${d.list ? ', plus ' + d.list : ''}.`}</p><button class="btn btn--butter btn--s" data-swap="${d.k}">Switch to bundle</button></div><img src="images/${P[d.k].img}.webp" alt=""></div>` : ''}
    ${ups.length ? `<div class="ups"><h3>${oven ? 'Goes with your oven' : 'Goes well with it'}</h3><ul>${(oven ? ups : ['oven', ...ups.slice(0, 3)]).map(k => `<li><img src="images/${P[k].img}.webp" alt=""><div><span><b>${P[k].s || 'Vulcano oven'}</b><small>${chf(P[k].p)}</small></span><button data-add="${k}" aria-label="Add ${P[k].n}">${icon('plus')}</button></div></li>`).join('')}</ul></div>` : ''}`;
  const sum = ks.reduce((s, k) => s + P[k].p * cart[k], 0), save = ks.reduce((s, k) => s + (P[k].was ? P[k].was - P[k].p : 0) * cart[k], 0);
  cFoot.hidden = false;
  cFoot.innerHTML = `${save ? `<div class="sum sum--s"><span>Bundle saving</span><span>${chf(save)}</span></div>` : ''}<div class="sum"><span>Subtotal, tax included</span><b>${chf(sum)}</b></div><button class="btn btn--ember btn--w" data-checkout>Checkout ${icon('arrow')}</button><p>${oven ? 'Ships mid-January. Buy your hose and regulator locally.' : 'Tracked shipping, calculated at checkout.'}</p>`;
}
document.addEventListener('click', e => {
  const t = e.target, a = t.closest('[data-add]'), q = t.closest('[data-q]'), s = t.closest('[data-swap]');
  if (a) return addItem(a.dataset.add);
  if (q) { const k = q.dataset.q, d = q.dataset.d; cart[k] += +d; if (cart[k] < 1) delete cart[k]; render(); const b = $(`[data-q="${k}"][data-d="${d}"]`) || $('[data-cart-close]', cEl); return b.focus({ preventScroll: true }); }
  if (s) { const d = deal(); d.repl.forEach(k => { if (--cart[k] < 1) delete cart[k]; }); cart[d.k] = 1; render(); cBody.scrollTop = 0; $('[data-cart-close]', cEl).focus({ preventScroll: true }); return; }
  if (t.closest('[data-cart-open]')) return setCart(true);
  if (t.closest('[data-cart-close]')) return setCart(false);
  if (t.closest('[data-checkout]')) return toast('Design preview. The live store opens Shopify checkout here.');
  if (t.closest('[data-film]')) { film.showModal(); fv.play().catch(() => {}); }
});
const film = $('[data-film-dialog]'), fv = $('video', film);
film.addEventListener('close', () => fv.pause());
film.addEventListener('click', e => { if (e.target === film || e.target.closest('[data-film-close]')) film.close(); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (body.classList.contains('cart-open')) setCart(false); if (body.classList.contains('menu-open')) setMenu(false); }
  if (e.key === 'Tab' && body.classList.contains('cart-open')) { const f = $$('button,a', cEl).filter(x => x.offsetParent), l = f.at(-1); if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); l.focus(); } else if (!e.shiftKey && document.activeElement === l) { e.preventDefault(); f[0].focus(); } }
});
let tt; function toast(m) { const t = $('[data-toast]'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3400); }
$('[data-news]').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('Design preview. On the live store your 10% code goes out by email.'); });
render();
})();
