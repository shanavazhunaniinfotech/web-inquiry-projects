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
const nav = $('[data-nav]'), hero = $('.hero'), sticky = $('[data-sticky]'), watch = $('[data-watch]'), fin = $('.fin'), bnd = $('.bund');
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

/* ---------- bundles ---------- */
{
  const ids = ['b1', 'b2', 'b3'], tabs = $('[data-tabs]'), pics = $$('[data-bund-pic] img'), stamp = $('.stamp'), add = $('[data-bund-add]');
  const names = [['oven', 'Vulcano oven'], ['table', 'Oven table'], ['cover', 'Weather cover'], ['peel', 'Pizza peel'], ['rotator', 'Pizza rotator'], ['rocker', 'Pizza rocker'], ['plate', 'Pizza plate']];
  tabs.innerHTML = ids.map(k => `<button role="radio" data-b="${k}"><span><b>${P[k].s}</b><small>${P[k].d}</small></span><span>${chf(P[k].p)}<s>${chf(P[k].was)}</s></span></button>`).join('');
  let cur = 'b1';
  const go = k => {
    cur = k; const b = P[k];
    $$('button', tabs).forEach(x => { const on = x.dataset.b === k; x.setAttribute('aria-checked', on); x.tabIndex = on ? 0 : -1; });
    pics.forEach((p, i) => p.classList.toggle('on', ids[i] === k));
    $('[data-bund-save]').textContent = chf(b.was - b.p); stamp.classList.add('pop'); setTimeout(() => stamp.classList.remove('pop'), 260);
    $('[data-incl]').innerHTML = names.map(([id, n]) => { const c = b.has.filter(x => x === id).length; return `<li class="${c ? '' : 'no'}">${icon(c ? 'check' : 'plus')}${c > 1 ? c + ' × ' : ''}${n}${c ? '' : '<span class="sprite"> not included</span>'}</li>`; }).join('');
    add.innerHTML = `Add ${b.s} for ${chf(b.p)} ${icon('arrow')}`;
  };
  radios(tabs, b => go(b.dataset.b)); add.onclick = () => addItem(cur); go('b1');
}

/* ---------- tools ---------- */
{
  const box = $('[data-strips]');
  box.innerHTML = ['table', 'peel', 'rotator', 'rocker', 'plate', 'cover'].map((k, i) => `<article class="strip${i ? '' : ' on'}"><img src="images/${P[k].img}.webp" alt="${P[k].n}" loading="lazy"><h3 class="strip__v" aria-hidden="true">${P[k].s}</h3><div class="strip__in"><div><h3>${P[k].s}</h3><p>${P[k].t}</p></div><button class="btn btn--butter btn--s" data-add="${k}" aria-label="Add ${P[k].n}, ${chf(P[k].p)}">${icon('plus')} ${chf(P[k].p)}</button></div></article>`).join('');
  const all = $$('.strip', box), wide = matchMedia('(min-width:761px)');
  const go = s => all.forEach(x => x.classList.toggle('on', x === s));
  all.forEach(s => { s.addEventListener('mouseenter', () => wide.matches && go(s)); s.addEventListener('click', () => go(s)); s.tabIndex = 0; s.addEventListener('focus', () => go(s)); s.setAttribute('aria-label', P[$('[data-add]', s).dataset.add].n); });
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
