/* Essentially Dance — Concept V2 "Fresh Aqua" */
(() => {
const D = window.ED, $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const A = '../assets/', money = n => '$' + Math.round(n).toLocaleString('en-AU');
const hasGsap = typeof gsap !== 'undefined'; if (hasGsap) gsap.registerPlugin(ScrollTrigger);
const COLORS = ['#d4f2ef', '#e3defc', '#ffe4dd', '#ffe8a3', '#d6ecff', '#dff6e4', '#ffd9ec', '#e8f0c8', '#fde2c8'];
const LV = Object.fromEntries(D.levels.map(l => [l.id, l]));
const ttLevel = id => id === 'adv' ? 'sen' : id;
const ageLevel = a => a <= 3 ? 'll' : a <= 6 ? 'lnl' : a <= 8 ? 'jun' : a <= 12 ? 'int' : a <= 15 ? 'sen' : 'adv';
const levelFee = (id, a) => id === 'int' ? (a <= 10 ? 480 : 490) : LV[id].fee;
const ADDONS = [
  { id: 'a-acro', n: 'Acro', d: '60 min · theatrical', p: 245, img: '529bbe' },
  { id: 'a-hh', n: 'Hip Hop', d: '45 min · theatrical', p: 185, img: '1989d9' },
  { id: 'a-tj', n: 'Tap & Jazz', d: '45 min · theatrical', p: 185, img: '244e85' },
  { id: 'a-lyr', n: 'Lyrical', d: '60 min · theatrical', p: 245, img: '32e03d' },
  { id: 'a-con', n: 'Contemporary', d: '60 min · theatrical', p: 245, img: '07fb78' },
  { id: 'a-pt', n: 'Pointe', d: '45 min · ballet', p: 125, img: '97c659' },
  { id: 'a-pv', n: 'Private lesson', d: '30 min', p: 40, img: 'd54bbb' }
];

/* smooth scroll + anchors */
let lenis = null;
if (typeof Lenis !== 'undefined' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  lenis = new Lenis({ lerp: .1 });
  if (hasGsap) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
}
const goTo = s => { const el = $(s); if (!el) return; lenis ? lenis.scrollTo(el, { offset: -90 }) : el.scrollIntoView({ behavior: 'smooth' }); };
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href'); if (id.length < 2) return;
  e.preventDefault(); closeMenu(); if (a.hasAttribute('data-close-bag')) closeBag(); setMode(a.hasAttribute('data-enrol') ? 'enrol' : 'trial'); goTo(id);
});

/* nav hide on scroll down */
const nav = $('#nav'), mbar = $('.mbar'); let lastY = 0;
addEventListener('scroll', () => { const y = scrollY; nav.classList.toggle('hide', y > 300 && y > lastY && !mm.classList.contains('open')); lastY = y; mbar.classList.toggle('on', y > innerHeight * .6); }, { passive: true });
const burger = $('#burger'), mm = $('#mmenu');
function closeMenu() { mm.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
burger.addEventListener('click', () => { const o = !mm.classList.contains('open'); mm.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); });

/* age selects */
const ageOpts = Array.from({ length: 17 }, (_, i) => i + 2).map(a => `<option value="${a}" ${a === 6 ? 'selected' : ''}>${a} years old</option>`).join('');
$('#heroAge').innerHTML = ageOpts; $('#wizAge').innerHTML = '<option value="">Select age</option>' + ageOpts.replace(' selected', '');
$('#agebox').addEventListener('submit', e => { e.preventDefault(); setAge(+$('#heroAge').value); goTo('#finder'); });

/* ticker */
const tk = D.styles.map(s => `<span class="tk"><i><img src="${A + s.img}.webp" alt=""></i>${s.n}</span>`).join('');
$('#ticker').innerHTML = tk + tk;

