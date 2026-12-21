/* =========================================================
   SevenPonds v4 — "The Quiet Edition"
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
  lenis = new Lenis({ lerp: 0.085 });
  if (G) { lenis.on('scroll', () => ST && ST.update()); G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
  else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
}
const scrollToEl = el => { if (!el) return; lenis ? lenis.scrollTo(el, { offset: -70, duration: 1.5 }) : el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); };
const lockScroll = on => { if (lenis) on ? lenis.stop() : lenis.start(); document.documentElement.style.overflow = on ? 'hidden' : ''; };

/* ---------------- Toast ---------------- */
const toastEl = $('.toast'); let toastT;
const toast = html => { toastEl.innerHTML = html; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3200); };

/* ---------------- Data ---------------- */
const PATHS = [
  { t: 'Someone has just died', s: 'The first hours and days', img: '../images/p-connect.jpg',
    steps: [['Get a legal pronouncement', 'A doctor or hospice nurse confirms the death.'], ['Tell close family', 'Ask one person to help share the news.'], ['Choose a funeral home', 'Compare options. You can take your time.']],
    cta: 'Open the 48-hour checklist', href: '#urgent', add: 'when-dies' },
  { t: 'I\'m planning a memorial', s: 'Funeral or celebration of life', img: '../images/p-gather.jpg',
    steps: [['Pick a date and place', 'Gardens, halls, beaches or home.'], ['Choose music and readings', 'Rituals that tell their story.'], ['Invite and share', 'Keepsakes and a memory table.']],
    cta: 'Get the free celebration ebook', href: '#ebook', add: 'celebration' },
  { t: 'I\'m grieving', s: 'Support for the weeks ahead', img: '../images/e-meadow.jpg',
    steps: [['Understand what you feel', 'Grief has no timeline and no right way.'], ['Join a support circle', 'Free groups, online and in person.'], ['Find words that help', 'Books, films, music and poetry.']],
    cta: 'Read the grief guide', href: '#guides', guide: 4, add: 'grief' },
  { t: 'I\'m planning ahead', s: 'For myself or a loved one', img: '../images/p-plan.jpg',
    steps: [['Write down your wishes', 'Burial, cremation, service and music.'], ['Talk with your family', 'A gentle guide to starting the talk.'], ['Compare options and costs', 'Know your choices and your rights.']],
    cta: 'Start planning ahead', href: '#guides', guide: 1, add: 'funeral' },
  { t: 'I\'m caring for someone', s: 'Serious illness and hospice', img: '../images/e-tree.jpg',
    steps: [['Learn about hospice care', 'What it is and when to ask for it.'], ['Set up advance directives', 'Make sure their wishes are known.'], ['Care for yourself too', 'Support for caregivers.']],
    cta: 'Explore end-of-life care', href: 'https://sevenponds.com/learn-about-end-of-life', add: 'contacts' }
];
const PONDS = [
  ['Learn', 'Plain-English answers on illness, hospice, advance directives, funerals and grief.', 'https://sevenponds.com/learn-about-end-of-life', '../images/p-learn.jpg', 'i'],
  ['Plan', 'Five step-by-step planning guides, each with a free checklist.', '#guides', '../images/p-plan.jpg', 'ii'],
  ['Gather', 'Seminars, retreats, Death Cafés and grief circles.', '#events', '../images/p-gather.jpg', 'iii'],
  ['Find', 'Celebrants, venues, musicians and scattering services.', '#services', '../images/p-find.jpg', 'iv'],
  ['Read', 'SevenPonds Magazine: traditions, ideas and stories.', '#journal', '../images/denmark.jpg', 'v'],
  ['Heal', 'Books, films, music and poetry that help hearts mend.', '#library', '../images/p-heal.jpg', 'vi'],
  ['Connect', 'Our caring community and the Partner Network.', '#partners', '../images/e-lily.jpg', 'vii']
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

/* ---------------- Router (Where are you today?) ---------------- */
const pathsEl = $('[data-paths]');
pathsEl.innerHTML = PATHS.map((p, i) => `
  <li class="pc${i === 0 ? ' is-open' : ''}">
    <img class="pc__img" src="${p.img}" alt="" loading="lazy">
    <button class="pc__h" aria-expanded="${i === 0}" aria-controls="pc-${i}"><span class="mono">0${i + 1}</span><b>${p.t}</b></button>
    <div class="pc__c" id="pc-${i}">
      <p class="pc__s mono">0${i + 1} · ${p.s}</p>
      <h3 class="pc__t">${p.t}</h3>
      <ol class="pc__steps">${p.steps.map((s, k) => `<li><span class="mono">Step 0${k + 1}</span><b>${s[0]}</b><p>${s[1]}</p></li>`).join('')}</ol>
      <div class="pc__go"><a class="btn btn--light btn--sm" href="${p.href}" data-guide="${p.guide ?? ''}">${p.cta} <span class="arr">→</span></a><button class="btn btn--glass btn--sm" data-add="${p.add}">+ Save to my kit</button></div>
    </div>
  </li>`).join('');
const pcs = $$('.pc');
function openPc(li) {
  if (li.classList.contains('is-open')) return;
  pcs.forEach(x => { const on = x === li; x.classList.toggle('is-open', on); $('.pc__h', x).setAttribute('aria-expanded', on); });
  clearTimeout(openPc.t); openPc.t = setTimeout(() => ST && ST.refresh(), 950);
}
const fine = matchMedia('(hover:hover) and (pointer:fine) and (min-width:861px)');
pcs.forEach(li => {
  $('.pc__h', li).addEventListener('click', () => openPc(li));
  li.addEventListener('mouseenter', () => { if (fine.matches) { clearTimeout(li._t); li._t = setTimeout(() => openPc(li), 120); } });
  li.addEventListener('mouseleave', () => clearTimeout(li._t));
});
document.addEventListener('click', e => {
  const g = e.target.closest('[data-guide]');
  if (g && g.dataset.guide !== '') setTimeout(() => focusGuide(+g.dataset.guide), 900);
});

/* ---------------- Contents (Seven ponds) ---------------- */
const toc = $('[data-toc]'), cimg = $('[data-cimg]'), ccap = $('[data-ccap]');
toc.innerHTML = PONDS.map((p, i) => `<li${i === 0 ? ' class="is-on"' : ''}><a href="${p[2]}" data-i="${i}"><span class="mono">0${i + 1}</span><b>${p[0]}</b><span class="pg">${p[4]}</span><p>${p[1]}</p></a></li>`).join('');
PONDS.forEach(p => { const im = new Image(); im.src = p[3]; });
let tocI = 0;
function setToc(i) {
  if (i === tocI) return; tocI = i;
  $$('li', toc).forEach((l, k) => l.classList.toggle('is-on', k === i));
  ccap.textContent = `Fig. 0${i + 1}: ${PONDS[i][0]}`;
  if (G) G.to(cimg, { opacity: 0, scale: 1.04, duration: .25, onComplete: () => { cimg.src = PONDS[i][3]; G.to(cimg, { opacity: 1, scale: 1, duration: .6, ease: 'power3.out' }); } });
  else cimg.src = PONDS[i][3];
}
$$('a', toc).forEach(a => a.addEventListener('mouseenter', () => setToc(+a.dataset.i)));

/* ---------------- Urgent checklist ---------------- */
const checks = $$('.check input');
const us = store.get('sp_urgent', []);
checks.forEach((c, i) => { c.checked = !!us[i]; c.addEventListener('change', updU); });
function updU() {
  const st = checks.map(c => c.checked); store.set('sp_urgent', st);
  const n = st.filter(Boolean).length;
  $('[data-urgent-count]').textContent = n;
  $('[data-urgent-bar]').style.width = (n / checks.length * 100) + '%';
  if (n === checks.length) toast('<b>✦</b> You did it. One step at a time is enough.');
}
updU();
const bw = $('[data-breath]'); let inh = true;
setInterval(() => { inh = !inh; bw.textContent = inh ? 'Breathe in' : 'Breathe out'; }, 4000);

/* ---------------- Guides ---------------- */
const tlList = $('[data-tllist]');
tlList.innerHTML = GUIDES.map((g, i) => `
  <li class="tl__i" id="guide-${g.id}">
    <div class="tl__n"><span class="mono">Chapter</span><b>0${i + 1}</b></div>
    <div class="tl__c">
      <div class="tl__meta mono"><em>${g.tag}</em><span>·</span><span>${g.time}</span><span>·</span><span>Guide ${i + 1} of 5</span></div>
      <h3><a href="${g.href}">${g.t}</a></h3>
      <p>${g.d}</p>
      <ol class="tl__steps">${g.steps.map((st, k) => `<li><span class="mono">0${k + 1}</span>${st}</li>`).join('')}</ol>
      <div class="tl__ctas"><a class="btn btn--ink" href="${g.href}">Read the guide <span class="arr">→</span></a><button class="btn btn--line tl__add" data-add="${g.id}">+ Save checklist</button></div>
    </div>
    <a class="tl__img" href="${g.href}" data-cursor="Read" aria-label="${g.t}"><img src="${g.img}" alt="" loading="lazy"><span class="mono">${g.time}</span><i>↗</i></a>
  </li>`).join('');
const tlItems = $$('.tl__i', tlList);
const tlNav = $('[data-tlnav]');
tlNav.innerHTML = GUIDES.map((g, i) => `<button aria-label="Guide ${i + 1}: ${g.t}">0${i + 1}</button>`).join('');
const tlBtns = $$('button', tlNav);
const setTl = i => { tlItems.forEach((el, k) => el.classList.toggle('is-on', k <= i)); tlBtns.forEach((b, k) => b.classList.toggle('is-on', k === i)); };
setTl(0);
function focusGuide(i) { const el = tlItems[i]; if (el) scrollToEl(el); }
tlBtns.forEach((b, i) => b.addEventListener('click', () => focusGuide(i)));
$('[data-addall]').addEventListener('click', () => { const add = GUIDES.filter(g => !kit.includes(g.id)); add.forEach(g => kit.push(g.id)); renderKit(); if (add.length) toast(`<b>✦</b> Saved ${add.length} guide checklist${add.length > 1 ? 's' : ''}`); openDrawer(); });

/* ---------------- Ebook tilt ---------------- */
const book = $('[data-tilt]');
if (book && !isTouch) {
  const art = book.parentElement;
  art.addEventListener('mousemove', e => { const r = art.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; book.style.transform = `rotateY(${-14 + x * 22}deg) rotateX(${4 - y * 14}deg)`; });
  art.addEventListener('mouseleave', () => book.style.transform = '');
}

/* ---------------- Services / events ---------------- */
$('.finder').addEventListener('submit', () => { const w = $('#f-what').value, where = $('#f-where').value.trim().replace(/[<>]/g, ''); toast(`Searching <b>${w}</b>${where ? ' near ' + where : ''}…`); });
$$('.finder__pop button').forEach(b => b.addEventListener('click', () => { $('#f-where').value = b.dataset.city; $('.finder').requestSubmit(); }));
$$('.bento a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); toast(`Showing <b>${$('b', a).textContent}</b> near you`); }));
const evs = $$('.evc');
function markFeat() { const vis = evs.filter(li => !li.classList.contains('is-out')); evs.forEach(li => li.classList.toggle('is-feat', li === vis[0])); $('.evgrid').classList.toggle('is-few', vis.length < 4); tickCd(); }
function tickCd() {
  const f = $('.evc.is-feat'); if (!f) return;
  const ms = Math.max(0, new Date(f.dataset.date) - Date.now());
  const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, sec = Math.floor(ms / 1e3) % 60;
  $('[data-cd]', f).innerHTML = [['Days', d], ['Hrs', h], ['Min', m], ['Sec', sec]].map(([k, v]) => `<span><b>${String(v).padStart(2, '0')}</b>${k}</span>`).join('');
}
markFeat(); setInterval(tickCd, 1000);
$$('.tabs button').forEach(b => b.addEventListener('click', () => {
  $$('.tabs button').forEach(x => x.classList.toggle('is-on', x === b));
  evs.forEach(li => li.classList.toggle('is-out', b.dataset.ev !== 'all' && li.dataset.type !== b.dataset.ev));
  markFeat();
  if (window.gsap) gsap.fromTo(evs.filter(li => !li.classList.contains('is-out')), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .7, stagger: .06, ease: 'power3.out' });
  ST && ST.refresh();
}));
evs.forEach(li => $('a', li).addEventListener('click', e => { e.preventDefault(); toast(`Reserved a spot: <b>${$('.evc__t', li).textContent}</b>`); }));

/* ---------------- Stories ---------------- */
const says = $$('.say__i'), sayN = $('[data-say-n]'); let sI = 0, sT;
const setSay = i => { sI = (i + says.length) % says.length; says.forEach((s, k) => s.classList.toggle('is-on', k === sI)); sayN.textContent = `0${sI + 1} / 0${says.length}`; clearInterval(sT); sT = setInterval(() => setSay(sI + 1), 7000); };
$$('[data-say]').forEach(b => b.addEventListener('click', () => setSay(sI + +b.dataset.say)));
setSay(0);

/* ---------------- Planning Kit (side cart) ---------------- */
let kit = store.get('sp_kit', []).filter(id => CATALOG[id]);
const drawer = $('.drawer'), scrim = $('.scrim');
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
  $$('button[data-add]:not([data-inkit])').forEach(b => {
    const on = kit.includes(b.dataset.add);
    if (!b.dataset.label) b.dataset.label = b.textContent;
    b.textContent = on ? '✓ Saved' : b.dataset.label;
    if (b.classList.contains('tl__add')) b.classList.toggle('is-saved', on);
  });
  const all = $('[data-addall]'); if (all) { const done = GUIDES.every(g => kit.includes(g.id)); all.textContent = done ? '✓ All 5 saved' : 'Save all 5 guides'; all.classList.toggle('is-saved', done); }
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
renderKit();

/* ---------------- Modal / search / menu ---------------- */
const modal = $('.modal'), search = $('.search'), mnav = $('.mnav'), burger = $('.burger');
function openModal(k) { closeAll(true); $('[data-modal-k]').textContent = k || 'Before you go'; modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); lockScroll(true); setTimeout(() => $('#md-email').focus(), 400); }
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
    if (k === 'search') { closeAll(true); search.classList.add('is-open'); search.setAttribute('aria-hidden', 'false'); setTimeout(() => $('#s-in').focus(), 400); }
  }
  if (e.target.closest('[data-close]') || e.target === modal) closeAll();
  const a = e.target.closest('a[href^="#"]');
  if (a && a.getAttribute('href').length > 1) { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); closeAll(); scrollToEl(t); } }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
