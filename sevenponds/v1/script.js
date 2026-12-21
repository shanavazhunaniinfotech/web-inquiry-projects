/* =========================================================
   SevenPonds — Version 1 "Soft Modern"
   ========================================================= */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const G = window.gsap, ST = window.ScrollTrigger;
const isTouch = matchMedia('(hover:none),(pointer:coarse)').matches;
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
const params = new URLSearchParams(location.search);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
if (G && ST) G.registerPlugin(ST);
const anim = !!(G && ST && !reduced);

/* ---------------- Smooth scroll ---------------- */
let lenis = null;
if (window.Lenis && !reduced) {
  lenis = new Lenis({ lerp: 0.09 });
  if (G) { lenis.on('scroll', () => ST && ST.update()); G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
  else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
}
const scrollToEl = (el, off = -90) => { if (!el) return; lenis ? lenis.scrollTo(el, { offset: off, duration: 1.4 }) : el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); };
const lockScroll = on => { if (lenis) on ? lenis.stop() : lenis.start(); document.documentElement.style.overflow = on ? 'hidden' : ''; };

/* ---------------- Toast ---------------- */
const toastEl = $('.toast'); let toastT;
const toast = html => { toastEl.innerHTML = html; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3200); };

/* ---------------- Data ---------------- */
const PATHS = [
  { t: 'Someone has just died', short: 'Someone just died', s: 'The first hours and days', img: '../images/p-connect.jpg',
    steps: [['Get a legal pronouncement', 'A doctor or hospice nurse confirms the death.'], ['Tell close family', 'Ask one person to help share the news.'], ['Choose a funeral home', 'Compare options. You can take your time.']],
    cta: 'Open the 48-hour checklist', href: '#urgent', add: 'when-dies' },
  { t: 'I\'m planning a memorial', short: 'Planning a memorial', s: 'Funeral or celebration of life', img: '../images/p-gather.jpg',
    steps: [['Pick a date and place', 'Gardens, halls, beaches or home.'], ['Choose music and readings', 'Rituals that tell their story.'], ['Invite and share', 'Keepsakes and a memory table.']],
    cta: 'Get the free celebration ebook', href: '#ebook', add: 'celebration' },
  { t: 'I\'m grieving', short: 'I\'m grieving', s: 'Support for the weeks ahead', img: '../images/e-meadow.jpg',
    steps: [['Understand what you feel', 'Grief has no timeline and no right way.'], ['Join a support circle', 'Free groups, online and in person.'], ['Find words that help', 'Books, films, music and poetry.']],
    cta: 'Read the grief guide', href: '#guides', guide: 4, add: 'grief' },
  { t: 'I\'m planning ahead', short: 'Planning ahead', s: 'For myself or a loved one', img: '../images/p-plan.jpg',
    steps: [['Write down your wishes', 'Burial, cremation, service and music.'], ['Talk with your family', 'A gentle guide to starting the talk.'], ['Compare options and costs', 'Know your choices and your rights.']],
    cta: 'Start planning ahead', href: '#guides', guide: 1, add: 'funeral' },
  { t: 'I\'m caring for someone', short: 'Caring for someone', s: 'Serious illness and hospice', img: '../images/e-tree.jpg',
    steps: [['Learn about hospice care', 'What it is and when to ask for it.'], ['Set up advance directives', 'Make sure their wishes are known.'], ['Care for yourself too', 'Support for caregivers.']],
    cta: 'Explore end-of-life care', href: 'https://sevenponds.com/learn-about-end-of-life', add: 'contacts' }
];
const GUIDES = [
  { id: 'when-dies', t: 'What to Do When Someone Dies', img: '../images/lake.jpg', time: '8 min read', tag: 'Most read', d: 'A calm plan for the first hours, days and weeks after a loss.', steps: ['Pronouncement & first calls', 'Funeral home & paperwork', 'Banks, benefits & accounts'], href: 'https://sevenponds.com/planning-guides/when-someone-dies' },
  { id: 'funeral', t: 'Funeral Arrangements & Disposition', img: '../images/p-find.jpg', time: '10 min read', tag: 'Compare options', d: 'Burial, cremation, green burial and more, with honest guidance on costs.', steps: ['Burial or cremation?', 'Costs & your rights', 'Planning the service'], href: 'https://sevenponds.com/planning-guides/funeral-arrangements-disposition' },
  { id: 'estate', t: 'Settling an Estate', img: '../images/p-heal.jpg', time: '12 min read', tag: 'Checklist', d: 'Wills, probate, executors and accounts, in plain English.', steps: ['Find the will & executor', 'List assets & debts', 'Close accounts & distribute'], href: 'https://sevenponds.com/planning-guides/settling-an-estate' },
  { id: 'celebration', t: 'Celebration of Life & Remembrance', img: '../images/p-gather.jpg', time: '9 min read', tag: 'Free ebook', d: 'Create a gathering that truly reflects the person you love.', steps: ['Venue & theme', 'Music, readings & rituals', 'Keepsakes & memory tables'], href: 'https://sevenponds.com/planning-guides/celebration-of-life-remembrance-event' },
  { id: 'grief', t: 'The Grieving Process', img: '../images/e-meadow.jpg', time: '7 min read', tag: 'Gentle support', d: 'Understand grief, care for yourself and find support.', steps: ['What grief feels like', 'Caring for yourself', 'Finding support'], href: 'https://sevenponds.com/planning-guides/grieving-process' }
];
const CATALOG = {
  'when-dies': { t: 'First 48 hours checklist', s: 'Guide · printable', img: '../images/lake.jpg' },
  'funeral': { t: 'Funeral & disposition planner', s: 'Guide · compare options', img: '../images/p-find.jpg' },
  'estate': { t: 'Estate settlement checklist', s: 'Guide · step by step', img: '../images/p-heal.jpg' },
  'celebration': { t: 'Celebration of life planner', s: 'Guide · ideas & timeline', img: '../images/p-gather.jpg' },
  'grief': { t: 'Grief journal & guide', s: 'Guide · gentle prompts', img: '../images/e-meadow.jpg' },
  'ebook': { t: '7 Ways ebook (PDF)', s: 'Free ebook · 24 pages', img: '../images/flowers.jpg' },
  'obituary': { t: 'Obituary writing template', s: 'Template · fill-in', img: '../images/e-peony.jpg' },
  'contacts': { t: 'Who-to-notify contact sheet', s: 'Template · printable', img: '../images/p-connect.jpg' }
};
const PAIRS = { 'when-dies': ['contacts', 'funeral'], 'funeral': ['obituary', 'celebration'], 'estate': ['contacts', 'when-dies'], 'celebration': ['ebook', 'obituary'], 'grief': ['celebration', 'ebook'], 'ebook': ['celebration', 'obituary'], 'obituary': ['celebration', 'ebook'], 'contacts': ['estate', 'when-dies'] };
const TAG_BG = ['#fff', '#fbe7dd', '#ebe8f7', '#e5f3ec', '#fff'];