/* finder */
const range = $('#ageRange');
const cid = r => 'tt-' + (r[1] + r[2] + r[4]).replace(/\W/g, '');
function setAge(a) {
  range.value = a; $('#ageOut').textContent = a; range.style.setProperty('--p', ((a - 2) / 16 * 100) + '%');
  const id = ageLevel(a), l = LV[id], rows = D.timetable.filter(r => r[0] === ttLevel(id));
  const fee = l.fee ? levelFee(id, a) : null;
  $('#match').innerHTML = `<div class="match__art" style="background:${COLORS[D.levels.indexOf(l) % COLORS.length]}"><img src="${A + l.img}.webp" alt=""></div>
    <div>${l.note ? `<span class="wl">${l.note}</span>` : ''}<small>${l.ages} · ${l.school}</small><h3>${l.name}</h3><p>${l.blurb}</p>
    ${rows.length ? `<div class="match__classes">${rows.slice(0, 6).map(r => `<span class="cchip"><b>${r[1]} ${r[2]}</b>${r[4]}<button class="${bag.has(cid(r)) ? 'added' : ''}" data-cls="${D.timetable.indexOf(r)}" aria-label="Add trial">${bag.has(cid(r)) ? '✓' : '+'}</button></span>`).join('')}</div>` : '<p style="margin:14px 0">Classes run weekly with a grown-up joining in.</p>'}
    <div class="match__foot">${fee ? `<span class="fee">${money(fee)}<small> / term ballet</small></span>` : ''}<button class="btn btn--coral" data-level="${id}" data-age="${a}">${l.note ? 'Join the waitlist' : 'Book a free trial'}</button></div></div>`;
  if (hasGsap) gsap.from('#match > *', { opacity: 0, y: 14, stagger: .07, duration: .45, ease: 'power2.out' });
}
range.addEventListener('input', () => setAge(+range.value));
document.addEventListener('click', e => {
  const c = e.target.closest('[data-cls]'); if (c) { const r = D.timetable[+c.dataset.cls]; const lv = LV[r[0]]; bag.add({ id: cid(r), name: 'Trial · ' + r[4], sub: `${r[1]} ${r[2]} – ${r[3]}`, price: 0, img: lv.img }); refresh(); }
  const b = e.target.closest('[data-level]'); if (b) { const l = LV[b.dataset.level]; const a = +b.dataset.age; bag.add({ id: 'lvl-' + l.id, name: (l.note ? 'Waitlist · ' : 'Trial · ') + l.name, sub: l.ages + (l.fee ? ' · then ' + money(levelFee(l.id, a)) + '/term' : ''), price: l.fee ? levelFee(l.id, a) : 0, img: l.img }); }
});

/* carousel */
const car = $('#carousel');
car.innerHTML = D.styles.map((s, i) => `<article class="sc" style="--c:${COLORS[i]}"><h3>${s.n}</h3><p>${s.d}</p><img src="${A + s.img}.webp" alt="${s.n} dancer" loading="lazy" draggable="false"><button data-sty="${i}" aria-label="Add ${s.n} trial">+</button></article>`).join('');
car.addEventListener('click', e => { const b = e.target.closest('[data-sty]'); if (!b || moved) return; const s = D.styles[+b.dataset.sty]; bag.add({ id: 'sty-' + b.dataset.sty, name: 'Trial · ' + s.n, sub: 'We\'ll match the right level', price: 0, img: s.img }); b.classList.add('added'); b.textContent = '✓'; });
$('#sNext').addEventListener('click', () => car.scrollBy({ left: 310, behavior: 'smooth' }));
$('#sPrev').addEventListener('click', () => car.scrollBy({ left: -310, behavior: 'smooth' }));
let down = false, sx = 0, sl = 0, moved = false;
car.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = car.scrollLeft; car.classList.add('drag'); });
addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) moved = true; car.scrollLeft = sl - dx; });
addEventListener('pointerup', () => { down = false; car.classList.remove('drag'); setTimeout(() => moved = false, 50); });

