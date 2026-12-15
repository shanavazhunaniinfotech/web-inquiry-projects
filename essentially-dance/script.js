/* Essentially Dance — Concept V1 "Atelier" */
(() => {
const D = window.ED, $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const A = 'assets/', money = n => '$' + n.toLocaleString('en-AU');
const hasGsap = typeof gsap !== 'undefined'; if (hasGsap) gsap.registerPlugin(ScrollTrigger);
const EXTRAS = [
  { id: 'x-acro', n: 'Acro', d: 'Theatrical · 60 min', p: 245, img: '529bbe' },
  { id: 'x-hiphop', n: 'Hip Hop', d: 'Theatrical · 45 min', p: 185, img: '1989d9' },
  { id: 'x-tapjazz', n: 'Tap & Jazz', d: 'Theatrical · 45 min', p: 185, img: '244e85' },
  { id: 'x-lyrical', n: 'Lyrical', d: 'Theatrical · 60 min', p: 245, img: '32e03d' },
  { id: 'x-pointe', n: 'Pointe & Pre-pointe', d: 'Ballet · 45 min', p: 125, img: '97c659' },
  { id: 'x-private', n: 'Private lesson', d: '30 min one-on-one', p: 40, img: 'd54bbb' },
  { id: 'unlimited', n: 'Unlimited Dance', d: 'Every class, one fee', p: 1600, img: '01f0f1' }
];

/* smooth scroll */
let lenis = null;
if (typeof Lenis !== 'undefined' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  lenis = new Lenis({ lerp: .09 });
  if (hasGsap) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
}
const goTo = s => { const el = $(s); if (!el) return; lenis ? lenis.scrollTo(el, { offset: -70 }) : el.scrollIntoView({ behavior: 'smooth' }); };
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href'); if (id.length < 2) return;
  e.preventDefault(); closeMenu(); if (a.hasAttribute('data-close-bag')) closeBag(); setMode(a.hasAttribute('data-enrol') ? 'enrol' : 'trial'); goTo(id);
});

/* nav */
const nav = $('#nav'), mbar = $('.mbar');
const onScroll = () => { nav.classList.toggle('scrolled', scrollY > 60); mbar.classList.toggle('on', scrollY > innerHeight * .7); };
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const burger = $('#burger'), mm = $('#mmenu');
function closeMenu() { mm.classList.remove('open'); burger.setAttribute('aria-expanded', false); nav.style.color = ''; }
burger.addEventListener('click', () => { const o = !mm.classList.contains('open'); mm.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); nav.style.color = o ? 'var(--navy)' : ''; });

/* pathway */
const path = $('#path');
D.levels.forEach((l, i) => {
  const el = document.createElement('article'); el.className = 'stage';
  el.innerHTML = `<div class="stage__card">${l.note ? `<span class="stage__tag">${l.note}</span>` : ''}<p class="ages">${l.ages} · ${l.school}</p><h3>${l.name}</h3><p>${l.blurb}</p>
    <div class="stage__meta"><span><b>${l.weekly}</b></span>${l.fee ? `<span>From <b>${money(l.fee)}</b> / term</span>` : ''}</div>
    <button class="btn btn--navy btn--sm" data-level="${l.id}">${l.note ? 'Join the waitlist' : 'Book a free trial'}</button>${l.id !== 'll' ? `<button class="btn btn--line btn--sm" data-tt="${l.id}">See timetable</button>` : ''}</div>
    <span class="stage__dot">${['i', 'ii', 'iii', 'iv', 'v', 'vi'][i]}</span>
    <div class="stage__art"><img src="${A + l.img}.webp" alt="${l.name} dancer" loading="lazy"></div>`;
  path.append(el);
});
path.addEventListener('click', e => {
  const b = e.target.closest('[data-level]'); if (b) { const l = D.levels.find(x => x.id === b.dataset.level); addLevel(l); }
  const t = e.target.closest('[data-tt]'); if (t) { setTab(t.dataset.tt === 'adv' ? 'sen' : t.dataset.tt); goTo('#timetable'); }
});
function addLevel(l) { bag.add({ id: 'lvl-' + l.id, name: (l.note ? 'Waitlist · ' : 'Trial · ') + l.name, sub: l.ages + (l.fee ? ' · ballet from ' + money(l.fee) + '/term after trial' : ''), price: l.fee || 0, img: l.img, plan: true }); }

/* styles */
$('#stylegrid').innerHTML = D.styles.map((s, i) => `<article class="sty" data-style="${i}"><div><span class="no">${String(i + 1).padStart(2, '0')}</span><h3>${s.n}</h3><p>${s.d}</p><span class="add">+ Add a trial</span></div><img src="${A + s.img}.webp" alt="${s.n} dancer" loading="lazy"></article>`).join('');
$('#stylegrid').addEventListener('click', e => { const s = e.target.closest('[data-style]'); if (!s) return; const st = D.styles[+s.dataset.style]; bag.add({ id: 'sty-' + s.dataset.style, name: 'Trial · ' + st.n, sub: 'We\'ll match the right level for your dancer', price: 0, img: st.img }); });