$('#s-in').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.value.trim()) location.href = 'https://sevenponds.com/?s=' + encodeURIComponent(e.target.value.trim()); });
burger.addEventListener('click', () => { const open = !mnav.classList.contains('is-open'); closeAll(); if (open) { mnav.classList.add('is-open'); mnav.setAttribute('aria-hidden', 'false'); burger.setAttribute('aria-expanded', 'true'); lockScroll(true); } });

const canExit = () => !store.get('sp_sub', false) && !sessionStorage.getItem('sp4_exit') && !$('.drawer.is-open,.modal.is-open');
const born = Date.now();
document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY <= 0 && Date.now() - born > 10000 && canExit()) { sessionStorage.setItem('sp4_exit', '1'); openModal('Before you go'); } });
if (isTouch) setTimeout(() => { if (canExit() && scrollY > innerHeight * 2) { sessionStorage.setItem('sp4_exit', '1'); openModal('A gift for you'); } }, 50000);
if (params.get('popup') === '1') setTimeout(() => openModal('Before you go'), 2600);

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
  header.classList.toggle('is-solid', y > 40);
  if (y > 500 && y > lastY + 3 && !mnav.classList.contains('is-open')) header.classList.add('is-hidden');
  else if (y < lastY - 3 || y < 500) header.classList.remove('is-hidden');
  lastY = y;
  mbar.classList.toggle('is-on', y > innerHeight * .7 && y + innerHeight < document.documentElement.scrollHeight - innerHeight * .8);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------------- Cursor + floating images ---------------- */