/* timetable grid */
const CH = [['all', 'All levels'], ['lnl', 'Leap ’N Learn'], ['jun', 'Junior'], ['int', 'Intermediate'], ['sen', 'Senior & Advanced']];
const LC = { lnl: '#ffe4dd', jun: '#e3defc', int: '#d4f2ef', sen: '#ffe8a3' };
const DAYS = [['Mon', 'Monday'], ['Tue', 'Tuesday'], ['Wed', 'Wednesday'], ['Thu', 'Thursday'], ['Fri', 'Friday'], ['Sat', 'Saturday']];
let lvl = 'all';
$('#ttChips').innerHTML = CH.map(([id, n]) => `<button data-c="${id}" class="${id === 'all' ? 'on' : ''}">${n}</button>`).join('');
$('#ttChips').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; lvl = b.dataset.c; $$('#ttChips button').forEach(x => x.classList.toggle('on', x === b)); renderGrid(); });
const toMin = t => { const [h, m] = t.replace(/[ap]m/, '').split(':').map(Number); return (h % 12 + (t.includes('pm') ? 12 : 0)) * 60 + m; };
function renderGrid() {
  $('#grid').innerHTML = DAYS.map(([d, dn]) => {
    const rows = D.timetable.filter(r => r[1] === d).sort((a, b) => toMin(a[2]) - toMin(b[2]));
    const vis = rows.filter(r => lvl === 'all' || r[0] === lvl);
    return `<div class="col${vis.length ? '' : ' empty'}"><h4>${dn.slice(0, 3)}<span class="hide-d">${dn.slice(3)}</span></h4><div class="list">${rows.length ? rows.map(r => `<div class="ev${lvl !== 'all' && r[0] !== lvl ? ' dim' : ''}" style="--c:${LC[r[0]]}"><b>${r[2]} – ${r[3]}</b><span>${r[4]}</span><button class="${bag.has(cid(r)) ? 'added' : ''}" data-cls="${D.timetable.indexOf(r)}" aria-label="Add trial">${bag.has(cid(r)) ? '✓' : '+'}</button></div>`).join('') : '<p class="none">No classes</p>'}</div></div>`;
  }).join('');
}

/* estimator */
const ESTL = [['lnl45', 'Leap ’N Learn', '45 min', 185], ['lnl60', 'Leap ’N Learn', '60 min', 245], ['jun', 'Junior', '2 × week', 460], ['int1', 'Intermediate 1', '2 × week', 480], ['int23', 'Intermediate 2 & 3', '2 × week', 490], ['sen', 'Senior & Advanced', '2 × week', 510]];
let estL = 'jun'; const estX = new Set(['a-acro']);
$('#estLevel').innerHTML = ESTL.map(l => `<button data-l="${l[0]}">${l[1]}<small>${l[2]} · ${money(l[3])}</small></button>`).join('');
$('#estExtras').innerHTML = ADDONS.filter(a => a.id !== 'a-pv').map(a => `<button data-x="${a.id}">${a.n}<small>${a.d.split(' · ')[0]} · ${money(a.p)}</small></button>`).join('');
$('#estLevel').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b) { estL = b.dataset.l; est(); } });
$('#estExtras').addEventListener('click', e => { const b = e.target.closest('[data-x]'); if (b) { estX.has(b.dataset.x) ? estX.delete(b.dataset.x) : estX.add(b.dataset.x); est(); } });
let shown = 0;
function est() {
  $$('#estLevel button').forEach(b => b.classList.toggle('on', b.dataset.l === estL));
  $$('#estExtras button').forEach(b => b.classList.toggle('on', estX.has(b.dataset.x)));
  const base = ESTL.find(l => l[0] === estL)[3]; let t = base + [...estX].reduce((s, id) => s + ADDONS.find(a => a.id === id).p, 0);
  const capped = t > 1600; const final = capped ? 1600 : t;
  $('#estHint').textContent = capped ? `Unlimited Dance caps it at $1,600 — you save ${money(t - 1600)}` : t > 1200 ? `Only ${money(1600 - t)} more for Unlimited Dance — every class included` : '';
  if (hasGsap) { const o = { v: shown }; gsap.to(o, { v: final, duration: .5, onUpdate: () => $('#estTotal').textContent = money(o.v) }); } else $('#estTotal').textContent = money(final);
  shown = final;
}
$('#estAdd').addEventListener('click', () => {
  const l = ESTL.find(x => x[0] === estL);
  bag.add({ id: 'plan-ballet', name: l[1] + ' ballet', sub: l[2] + ' · term fee', price: l[3], img: '276d76' }, false);
  estX.forEach(id => { const a = ADDONS.find(x => x.id === id); bag.add({ id: a.id, name: a.n, sub: a.d, price: a.p, img: a.img }, false); });
  openBag();
});