/* timetable */
const TABS = [['lnl', 'Leap ’N Learn'], ['jun', 'Junior'], ['int', 'Intermediate'], ['sen', 'Senior & Advanced']];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], DN = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday' };
let tab = 'lnl';
$('#ttTabs').innerHTML = TABS.map(([id, n]) => `<button data-tab="${id}" role="tab">${n}</button>`).join('');
$('#ttTabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) setTab(b.dataset.tab); });
const cid = r => 'tt-' + (r[1] + r[2] + r[4]).replace(/\W/g, '');
function setTab(t) {
  tab = t; $$('#ttTabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
  $('#week').innerHTML = DAYS.map(d => { const rows = D.timetable.filter(r => r[0] === t && r[1] === d);
    return `<div class="day${rows.length ? '' : ' empty'}"><h4>${DN[d]}</h4>${rows.length ? rows.map(r => `<div class="cls"><div><b>${r[2]} – ${r[3]}</b><span>${r[4]}</span></div><button class="${bag.has(cid(r)) ? 'added' : ''}" data-cls="${D.timetable.indexOf(r)}" aria-label="Add trial">${bag.has(cid(r)) ? '✓' : '+'}</button></div>`).join('') : '<p class="none">No classes</p>'}</div>`; }).join('');
  if (hasGsap) gsap.from('.day', { opacity: 0, y: 16, stagger: .05, duration: .5, ease: 'power2.out' });
}
$('#week').addEventListener('click', e => { const b = e.target.closest('[data-cls]'); if (!b) return; const r = D.timetable[+b.dataset.cls]; const lv = D.levels.find(l => l.id === r[0]);
  bag.add({ id: cid(r), name: 'Trial · ' + r[4], sub: `${DN[r[1]]} ${r[2]} – ${r[3]}`, price: 0, img: lv.img }); setTab(tab); });

/* fees */
$('#balletFees tbody').innerHTML = D.fees.ballet.map(f => `<tr><td>${f[0]}</td><td>${f[1]}</td><td>${f[2]}</td><td>${money(f[3])}</td></tr>`).join('');
$('#theatFees tbody').innerHTML = D.fees.theatrical.map(f => `<tr><td>${f[0]}</td><td>${money(f[1])}</td></tr>`).join('');
$$('[data-add-extra]').forEach(b => b.addEventListener('click', () => addExtra(b.dataset.addExtra)));
function addExtra(id) { const x = EXTRAS.find(e => e.id === id); bag.add({ id: x.id, name: x.n, sub: x.d, price: x.p, img: x.img, plan: true }, false); }

/* faculty */
$('#breeBio').textContent = D.team[0].d;
$('#teachers').innerHTML = D.team.slice(1).map(t => `<div class="tch"><span class="mono">${t.n[0]}</span><span class="role">${t.r}</span><h4>${t.n}</h4><p>${t.d}</p></div>`).join('');

/* film modal */
const fm = $('#filmModal'), fv = $('#filmVideo');
$('#playFilm').addEventListener('click', () => { fm.classList.add('on'); fv.play(); lenis && lenis.stop(); });
const closeFilm = () => { fm.classList.remove('on'); fv.pause(); lenis && lenis.start(); };
$('.filmmodal__x').addEventListener('click', closeFilm); fm.addEventListener('click', e => { if (e.target === fm) closeFilm(); });

/* bag */
const bag = {
  items: JSON.parse(localStorage.getItem('ed-v1-week') || '[]'),
  has(id) { return this.items.some(i => i.id === id); },
  save() { localStorage.setItem('ed-v1-week', JSON.stringify(this.items)); renderBag(); },
  add(it, open = true) { if (!this.has(it.id)) this.items.push(it); this.save(); toast(it.name + ' added to your dancer\'s week'); if (open) openBag(); },
  rm(id) { this.items = this.items.filter(i => i.id !== id); this.save(); setTab(tab); }
};
const bagEl = $('#bag'), scrim = $('#scrim');
function openBag() { bagEl.classList.add('open'); scrim.classList.add('on'); bagEl.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); }
function closeBag() { bagEl.classList.remove('open'); scrim.classList.remove('on'); bagEl.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); }
$$('[data-open-bag]').forEach(b => b.addEventListener('click', openBag));
$$('[data-close-bag]').forEach(b => b.addEventListener('click', closeBag));
scrim.addEventListener('click', closeBag);
addEventListener('keydown', e => { if (e.key === 'Escape') { closeBag(); closeMenu(); closeFilm(); } });
function renderBag() {
  const it = bag.items; const n = it.length;
  $$('[data-bag-count]').forEach(c => { c.textContent = n; c.classList.toggle('has', n > 0); });
  const unl = bag.has('unlimited');
  const total = unl ? 1600 + it.filter(i => i.id === 'x-private').reduce((s, i) => s + i.price, 0) : it.reduce((s, i) => s + (i.price || 0), 0);
  $('#bagTotal').textContent = money(total);
  $('#bagItems').innerHTML = n ? it.map(i => `<div class="bi"><span class="ico"><img src="${A + i.img}.webp" alt=""></span><div><h5>${i.name}</h5><small>${i.sub || ''}</small></div><div class="pr">${i.price ? money(i.price) : 'Free'}<button class="rm" data-rm="${i.id}">Remove</button></div></div>`).join('')
    : '<div class="empty"><b>Nothing here yet</b>Choose a level, a style or a class from the timetable to plan your dancer\'s week.</div>';
  const classes = it.filter(i => i.id.startsWith('x-') && i.id !== 'x-private').length + it.filter(i => i.id.startsWith('lvl-')).length;
  const spend = it.reduce((s, i) => s + (i.price || 0), 0);
  $('#bagNote').innerHTML = unl ? '<b>Unlimited Dance</b> — every class included for one simple term fee.'
    : spend > 1200 ? `<b>Tip:</b> at ${money(spend)} a term, <b>Unlimited Dance ($1,600)</b> covers every class.<div class="bar"><i style="width:${Math.min(100, spend / 1600 * 100)}%"></i></div>`
    : classes ? `Most dancers pair ballet with one or two theatrical styles — <b>Acro</b> and <b>Hip Hop</b> are favourites.<div class="bar"><i style="width:${Math.min(100, classes / 3 * 100)}%"></i></div>`
    : 'Trial classes are free. Fees shown are 2026 term rates.';
  $('#ups').innerHTML = EXTRAS.filter(x => !bag.has(x.id)).map(x => `<div class="u"><span class="art"><img src="${A + x.img}.webp" alt=""></span><h6>${x.n}</h6><span>${x.d} · ${money(x.p)}</span><button data-up="${x.id}">Add</button></div>`).join('');
  $('#levelSel').innerHTML = '<option>Not sure — please advise</option>' + D.levels.map(l => `<option ${it.some(i => i.id === 'lvl-' + l.id) ? 'selected' : ''}>${l.name} (${l.ages})</option>`).join('');
}
bagEl.addEventListener('click', e => { const r = e.target.closest('[data-rm]'); if (r) bag.rm(r.dataset.rm); const u = e.target.closest('[data-up]'); if (u) addExtra(u.dataset.up); });