/* ---------------- Router (segmented control + panel) ---------------- */
const seg = $('[data-seg]'), rpanel = $('[data-rpanel]');
seg.innerHTML = PATHS.map((p, i) => `<button role="tab" aria-selected="${i === 0}" data-i="${i}">${p.short}</button>`).join('') + '<span class="seg__ind" aria-hidden="true"></span>';
PATHS.forEach(p => { const im = new Image(); im.src = p.img; });
const ind = $('.seg__ind', seg);
let rI = -1;
function moveInd() { const b = $('button.is-on', seg); if (!b) return; ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft}px)`; }
function setPath(i) {
  if (i === rI) return; rI = i;
  const p = PATHS[i];
  $$('button', seg).forEach((b, k) => { b.classList.toggle('is-on', k === i); b.setAttribute('aria-selected', k === i); });
  moveInd();
  rpanel.innerHTML = `
    <div class="rp__img"><img src="${p.img}" alt=""><span class="rp__lab"><small>0${i + 1} / 05</small><b>${p.s}</b></span></div>
    <div class="rp__c">
      <h3>${p.t}</h3><p>Three gentle next steps, in order. Take them one at a time.</p>
      <ol class="steps">${p.steps.map((s, k) => `<li><span>0${k + 1}</span><div><b>${s[0]}</b><p>${s[1]}</p></div></li>`).join('')}</ol>
      <div class="rp__go"><a class="btn btn--ink" href="${p.href}" data-guide="${p.guide ?? ''}">${p.cta} <span class="arr">→</span></a><button class="btn btn--soft" data-add="${p.add}">+ Save to my kit</button></div>
    </div>`;
  renderKitButtons();
  if (anim) {
    G.fromTo($('.rp__img img', rpanel), { scale: 1.12 }, { scale: 1, duration: 1.4, ease: 'expo.out' });
    G.fromTo([$('.rp__lab', rpanel), $('h3', rpanel), $('.rp__c>p', rpanel), ...$$('.steps li', rpanel), $('.rp__go', rpanel)], { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .05, ease: 'expo.out' });
  }
}
seg.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) { setPath(+b.dataset.i); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); } });
addEventListener('resize', moveInd);
document.addEventListener('click', e => {
  const g = e.target.closest('[data-guide]');
  if (g && g.dataset.guide !== '') setTimeout(() => focusGuide(+g.dataset.guide), 50);
});

/* ---------------- Spotlight on cards ---------------- */
if (!isTouch) document.addEventListener('pointermove', e => {
  const c = e.target.closest('.spot'); if (!c) return;
  const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
}, { passive: true });

/* ---------------- Urgent checklist ---------------- */
const checks = $$('.check input');
const us = store.get('sp_urgent', []);
const C_LG = 2 * Math.PI * 27, C_SM = 2 * Math.PI * 18;
const uRing = $('[data-urgent-ring]'), hRing = $('[data-hero-ring]');
uRing.style.strokeDasharray = C_LG; hRing.style.strokeDasharray = C_SM;
const MSGS = ['Start with step one. That\'s enough for now.', 'Good. One step at a time.', 'You\'re doing well.', 'Halfway there. Rest when you need to.', 'Nearly there.', 'Just one more.', 'All done. Be gentle with yourself.'];
checks.forEach((c, i) => { c.checked = !!us[i]; c.addEventListener('change', updU); });
function updU(e) {
  const st = checks.map(c => c.checked); store.set('sp_urgent', st);
  const n = st.filter(Boolean).length, f = n / checks.length;
  $('[data-urgent-count]').textContent = n;
  $('[data-hero-n]').textContent = `${n}/6`;
  $('[data-urgent-msg]').textContent = MSGS[n];
  uRing.style.strokeDashoffset = C_LG * (1 - f);
  hRing.style.strokeDashoffset = C_SM * (1 - f);
  if (e && n === checks.length) toast('<b>✦</b> You did it. One step at a time is enough.');
}
updU();
const bw = $('[data-breath]'); let inh = true;
setInterval(() => { inh = !inh; bw.textContent = inh ? 'Breathe in' : 'Breathe out'; }, 4000);

/* ---------------- Guides (explorer) ---------------- */
const gx = $('[data-gx]'), gxList = $('[data-gxlist]'), gxView = $('[data-gxview]');
gxList.innerHTML = GUIDES.map((g, i) => `<li><button class="gx__t" role="tab" id="gxt-${i}" aria-controls="gxv" aria-selected="false"><span class="gx__num">0${i + 1}</span><span class="gx__tt"><b>${g.t}</b><small>${g.time} · ${g.tag}</small></span><i class="gx__go">→</i><span class="gx__bar"><i></i></span></button></li>`).join('');
gxView.id = 'gxv';
const gxTabs = $$('.gx__t', gxList);
let gxI = -1;
function setGuide(i, user) {
  if (i === gxI) return; gxI = i;
  const g = GUIDES[i];
  gxTabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
  gxView.setAttribute('aria-labelledby', 'gxt-' + i);
  gxView.innerHTML = `
    <a class="gx__img" href="${g.href}"><img src="${g.img}" alt=""><span class="gx__tag" style="background:${TAG_BG[i]}">${g.tag}</span><span class="gx__cnt">0${i + 1} / 05</span><span class="gx__n">0${i + 1}</span><span class="gx__time">${g.time}</span></a>
    <div class="gx__c">
      <h3>${g.t}</h3>
      <p>${g.d}</p>
      <ol class="gx__steps">${g.steps.map((st, k) => `<li><span>Step 0${k + 1}</span>${st}</li>`).join('')}</ol>
      <div class="gx__ctas"><a class="btn btn--ink" href="${g.href}">Read the guide <span class="arr">→</span></a><button class="btn btn--soft" data-add="${g.id}">+ Save checklist</button><small>Free · printable</small></div>
    </div>`;
  renderKitButtons();
  const tab = gxTabs[i], row = gxList;
  if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: tab.parentElement.offsetLeft - 8, behavior: 'smooth' });
  if (G && !reduced) {
    G.fromTo($('.gx__img img', gxView), { scale: 1.12 }, { scale: 1, duration: 1.4, ease: 'expo.out', clearProps: 'transform' });
    G.from($$('.gx__n, .gx__c > *, .gx__steps li', gxView), { y: 18, opacity: 0, duration: .8, stagger: .05, ease: 'expo.out', clearProps: 'transform,opacity' });
  }
}
// Autoplay: advances every 7s while the section is on screen; pauses on hover/focus; stops for good once someone picks a guide
const gxAuto = !reduced && 'IntersectionObserver' in window;
if (gxAuto) {
  gx.classList.add('is-auto');
  new IntersectionObserver(([en]) => gx.classList.toggle('is-live', en.isIntersecting), { threshold: .35 }).observe(gx);
  gx.addEventListener('animationend', e => { if (e.animationName === 'gxfill') setGuide((gxI + 1) % GUIDES.length); });
  gx.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') gx.classList.add('is-hold'); });
  gx.addEventListener('pointerleave', () => gx.classList.remove('is-hold'));
  gx.addEventListener('focusin', () => gx.classList.add('is-hold'));
  gx.addEventListener('focusout', e => { if (!gx.contains(e.relatedTarget)) gx.classList.remove('is-hold'); });
}
const stopAuto = () => gx.classList.remove('is-auto');
gxTabs.forEach((t, i) => {
  t.addEventListener('click', () => { stopAuto(); setGuide(i, true); });
  t.addEventListener('keydown', e => {
    const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!k) return;
    e.preventDefault(); stopAuto(); const n = (gxI + k + 5) % 5; setGuide(n, true); gxTabs[n].focus();
  });
});
$('[data-addall]').addEventListener('click', () => { const add = GUIDES.filter(g => !kit.includes(g.id)); add.forEach(g => kit.push(g.id)); renderKit(); if (add.length) toast(`<b>✦</b> Saved ${add.length} guide checklist${add.length > 1 ? 's' : ''}`); openDrawer(); });
function focusGuide(i) { stopAuto(); setGuide(i, true); scrollToEl ? scrollToEl($('#guides')) : $('#guides').scrollIntoView({ behavior: 'smooth' }); }

/* ---------------- Ebook tilt ---------------- */
const book = $('[data-tilt]');
if (book && !isTouch) {
  const art = book.parentElement;
  art.addEventListener('mousemove', e => { const r = art.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; book.style.transform = `rotateY(${-16 + x * 24}deg) rotateX(${4 - y * 14}deg)`; });
  art.addEventListener('mouseleave', () => book.style.transform = '');
}

/* ---------------- Services ---------------- */
$('.finder').addEventListener('submit', () => { const w = $('#f-what').value, where = $('#f-where').value.trim().replace(/[<>]/g, ''); toast(`Searching <b>${w}</b>${where ? ' near ' + where : ''}…`); });
$$('.pop button').forEach(b => b.addEventListener('click', () => { $('#f-where').value = b.dataset.city; $('.finder').requestSubmit(); }));
$$('.cat').forEach(a => a.addEventListener('click', e => { e.preventDefault(); toast(`Showing <b>${$('b', a).textContent}</b> near you`); }));

/* ---------------- Events rail ---------------- */
const rail = $('[data-evrail]'), evs = $$('.ev[data-type]');
function tickCd() {
  const el = $('[data-cd]'); if (!el) return;
  const ms = Math.max(0, new Date(el.closest('.ev').dataset.date) - Date.now());
  const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
  el.innerHTML = [['days', d], ['hrs', h], ['min', m], ['sec', s]].map(([k, v]) => `<span><b>${String(v).padStart(2, '0')}</b>${k}</span>`).join('');
}
tickCd(); setInterval(tickCd, 1000);
$$('.pills button').forEach(b => b.addEventListener('click', () => {
  $$('.pills button').forEach(x => x.classList.toggle('is-on', x === b));
  evs.forEach(ev => ev.classList.toggle('is-out', b.dataset.ev !== 'all' && ev.dataset.type !== b.dataset.ev));
  rail.scrollTo({ left: 0, behavior: 'smooth' });
  if (anim) G.fromTo($$('.ev:not(.is-out)', rail), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .7, stagger: .06, ease: 'expo.out' });
}));
$$('[data-evs]').forEach(b => b.addEventListener('click', () => { const card = $('.ev:not(.is-out)', rail); rail.scrollBy({ left: +b.dataset.evs * ((card ? card.offsetWidth : 380) + 16), behavior: 'smooth' }); }));
$$('[data-reserve]').forEach(b => b.addEventListener('click', () => toast(`Reserved a spot: <b>${$('h3', b.closest('.ev')).textContent}</b>`)));
// drag to scroll on desktop
if (!isTouch) {
  let down = false, sx = 0, sl = 0, moved = false;
  rail.addEventListener('pointerdown', e => { if (e.target.closest('a,button')) return; down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft; rail.style.scrollSnapType = 'none'; rail.style.cursor = 'grabbing'; });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; rail.scrollLeft = sl - dx; });
  addEventListener('pointerup', () => { if (!down) return; down = false; rail.style.scrollSnapType = ''; rail.style.cursor = ''; });
}

/* ---------------- Planning Kit (side cart) ---------------- */
let kit = store.get('sp_kit', []).filter(id => CATALOG[id]);
const drawer = $('.drawer'), scrim = $('.scrim');
function renderKitButtons() {
  $$('button[data-add]:not([data-inkit])').forEach(b => {
    const on = kit.includes(b.dataset.add);
    if (!b.dataset.label) b.dataset.label = b.textContent;
    b.textContent = on ? '✓ Saved to kit' : b.dataset.label;
    b.classList.toggle('is-saved', on);
  });
  const all = $('[data-addall]'); if (all) { const done = GUIDES.every(g => kit.includes(g.id)); all.textContent = done ? '✓ All 5 saved' : 'Save all 5'; all.classList.toggle('is-saved', done); }
}
function renderKit() {
  const n = kit.length;
  $$('[data-kit-count]').forEach(c => c.textContent = n);
  $('[data-kit-n]').textContent = Math.min(n, 5);
  $('[data-kit-bar]').style.width = Math.min(100, n / 5 * 100) + '%';
  $('[data-kit-gift]').classList.toggle('is-on', n >= 3);
  $('[data-kit-msg]').textContent = n >= 5 ? 'Complete! Your family share link is unlocked.' : n >= 3 ? `Binder cover unlocked ✦ Save ${5 - n} more for a family share link.` : `Save ${3 - n} more to unlock the printable binder cover.`;
  $('[data-kit-empty]').hidden = n > 0;
  $('[data-kit-list]').innerHTML = kit.map(id => { const c = CATALOG[id]; return `<li><img src="${c.img}" alt=""><div><b>${c.t}</b><small>${c.s}</small></div><button data-remove="${id}" aria-label="Remove ${c.t}">×</button></li>`; }).join('');
  let ups = [];
  if (!n) ups = ['when-dies', 'ebook'];
  else kit.slice().reverse().forEach(id => (PAIRS[id] || []).forEach(p => { if (!kit.includes(p) && !ups.includes(p)) ups.push(p); }));
  Object.keys(CATALOG).forEach(id => { if (ups.length < 2 && !kit.includes(id) && !ups.includes(id)) ups.push(id); });
  $('[data-upsell]').innerHTML = ups.slice(0, 2).map(id => { const c = CATALOG[id]; return `<div class="up"><img src="${c.img}" alt=""><div><b>${c.t}</b><small>${c.s}</small><button data-add="${id}" data-inkit>+ Add free</button></div></div>`; }).join('');
  $('.ups').hidden = ups.length === 0;
  renderKitButtons();
  store.set('sp_kit', kit);
}
function addKit(id, inDrawer) {
  if (!CATALOG[id]) return;
  if (kit.includes(id)) { if (!inDrawer) openDrawer(); return; }
  kit.push(id); renderKit();
  $$('[data-kit-count]').forEach(c => { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); });
  toast(`<b>✦</b> Saved: ${CATALOG[id].t}`);
  if (!inDrawer) openDrawer();
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'); if (a) { e.preventDefault(); addKit(a.dataset.add, a.hasAttribute('data-inkit')); }
  const r = e.target.closest('[data-remove]'); if (r) { kit = kit.filter(k => k !== r.dataset.remove); renderKit(); }
});
function openDrawer() { closeAll(true); drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); scrim.classList.add('is-on'); lockScroll(true); setTimeout(() => $('.x', drawer).focus(), 300); }

/* ---------------- Modal / search / menu ---------------- */
const modal = $('.modal'), search = $('.search'), mnav = $('.mnav'), burger = $('.burger');
function openModal(k) { closeAll(true); $('[data-modal-k]').textContent = k || 'Before you go'; modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); lockScroll(true); setTimeout(() => $('#md-email').focus({ preventScroll: true }), 400); }
function closeAll(keep) {
  [drawer, modal, search, mnav].forEach(el => { el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); });
  burger.setAttribute('aria-expanded', 'false'); $('.notes').classList.remove('is-open');
  if (!keep) scrim.classList.remove('is-on');
  lockScroll(false);
}
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]');
  if (o) {
    e.preventDefault(); const k = o.dataset.open;
    if (k === 'kit') openDrawer();
    if (k === 'ebook') openModal('Free ebook');
    if (k === 'search') { closeAll(true); search.classList.add('is-open'); search.setAttribute('aria-hidden', 'false'); scrim.classList.add('is-on'); setTimeout(() => $('#s-in').focus({ preventScroll: true }), 400); }
  }
  if (e.target.closest('[data-close]') || e.target === modal) closeAll();
  const a = e.target.closest('a[href^="#"]');
  if (a && a.getAttribute('href').length > 1) {
    const t = $(a.getAttribute('href'));
    if (t) { e.preventDefault(); closeAll(); if (!a.dataset.guide) scrollToEl(t); }
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
$('#s-in').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.value.trim()) location.href = 'https://sevenponds.com/?s=' + encodeURIComponent(e.target.value.trim()); });
burger.addEventListener('click', () => { const open = !mnav.classList.contains('is-open'); closeAll(); if (open) { mnav.classList.add('is-open'); mnav.setAttribute('aria-hidden', 'false'); burger.setAttribute('aria-expanded', 'true'); lockScroll(true); } });

const canExit = () => !store.get('sp_sub', false) && !sessionStorage.getItem('sp5_exit') && !$('.drawer.is-open,.modal.is-open');
const born = Date.now();
document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY <= 0 && Date.now() - born > 10000 && canExit()) { sessionStorage.setItem('sp5_exit', '1'); openModal('Before you go'); } });
if (isTouch) setTimeout(() => { if (canExit() && scrollY > innerHeight * 2) { sessionStorage.setItem('sp5_exit', '1'); openModal('A gift for you'); } }, 50000);
if (params.get('popup') === '1') setTimeout(() => openModal('Before you go'), 1800);

/* ---------------- Forms ---------------- */
const okEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
$$('form[data-form]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const inp = $('input[type=email]', f);
  if (!okEmail(inp.value.trim())) { inp.classList.remove('is-err'); void inp.offsetWidth; inp.classList.add('is-err'); inp.focus(); toast('Please enter a valid email address'); return; }
  inp.classList.remove('is-err'); store.set('sp_sub', true);
  const ok = $('.capture__ok', f); if (ok) ok.hidden = false; inp.value = '';
  const k = f.dataset.form;
  if ((k === 'ebook' || k === 'modal') && !kit.includes('ebook')) { kit.push('ebook'); renderKit(); }
  toast(k === 'kit' ? `<b>✦</b> Your kit is on its way (${kit.length} items)` : '<b>✦</b> Thank you. Check your inbox.');
  if (k === 'modal') setTimeout(closeAll, 1800);
}));

/* ---------------- Header + mobile bar ---------------- */
const header = $('.header'), mbar = $('.mbar'); let lastY = scrollY;
const onScroll = () => {
  const y = scrollY;
  header.classList.toggle('is-solid', y > 30);
  if (y > 600 && y > lastY + 4 && !mnav.classList.contains('is-open')) header.classList.add('is-hidden');
  else if (y < lastY - 4 || y < 600) header.classList.remove('is-hidden');
  lastY = y;
  mbar.classList.toggle('is-on', y > innerHeight * .8 && y + innerHeight < document.documentElement.scrollHeight - innerHeight * .8);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------------- Motion ---------------- */
function setupMotion() {
  if (!anim) return;
  const mm = G.matchMedia();
  // Hero intro
  const tl = G.timeline({ defaults: { ease: 'expo.out' }, delay: .15 });
  tl.from('.hero__chip', { y: 16, opacity: 0, duration: 1 })
    .from('.hero__t .ln>span', { yPercent: 110, duration: 1.4, stagger: .1 }, .1)
    .from('.hero__lede, .hero__ctas, .trust', { y: 20, opacity: 0, duration: 1.1, stagger: .08 }, .5)
    .from('.stage__img', { y: 60, opacity: 0, duration: 1.6 }, .6)
    .from('.float', { opacity: 0, scale: .85, duration: 1.2, stagger: .12 }, 1);
  // Headline + content reveals
  $$('.h2, .final__t, .qcard blockquote').forEach(el => G.from(el, { y: 40, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
  const rise = '.tag, .lede, .seg, .rpanel, .bx, .ucard, .upanel__l > *:not(.tag):not(.h2):not(.lede), .epanel__art, .ticks li, .capture, .finder, .pop, .cat, .join, .events__ctl, .ev, .jlead, .jcard, .jsub, .lib, .qcard cite, .say, .ppanel, .p3 li, .faq__list details, .contact, .fpanel__img, .footer__g > div, .guides__r';
  $$(rise).forEach(el => {
    if (el.closest('.hero') || el.closest('.drawer') || el.closest('.modal') || el.closest('.notes')) return;
    G.from(el, { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: el, start: 'top 92%' } });
  });
  // Parallax
  $$('[data-speed]').forEach(img => G.fromTo(img, { yPercent: -(+img.dataset.speed * 50) }, { yPercent: +img.dataset.speed * 50, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  G.from('.book', { y: 70, rotateY: -50, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.epanel', start: 'top 70%' } });
  G.from('.footer__word', { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.footer__word', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  mm.add('(min-width:721px)', () => {
    // Hero image opens up as you scroll
    G.fromTo('.stage__img', { scale: .9 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.hero__stage', start: 'top 95%', end: 'top 25%', scrub: true } });
    // Floating cards drift at different depths
    $$('.float').forEach(f => G.to(f, { y: -40 * +f.dataset.depth, ease: 'none', scrollTrigger: { trigger: '.hero__stage', start: 'top bottom', end: 'bottom top', scrub: true } }));
  });
}

/* ---------------- Design notes (?notes=1) ---------------- */
const NOTES = [
  ['Announcement bar', 'The free ebook is the best lead magnet on the site, so it sits in a slim dark bar at the very top. One click opens a short email form.', 'Captures emails from people who never scroll.'],
  ['Hero', 'Clean, centred and bright: their brand line "The end of life can be beautiful." in large modern type with a soft colour gradient, two clear buttons and three trust points. Below, the hero photo opens up as you scroll, with small floating cards that preview the checklist, next event and Planning Kit.', 'Calm first impression, instant trust, and a direct path for people in crisis.'],
  ['Where are you today?', 'A simple switch with five situations. Pick one and the panel shows a photo, 3 numbered next steps, one clear button and "Save to my kit".', 'Every visitor finds their own path in one tap.'],
  ['Inside SevenPonds', 'The seven "ponds" as a bento grid: photo tiles, a list of the five guides, a search tile and a dark community tile. Each tile links to its part of the site.', 'Shows how much the site offers at a glance, in a modern, tidy way.'],
  ['First 48 hours', 'A soft gradient panel with a breathing circle, a real phone number and a checklist with a progress ring that remembers your ticks. The same progress shows in the hero card.', 'Trust and return visits; first "Save to kit" moment.'],
  ['Planning guides', 'A guide explorer: the five guides listed on the left, a big preview on the right. It moves to the next guide every few seconds while on screen (with a small progress bar), and stops the moment someone picks one. Each preview shows the steps, reading time and a save button, with "Save all 5" below the list.', 'Main engagement point; feeds the kit, which feeds email sign-ups.'],
  ['Free ebook', 'A pastel panel with a 3D book you can tilt, a short list of what is inside and one email field.', 'Highest-converting form on the page.'],
  ['Venues & services', 'A big, app-style search bar comes first, with one-tap popular cities. Below, six clean category cards with photos and listing counts, plus a slim banner for professionals.', 'Drives directory traffic, which is listing revenue.'],
  ['Events', 'A side-scrolling rail of event cards (drag, swipe or use the arrows) with date badges, prices and "seats left". The next event shows a live countdown, and the last card invites hosts to list an event.', 'Urgency gets more sign-ups; also brings in new event partners.'],
  ['The Journal', 'A large lead story with a frosted caption, two side stories and a gradient subscribe card in the same grid.', 'Second email capture; keeps SEO visitors reading.'],
  ['Healing Library quote', 'A rounded pastel dawn photo with one quote and the six library categories as soft buttons.', 'Emotional pause before the final asks.'],
  ['Reader stories', 'Three quote cards, the middle one in dark ink and slightly lower for rhythm.', 'Social proof just before the business asks.'],
  ['Partner Network', 'A dark panel for the second audience (professionals), with three simple steps and one clear button.', 'B2B sign-ups without distracting families earlier on.'],
  ['FAQ', 'Clean accordion cards next to a "Talk to our team" card with call and contact buttons.', 'Removes doubts right before the last form.'],
  ['Final sign-up', 'A soft moving gradient panel with their line "We care. And we know you do too.", one email field and a sunrise photo.', 'Memorable, warm ending with a final sign-up.']
];
const EXTRA = [
  ['Planning Kit side drawer', 'Works like a premium shopping cart for free resources: a progress bar with rewards at 3 and 5 items, "Families often add these too" suggestions, and one email field to send everything.'],
  ['Floating header + mobile bar', 'A glass "island" header that hides when you scroll down and comes back when you scroll up, and a sticky bar on mobile with the two key actions.']
];
if (params.get('notes') === '1') {
  const btn = $('.notes-btn'), panel = $('.notes'), list = $('.notes__l');
  btn.hidden = false;
  list.innerHTML = NOTES.map((n, i) => `<li data-go="${i + 1}"><b><i>${i + 1}</i>${n[0]}</b>${n[1]}<em>Goal: ${n[2]}</em></li>`).join('') + EXTRA.map(n => `<li><b><i>+</i>${n[0]}</b>${n[1]}</li>`).join('');
  $$('[data-note]').forEach(s => { const p = document.createElement('span'); p.className = 'pin'; p.textContent = s.dataset.note; if (getComputedStyle(s).position === 'static') s.style.position = 'relative'; s.appendChild(p); });
  btn.addEventListener('click', () => { panel.classList.toggle('is-open'); panel.setAttribute('aria-hidden', !panel.classList.contains('is-open')); });
  $('[data-notes-close]').addEventListener('click', () => panel.classList.remove('is-open'));
  list.addEventListener('click', e => { const li = e.target.closest('[data-go]'); if (!li) return; if (innerWidth < 900) panel.classList.remove('is-open'); scrollToEl($(`[data-note="${li.dataset.go}"]`)); });
}

/* ---------------- Init ---------------- */
setPath(0); setGuide(0);
renderKit();
setupMotion();
addEventListener('load', () => { moveInd(); ST && ST.refresh(); });
if (document.fonts) document.fonts.ready.then(() => { moveInd(); ST && ST.refresh(); });
})();