/* team */
$('#teamrow').innerHTML = D.team.map((t, i) => i === 0
  ? `<article class="tc tc--lead"><div class="tc__av"><img src="${A}bree.webp" alt="${t.n}" loading="lazy"></div><div><small>${t.r}</small><h4>${t.n}</h4><p>${t.d}</p></div></article>`
  : `<article class="tc"><div class="tc__av" style="--c:${COLORS[i]}">${t.n.split(' ').map(w => w[0]).join('')}</div><small>${t.r}</small><h4>${t.n}</h4><p>${t.d}</p></article>`).join('');

/* basket */
const bag = {
  items: JSON.parse(localStorage.getItem('ed-v2-basket') || '[]'),
  has(id) { return this.items.some(i => i.id === id); },
  save() { localStorage.setItem('ed-v2-basket', JSON.stringify(this.items)); renderBag(); },
  add(it, open = true) { if (this.has(it.id)) { if (open) openBag(); return; } this.items.push(it); this.save(); toast(it.name + ' added ✓'); if (open) openBag(); },
  rm(id) { this.items = this.items.filter(i => i.id !== id); this.save(); refresh(); }
};
const bagEl = $('#bag'), scrim = $('#scrim');
function openBag() { bagEl.classList.add('open'); scrim.classList.add('on'); bagEl.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); }
function closeBag() { bagEl.classList.remove('open'); scrim.classList.remove('on'); bagEl.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); }
$$('[data-open-bag]').forEach(b => b.addEventListener('click', openBag));
$$('[data-close-bag]').forEach(b => b.addEventListener('click', closeBag));
scrim.addEventListener('click', closeBag);
addEventListener('keydown', e => e.key === 'Escape' && (closeBag(), closeMenu()));
function renderBag() {
  const it = bag.items, n = it.length; let t = it.reduce((s, i) => s + (i.price || 0), 0);
  $$('[data-bag-count]').forEach(c => { c.textContent = n; c.classList.toggle('has', n > 0); });
  $('#bagSub').textContent = n + (n === 1 ? ' item' : ' items');
  const capped = t - (bag.has('a-pv') ? 40 : 0) > 1600; const show = capped ? 1600 + (bag.has('a-pv') ? 40 : 0) : t;
  $('#bagTotal').textContent = money(show);
  $('#bagItems').innerHTML = n ? it.map(i => `<div class="bi"><span class="ico"><img src="${A + i.img}.webp" alt=""></span><div><h5>${i.name}</h5><small>${i.sub || ''}</small></div><div class="pr">${i.price ? money(i.price) : 'Free'}<button class="rm" data-rm="${i.id}">remove</button></div></div>`).join('')
    : '<div class="empty"><b>Your basket is empty</b>Use the class finder or timetable to add a free trial.</div>';
  const paid = it.filter(i => i.price).length;
  $('#bagPerk').innerHTML = capped ? '<b>Unlimited Dance applied</b> — your term is capped at $1,600 for every class.'
    : t > 0 ? `<b>${money(Math.max(0, 1600 - t))}</b> until Unlimited Dance — then every class is included.<div class="bar"><i style="width:${Math.min(100, t / 1600 * 100)}%"></i></div>`
    : n ? '<b>Trials are free!</b> Most dancers pair ballet with Acro or Hip Hop — add one below.' : 'Free trial classes for every level · fees shown at 2026 rates';
  $('#ups').innerHTML = ADDONS.filter(a => !bag.has(a.id)).map((a, i) => `<div class="u" style="--c:${COLORS[i]}"><span class="art"><img src="${A + a.img}.webp" alt=""></span><h6>${a.n}</h6><span>${a.d.split(' · ')[0]} · ${money(a.p)}</span><button data-up="${a.id}">+ Add</button></div>`).join('');
}
bagEl.addEventListener('click', e => { const r = e.target.closest('[data-rm]'); if (r) bag.rm(r.dataset.rm); const u = e.target.closest('[data-up]'); if (u) { const a = ADDONS.find(x => x.id === u.dataset.up); bag.add({ id: a.id, name: a.n, sub: a.d, price: a.p, img: a.img }, false); } });
function refresh() { setAge(+range.value); renderGrid(); }