/* form */
const form = $('#form');
function setMode(m) { $$('.form__tabs button').forEach(b => b.classList.toggle('on', b.dataset.m === m)); $('#formBtn').textContent = m === 'trial' ? 'Request my free trial' : 'Start my 2027 enrolment'; }
$$('.form__tabs button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.m)));
form.addEventListener('submit', e => { e.preventDefault(); let ok = true;
  $$('[required]', form).forEach(f => { const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value)); f.classList.toggle('invalid', bad); if (bad) ok = false; });
  if (!ok) return toast('Please complete the highlighted fields');
  $('.ok', form).hidden = false; $('#formBtn').disabled = true; $('#formBtn').style.opacity = .5; });

let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400); }

/* motion */
if (hasGsap) {
  gsap.from('.hero__script', { opacity: 0, y: 20, duration: 1.2, delay: .2 });
  gsap.from('.hero__title span', { opacity: 0, y: 60, duration: 1.3, stagger: .15, ease: 'power4.out', delay: .35 });
  gsap.from('.hero__lede,.hero__ctas,.hero__foot', { opacity: 0, y: 24, duration: 1, stagger: .12, delay: .8 });
  gsap.fromTo('.hero__frame', { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: 'inset(0% 5% 12% 5% round 24px)', ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__video', { scale: 1.12, yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.from('.philo__dancer img', { y: 80, opacity: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.philo', start: 'top 75%' } });
  gsap.to('#pathFill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#path', start: 'top 60%', end: 'bottom 60%', scrub: true } });
  $$('.stage__art img').forEach(img => gsap.fromTo(img, { y: 40 }, { y: -40, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } }));
  $$('.head-c,.head-split,.stage__card,.sty,.why__list li,.feecard,.director,.tch,.form,.acc details,.film__clip,.film__copy').forEach(el => el.classList.add('rv'));
  ScrollTrigger.batch('.rv', { start: 'top 88%', onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1, stagger: .08, ease: 'power3.out', overwrite: true }) });
}

setTab('lnl'); renderBag();
})();

/* concept switcher: keep it off the hero CTAs on small screens */
(() => { const v = document.querySelector('.version-switch'); if (!v) return; const f = () => v.classList.toggle('vs-hide', innerWidth < 821 && scrollY < 500); f(); addEventListener('scroll', f, { passive: true }); addEventListener('resize', f); })();