if (!isTouch) {
  const cur = $('.cursor'), cc = $('.cursor__c'), lab = $('.cursor__c em'), fl = $('.float-img'), fimg = $('img', fl);
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my, fx = mx, fy = my;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  const loop = () => {
    cx += (mx - cx) * .22; cy += (my - cy) * .22; fx += (mx - fx) * .1; fy += (my - fy) * .1;
    cc.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
    fl.style.left = fx + 'px'; fl.style.top = fy + 'px';
    requestAnimationFrame(loop);
  };
  loop();
  $$('.story, .contents__frame').forEach(el => el.dataset.cursor = 'Read');
  document.addEventListener('pointerover', e => {
    const l = e.target.closest('[data-cursor]'), h = e.target.closest('a,button,label,summary,select,input');
    cur.classList.toggle('is-label', !!l); cur.classList.toggle('is-hover', !l && !!h);
    lab.textContent = l ? l.dataset.cursor : '';
    const im = e.target.closest('[data-img]');
    if (im && !(im.classList.contains('path__h') && im.parentElement.classList.contains('is-open'))) { if (fimg.getAttribute('src') !== im.dataset.img) fimg.src = im.dataset.img; fl.classList.add('is-on'); }
    else fl.classList.remove('is-on');
  });
  $$('.magnetic').forEach(m => {
    m.addEventListener('mousemove', e => { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
    m.addEventListener('mouseleave', () => m.style.transform = '');
  });
}

/* ---------------- Text helpers ---------------- */
function splitWords(el) {
  const nodes = [...el.childNodes]; el.textContent = '';
  const add = (txt, parent) => txt.split(/(\s+)/).forEach(w => {
    if (!w) return;
    if (/^\s+$/.test(w)) { parent.appendChild(document.createTextNode(' ')); return; }
    const o = document.createElement('span'); o.className = 'split-w';
    const i = document.createElement('span'); i.textContent = w; o.appendChild(i); parent.appendChild(o);
  });
  nodes.forEach(n => { if (n.nodeType === 3) add(n.textContent, el); else { const c = n.cloneNode(false); el.appendChild(c); add(n.textContent, c); } });
  return $$('.split-w > span', el);
}
const fillEl = $('[data-fill]');
const fillW = (() => { const t = fillEl.textContent.trim(); fillEl.innerHTML = t.split(' ').map(w => `<span class="w">${w}</span>`).join(' '); return $$('.w', fillEl); })();

/* ---------------- Motion ---------------- */
function setupMotion() {
  if (!anim) { fillW.forEach(w => w.classList.add('on')); return; }
  const mm = G.matchMedia();
  // Guides timeline: rail fills with scroll, chapters light up as they pass the middle
  G.to('[data-tlfill]', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-tl]', start: 'top 55%', end: 'bottom 60%', scrub: .4 } });
  tlItems.forEach((el, i) => ST.create({ trigger: el, start: 'top 55%', end: 'bottom 55%', onToggle: st => { if (st.isActive) setTl(i); }, onLeaveBack: () => { if (i === 0) setTl(0); } }));
  tlItems.forEach(el => { const n = $('.tl__n b', el); G.from(n, { yPercent: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 80%' } }); });
  // Headline words
  $$('[data-split]').forEach(el => {
    const ws = splitWords(el);
    G.from(ws, { yPercent: 118, duration: 1.3, ease: 'expo.out', stagger: .04, scrollTrigger: { trigger: el, start: 'top 86%' } });
  });
  // Gentle rise-ins
  const rise = '.eyebrow, .lede, .pc, .pcs__hint, .toc li, .urgent__card, .check li, .ebook__list li, .capture, .finder, .finder__pop, .bento li, .join, .tabs, .evc, .events__f, .story, .sub, .say__nav, .p3 li, .faq__list details, .footer__g > div, .tl__c, .tl__end, .lib, .quote__k, .quote cite, .urgent__help, .breath, .seal';
  $$(rise).forEach(el => {
    if (el.closest('.hero') || el.closest('.drawer') || el.closest('.modal') || el.closest('.notes')) return;
    G.from(el, { y: 36, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } });
  });
  // Word fill
  ST.create({ trigger: fillEl, start: 'top 80%', end: 'bottom 40%', scrub: true, onUpdate: s => { const k = Math.round(s.progress * fillW.length); fillW.forEach((w, i) => w.classList.toggle('on', i < k)); } });
  // Parallax
  $$('[data-speed]').forEach(img => G.fromTo(img, { yPercent: -(+img.dataset.speed * 100) }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  // Image reveals
  $$('.story__img, .partners__img, .tl__img, .contents__frame').forEach(w => G.from(w, { clipPath: 'inset(100% 0 0 0)', duration: 1.5, ease: 'expo.out', scrollTrigger: { trigger: w, start: 'top 88%' } }));
  G.from('.book', { y: 80, rotateY: -40, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.ebook', start: 'top 70%' } });

  mm.add('(min-width:721px)', () => {
    // Plate expands from a framed print to full-bleed
    G.fromTo('.plate__frame', { clipPath: 'inset(0% 16% 0% 16% round 14px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '.plate', start: 'top 85%', end: 'center 45%', scrub: true } });
    G.fromTo('.plate__frame img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.plate', start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  mm.add('(max-width:720px)', () => {
    G.fromTo('.plate__frame', { clipPath: 'inset(0% 6% 0% 6% round 10px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '.plate', start: 'top 90%', end: 'center 50%', scrub: true } });
  });
  // Footer mark rises
  G.from('.footer__mark img', { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.footer__mark', start: 'top bottom', end: 'bottom bottom', scrub: true } });
}

/* ---------------- Design notes (?notes=1) ---------------- */
const NOTES = [
  ['Announcement bar', 'The free ebook is the best lead magnet on the site, so it sits at the very top of every page. One click opens a short email form.', 'Captures emails from people who never scroll.'],
  ['Hero', 'Their own brand line, "The end of life can be beautiful.", set very large like a magazine cover, with small photo shapes inside the words. The most urgent action ("Someone just died: start here") is the first button.', 'Strong first impression, and the most stressed visitors get help in one click.'],
  ['Where are you today?', 'Five photo cards, one per situation. Hover (or tap) and the card opens wide to show 3 gentle next steps, one clear button and "Save to my kit". Visual, calm and one tap to the right help, instead of a confusing menu.', 'Every visitor finds their own path in seconds; more clicks into guides and the kit.'],
  ['Inside SevenPonds', 'The 7 areas of the site shown like a magazine table of contents, with the photo changing on hover. The text fills in as you scroll.', 'Shows how much the site offers, in a calm, premium way.'],
  ['First 48 hours', 'Many visitors come from Google in a crisis. A calm checklist that remembers progress, with a real phone number next to it.', 'Trust and return visits; first "Save to kit" moment.'],
  ['Planning guides', 'The core product, told as five numbered chapters on a timeline. The line fills as you scroll, so people always know where they are and how much is left. Each chapter shows its steps, a photo, and a one-tap save; "Save all 5" at the end fills the kit in one go.', 'Main engagement point; feeds the kit, which feeds email sign-ups.'],
  ['Free ebook', 'We ask for the email only after we have helped. Clear list of what is inside, a 3D book and a privacy line.', 'Highest-converting form on the page.'],
  ['Venues & services', 'Search comes first (highest intent), with one-tap popular cities. Categories are big photo tiles in a magazine-style grid, with listing counts to show how much is there.', 'Drives directory traffic, which is listing revenue for SevenPonds.'],
  ['Events', 'The next event is featured large with a live countdown and "seats left", the rest sit beside it as cards with date badges and prices. The online / in-person filter re-picks the featured event.', 'Urgency and clear dates get more sign-ups; promotes partner events.'],
  ['The Journal', 'Their magazine as a real editorial spread with a masthead, plus an inline subscribe line.', 'Second email capture; keeps SEO visitors reading.'],
  ['Healing Library quote', 'A full-width pastel dawn photo and one quote: a quiet pause before the final asks.', 'Emotional pacing keeps people scrolling.'],
  ['Reader stories', 'Social proof just before the business asks.', 'Trust before conversion.'],
  ['Partner Network', 'The second audience (professionals) gets its own section near the end, so families are not distracted early.', 'B2B sign-ups without hurting the family journey.'],
  ['FAQ', 'Answers the doubts that stop people ("Is it free?", "Are services vetted?") right before the last form.', 'Removes friction before the final CTA.'],
  ['Final sign-up', 'Their line "We care. And we know you do too." very large, one email field, then a soft sunrise photo.', 'Memorable, on-brand ending with a final sign-up.']
];
const EXTRA = [
  ['Planning Kit side drawer', 'Works like a shopping cart for free resources: progress bar with rewards at 3 and 5 items, "Families often add these too" suggestions, and one email field to send it all.'],
  ['Exit intent + mobile bar', 'A gentle ebook offer when a desktop visitor is about to leave (once per session), and a sticky bar on mobile with the two key actions.']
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

/* ---------------- Preloader + hero intro ---------------- */
const pre = $('.pre'), preN = $('.pre__n');
const first = !sessionStorage.getItem('sp4_seen'); sessionStorage.setItem('sp4_seen', '1');
setupMotion();
function intro() {
  pre.classList.add('is-done');
  document.body.classList.remove('is-loading');
  setTimeout(() => pre.remove(), 1400);
  if (!anim) return;
  const tl = G.timeline({ defaults: { ease: 'expo.out' }, delay: .35 });
  tl.from('.hl__in', { yPercent: 105, duration: 1.6, stagger: .12 })
    .from('.pill', { width: 0, duration: 1.4, ease: 'expo.inOut', clearProps: 'width' }, .5)
    .from('.pill img', { scale: 1.6, duration: 1.8 }, .5)
    .from('.hero__meta > *', { y: 12, opacity: 0, duration: 1, stagger: .08 }, .4)
    .from('.hero__foot > *', { y: 24, opacity: 0, duration: 1.2, stagger: .1 }, .9)
    .add(() => ST.refresh());
}
if (first && !reduced) {
  const o = { n: 0 };
  const end = () => setTimeout(intro, 250);
  if (G) G.to(o, { n: 100, duration: 1.8, ease: 'power2.inOut', onUpdate: () => preN.textContent = Math.round(o.n), onComplete: end });
  else end();
} else intro();
addEventListener('load', () => ST && ST.refresh());
})();