/* wizard */
const wiz = $('#wiz'); let step = 0;
$('#wizStyles').innerHTML = D.styles.map(s => `<button type="button">${s.n}</button>`).join('');
function setMode(m) { $$('.wiz__mode button').forEach(b => b.classList.toggle('on', b.dataset.m === m)); $('#wizBtn').textContent = m === 'trial' ? 'Book my free trial' : 'Start my enrolment'; }
$$('.wiz__mode button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.m)));
function show(s) { step = s; $$('.ws', wiz).forEach(f => f.classList.toggle('on', +f.dataset.s === s)); $$('.wiz__steps li').forEach((l, i) => l.classList.toggle('on', i <= s)); }
$$('.choice', wiz).forEach(c => c.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (!c.classList.contains('multi')) $$('button', c).forEach(x => x !== b && x.classList.remove('on')); b.classList.toggle('on'); }));
function valid(s) { let ok = true; $$(`.ws[data-s="${s}"] [required]`, wiz).forEach(f => { const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value)); f.classList.toggle('invalid', bad); if (bad) ok = false; }); if (!ok) toast('Please fill in the highlighted fields'); return ok; }
wiz.addEventListener('click', e => { if (e.target.closest('[data-next]') && valid(step)) show(step + 1); if (e.target.closest('[data-prev]')) show(step - 1); });
wiz.addEventListener('submit', e => { e.preventDefault(); if (valid(2)) { show(3); $('.wiz__steps').style.display = 'none'; } });

let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2300); }

/* motion */
if (hasGsap) {
  gsap.from('.pill,.hero__title,.hero__lede,.agebox,.hero__ctas', { y: 40, opacity: 0, duration: .9, stagger: .1, ease: 'power3.out' });
  gsap.from('.arch', { scale: .85, opacity: 0, duration: 1.2, ease: 'power3.out' });
  gsap.from('.bubble,.badge,.leaper', { scale: 0, duration: .9, stagger: .12, delay: .5, ease: 'back.out(1.8)' });
  $$('.head,.finder__box,.bx,.clips figure,.theat div,.est,.tc,.wiz,.acc details,.col').forEach(el => el.classList.add('rv'));
  ScrollTrigger.batch('.rv', { start: 'top 90%', onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .85, stagger: .07, ease: 'back.out(1.2)', overwrite: true }) });
  gsap.to('.blob--1', { y: 160, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
}

renderBag(); setAge(6); renderGrid(); est();
})();

/* concept switcher: keep it off the hero CTAs on small screens */
(() => { const v = document.querySelector('.version-switch'); if (!v) return; const f = () => v.classList.toggle('vs-hide', innerWidth < 821 && scrollY < 500); f(); addEventListener('scroll', f, { passive: true }); addEventListener('resize', f); })();
