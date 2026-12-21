/* =========================================================
   SevenPonds v3 — "From Night to Dawn"
   UI first (works even if the 3D scene can't load),
   then the WebGL pond scene is loaded on top.
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const G = window.gsap;
const ST = window.ScrollTrigger;
const isTouch = matchMedia('(hover:none),(pointer:coarse)').matches;
const isMobile = () => innerWidth <= 720;
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
const params = new URLSearchParams(location.search);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

if (G && ST) G.registerPlugin(ST);

/* ---------------- Smooth scroll ---------------- */
let lenis = null;
if (window.Lenis && !reduced) {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  if (G) {
    lenis.on('scroll', () => ST && ST.update());
    G.ticker.add(t => lenis.raf(t * 1000));
    G.ticker.lagSmoothing(0);
  } else {
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
}
const scrollToEl = (el) => {
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.6 });
  else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
};
const lockScroll = (on) => {
  if (lenis) on ? lenis.stop() : lenis.start();
  document.documentElement.style.overflow = on ? 'hidden' : '';
};
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  if (id.length < 2) return;
  const t = document.querySelector(id);
  if (!t) return;
  e.preventDefault();
  closeAll();
  scrollToEl(t);
});

/* ---------------- Toast ---------------- */
const toastEl = $('.toast');
let toastT;
function toast(html) {
  toastEl.innerHTML = html;
  toastEl.classList.add('is-on');
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3200);
}

/* ---------------- Text splitting ---------------- */
function splitWords(el) {
  const nodes = [...el.childNodes];
  el.textContent = '';
  const addWords = (text, parent) => {
    text.split(/(\s+)/).forEach(w => {
      if (!w) return;
      if (/^\s+$/.test(w)) { parent.appendChild(document.createTextNode(' ')); return; }
      const o = document.createElement('span'); o.className = 'split-w';
      const i = document.createElement('span'); i.textContent = w;
      o.appendChild(i); parent.appendChild(o);
    });
  };
  nodes.forEach(n => {
    if (n.nodeType === 3) addWords(n.textContent, el);
    else { const c = n.cloneNode(false); el.appendChild(c); addWords(n.textContent, c); }
  });
  return $$('.split-w > span', el);
}
function splitChars(row, colors) {
  const text = row.textContent.trim();
  row.textContent = '';
  const total = text.replace(/\s/g, '').length;
  let k = 0;
  text.split(' ').forEach((word, wi, arr) => {
    const w = document.createElement('span');
    w.style.display = 'inline-block'; w.style.whiteSpace = 'nowrap';
    [...word].forEach(ch => {
      const s = document.createElement('span'); s.className = 'ch'; s.textContent = ch;
      if (colors) s.style.color = colors(k / Math.max(1, total - 1));
      k++; w.appendChild(s);
    });
    row.appendChild(w);
    if (wi < arr.length - 1) row.appendChild(document.createTextNode(' '));
  });
  return $$('.ch', row);
}
const mixHex = (a, b, t) => {
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`;
};
const dawnGrad = t => t < .5 ? mixHex('#ffffff', '#f4b8a4', t * 2) : mixHex('#f4b8a4', '#f3d3a4', (t - .5) * 2);

/* ---------------- Hero: letters + intent ---------------- */
const heroRows = $$('.hero__row');
const heroChars = [
  ...splitChars(heroRows[0]),
  ...splitChars(heroRows[1], dawnGrad)
];

const PATHS = {
  died: { steps: ['Get a legal pronouncement', 'Tell close family', 'Choose a funeral home'], cta: 'Open the first-48-hours checklist', href: '#urgent' },
  celebrate: { steps: ['Pick a date and venue', 'Choose music and readings', 'Invite and share their story'], cta: 'Get the free celebration ebook', href: '#ebook' },
  grief: { steps: ['Understand what you feel', 'Join a free support circle', 'Find books, films and poetry'], cta: 'Start the grief guide', href: '#guides', guide: 4 },
  ahead: { steps: ['Write down your wishes', 'Talk with your family', 'Compare burial and cremation'], cta: 'Start planning ahead', href: '#guides', guide: 1 },
  ill: { steps: ['Learn about hospice care', 'Set up advance directives', 'Find caregiver support'], cta: 'Explore end-of-life care', href: '#ponds' }
};
const stepsEl = $('.intent__steps');
const intentCta = $('.intent__cta');
let currentPath = 'died';
function setPath(key, animate = true) {
  currentPath = key;
  const p = PATHS[key];
  $$('.intent__o').forEach(b => b.classList.toggle('is-on', b.dataset.path === key));
  const render = () => {
    stepsEl.innerHTML = p.steps.map(s => `<li>${s}</li>`).join('');
    intentCta.firstChild.textContent = p.cta + ' ';
    intentCta.setAttribute('href', p.href);
  };
  if (animate && G) {
    G.to([stepsEl, intentCta], { opacity: 0, y: 6, duration: .2, onComplete: () => { render(); G.to([stepsEl, intentCta], { opacity: 1, y: 0, duration: .45, ease: 'power3.out' }); } });
  } else render();
}
$$('.intent__o').forEach(b => b.addEventListener('click', () => setPath(b.dataset.path)));
setPath('died', false);
intentCta.addEventListener('click', () => {
  const g = PATHS[currentPath].guide;
  if (g != null) setTimeout(() => openGuide(g), 500);
});

/* ---------------- Urgent checklist ---------------- */
const checks = $$('.check input');
const urgentState = store.get('sp_urgent', []);
checks.forEach((c, i) => { c.checked = !!urgentState[i]; c.addEventListener('change', updUrgent); });
function updUrgent() {
  const st = checks.map(c => c.checked);
  store.set('sp_urgent', st);
  const n = st.filter(Boolean).length;
  $('[data-urgent-count]').textContent = `${n}/${checks.length}`;
  $('.prog__bar').style.strokeDashoffset = 119.4 * (1 - n / checks.length);
  if (n === checks.length) toast('<b>✦</b> You did it. One step at a time is enough.');
}
updUrgent();
const breathWord = $('.breath__w');
if (breathWord) {
  let inhale = true;
  setInterval(() => { inhale = !inhale; breathWord.textContent = inhale ? 'breathe in' : 'breathe out'; }, 4000);
}

/* ---------------- Seven ponds ---------------- */
const PONDS = [
  { t: 'Learn', d: 'Plain-English answers on serious illness, hospice, advance directives, funerals and grief.', cta: 'Explore topics', href: 'https://sevenponds.com/learn-about-end-of-life' },
  { t: 'Plan', d: 'Five step-by-step planning guides, each with a free printable checklist.', cta: 'See the guides', href: '#guides' },
  { t: 'Gather', d: 'Seminars, retreats, Death Cafés and grief circles, near you and online.', cta: 'Upcoming events', href: '#events' },
  { t: 'Find', d: 'Celebrants, venues, musicians and scattering services who care about families.', cta: 'Find a service', href: '#services' },
  { t: 'Read', d: 'SevenPonds Magazine: traditions, ideas and stories from around the world.', cta: 'Read the magazine', href: '#magazine' },
  { t: 'Heal', d: 'Books, films, music, poetry and sayings that help hearts mend.', cta: 'Open the library', href: '#library' },
  { t: 'Connect', d: 'Join our caring community, or list your service in the Partner Network.', cta: 'Join the community', href: '#partners' }
];
const pondBtns = $$('.pond');
const pfCenter = $('.pondfield__center');
let pondIdx = 0, pondAuto = true;
function setPond(i, user) {
  if (user) pondAuto = false;
  if (i === pondIdx && !user) return;
  pondIdx = i;
  pondBtns.forEach((b, k) => b.classList.toggle('is-on', k === i));
  const p = PONDS[i];
  const apply = () => {
    $('.pf__n', pfCenter).textContent = String(i + 1).padStart(2, '0');
    $('.pf__t', pfCenter).textContent = p.t;
    $('.pf__d', pfCenter).textContent = p.d;
    const a = $('.pf__a', pfCenter); a.firstChild.textContent = p.cta + ' '; a.href = p.href;
  };
  if (G) {
    const kids = [...pfCenter.children];
    G.to(kids, { opacity: 0, y: 8, duration: .2, stagger: .03, onComplete: () => { apply(); G.to(kids, { opacity: 1, y: 0, duration: .5, stagger: .05, ease: 'power3.out' }); } });
  } else apply();
}
pondBtns.forEach((b, i) => {
  b.addEventListener('mouseenter', () => !isTouch && setPond(i, true));
  b.addEventListener('click', () => setPond(i, true));
  b.addEventListener('focus', () => setPond(i, true));
});
let pondInView = false;
new IntersectionObserver(es => es.forEach(e => pondInView = e.isIntersecting), { threshold: .3 }).observe($('.pondfield'));
setInterval(() => { if (pondAuto && pondInView && !document.hidden) setPond((pondIdx + 1) % 7, false); }, 3800);

/* ---------------- Guides (expanding panels) ---------------- */
const GUIDES = [
  { id: 'when-dies', t: 'What to Do When Someone Dies', img: '../images/lake.jpg', time: '8 min read', tag: 'Most read', d: 'A calm, step-by-step plan for the first hours, days and weeks after a loss.', steps: ['Pronouncement & first calls', 'Funeral home & paperwork', 'Banks, benefits & accounts'], href: 'https://sevenponds.com/planning-guides/when-someone-dies' },
  { id: 'funeral', t: 'Funeral Arrangements & Disposition', img: '../images/p-find.jpg', time: '10 min read', tag: 'Compare options', d: 'Burial, cremation, green burial and more, with honest guidance on costs and choices.', steps: ['Burial or cremation?', 'Costs & your rights', 'Planning the service'], href: 'https://sevenponds.com/planning-guides/funeral-arrangements-disposition' },
  { id: 'estate', t: 'Settling an Estate', img: '../images/p-heal.jpg', time: '12 min read', tag: 'Checklist', d: 'Wills, probate, executors and accounts, explained in plain English.', steps: ['Find the will & executor', 'List assets & debts', 'Close accounts & distribute'], href: 'https://sevenponds.com/planning-guides/settling-an-estate' },
  { id: 'celebration', t: 'Celebration of Life & Remembrance', img: '../images/p-gather.jpg', time: '9 min read', tag: 'Free ebook inside', d: 'Create a gathering that truly reflects the person you love.', steps: ['Venue & theme', 'Music, readings & rituals', 'Keepsakes & memory tables'], href: 'https://sevenponds.com/planning-guides/celebration-of-life-remembrance-event' },
  { id: 'grief', t: 'The Grieving Process', img: '../images/peony-hands.jpg', time: '7 min read', tag: 'Gentle support', d: 'Understand grief, care for yourself, and find support when you need it.', steps: ['What grief feels like', 'Caring for yourself', 'Finding support'], href: 'https://sevenponds.com/planning-guides/grieving-process' }
];
const acc = $('[data-guides]');
acc.innerHTML = GUIDES.map((g, i) => `
  <article class="gp${i === 0 ? ' is-on' : ''}" data-i="${i}" tabindex="0" aria-expanded="${i === 0}" aria-label="${g.t}">
    <div class="gp__img"><img src="${g.img}" alt="" loading="lazy"></div>
    <div class="gp__tab" aria-hidden="true"><span class="gp__n">0${i + 1}</span><span class="gp__vt">${g.t}</span></div>
    <div class="gp__body">
      <div class="gp__meta"><span>${g.tag}</span><span>${g.time}</span><span>Free checklist</span></div>
      <h3 class="gp__t">${g.t}</h3>
      <p class="gp__d">${g.d}</p>
      <ol class="gp__steps">${g.steps.map((s, k) => `<li><b>STEP 0${k + 1}</b>${s}</li>`).join('')}</ol>
      <div class="gp__ctas">
        <a class="btn btn--dawn magnetic" href="${g.href}">Read the guide <span class="arr">→</span></a>
        <button class="btn btn--line gp__add" data-add="${g.id}">+ Save checklist to my kit</button>
      </div>
    </div>
  </article>`).join('');
const panels = $$('.gp', acc);
function openGuide(i) {
  panels.forEach((p, k) => { p.classList.toggle('is-on', k === i); p.setAttribute('aria-expanded', k === i); });
  if (innerWidth <= 1060) setTimeout(() => ST && ST.refresh(), 950);
}
let hoverT;
panels.forEach((p, i) => {
  p.addEventListener('click', e => { if (!p.classList.contains('is-on') && !e.target.closest('a,button')) openGuide(i); });
  p.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === p) { e.preventDefault(); openGuide(i); } });
  p.addEventListener('mouseenter', () => { if (isTouch || innerWidth <= 1060) return; clearTimeout(hoverT); hoverT = setTimeout(() => openGuide(i), 140); });
  p.addEventListener('mouseleave', () => clearTimeout(hoverT));
});

/* ---------------- Ebook tilt ---------------- */
const tilt = $('[data-tilt]');
const book = $('.book');
if (tilt && !isTouch) {
  tilt.addEventListener('mousemove', e => {
    const r = tilt.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    book.style.transform = `rotateY(${-22 + x * 26}deg) rotateX(${6 - y * 16}deg)`;
  });
  tilt.addEventListener('mouseleave', () => book.style.transform = '');
}

/* ---------------- Services: hover image follows ---------------- */
$$('.cat-list a').forEach(a => {
  const img = $('img', a);
  a.addEventListener('mousemove', e => {
    const r = a.getBoundingClientRect();
    img.style.left = (e.clientX - r.left - 110) + 'px';
    img.style.right = 'auto';
  });
  a.addEventListener('click', e => { e.preventDefault(); toast(`Showing <b>${$('b', a).textContent}</b> near you`); });
});
$('.finder').addEventListener('submit', () => {
  const w = $('#f-what').value, where = $('#f-where').value.trim();
  toast(`Searching <b>${w}</b>${where ? ' near ' + where.replace(/[<>]/g, '') : ''}…`);
});

/* ---------------- Events: drag + filter ---------------- */
const tickets = $('[data-drag]');
if (tickets) {
  let down = false, sx = 0, sl = 0, moved = 0;
  tickets.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    down = true; moved = 0; sx = e.clientX; sl = tickets.scrollLeft;
  });
  window.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - sx; moved = Math.abs(dx);
    if (moved > 5) tickets.classList.add('is-drag');
    tickets.scrollLeft = sl - dx;
  });
  window.addEventListener('pointerup', () => { down = false; setTimeout(() => tickets.classList.remove('is-drag'), 0); });
  tickets.addEventListener('click', e => {
    const t = e.target.closest('.ticket');
    if (!t || t.classList.contains('ticket--more')) return;
    e.preventDefault();
    if (moved > 5) return;
    toast(`Reserved a spot for <b>${$('h3', t).textContent}</b>`);
  });
  $$('.seg').forEach(b => b.addEventListener('click', () => {
    $$('.seg').forEach(x => x.classList.toggle('is-on', x === b));
    $$('.ticket[data-type]').forEach(t => t.classList.toggle('is-out', b.dataset.ev !== 'all' && t.dataset.type !== b.dataset.ev));
    tickets.scrollTo({ left: 0, behavior: 'smooth' });
  }));
}

/* ---------------- Stories ---------------- */
const says = $$('.say__i'), dots = $$('.say__dots i');
let sayI = 0, sayT;
function setSay(i) {
  sayI = (i + says.length) % says.length;
  says.forEach((s, k) => s.classList.toggle('is-on', k === sayI));
  dots.forEach((d, k) => d.classList.toggle('is-on', k === sayI));
  clearInterval(sayT); sayT = setInterval(() => setSay(sayI + 1), 6500);
}
$$('[data-say]').forEach(b => b.addEventListener('click', () => setSay(sayI + +b.dataset.say)));
setSay(0);

/* ---------------- Planning kit (side cart) ---------------- */
const CATALOG = {
  'when-dies': { t: 'First 48 hours checklist', s: 'Guide · printable', img: '../images/lake.jpg' },
  'funeral': { t: 'Funeral & disposition planner', s: 'Guide · compare options', img: '../images/p-find.jpg' },
  'estate': { t: 'Estate settlement checklist', s: 'Guide · step by step', img: '../images/p-heal.jpg' },
  'celebration': { t: 'Celebration of life planner', s: 'Guide · ideas & timeline', img: '../images/p-gather.jpg' },
  'grief': { t: 'Grief journal & guide', s: 'Guide · gentle prompts', img: '../images/peony-hands.jpg' },
  'ebook': { t: '7 Ways ebook (PDF)', s: 'Free ebook · 24 pages', img: '../images/flowers.jpg' },
  'obituary': { t: 'Obituary writing template', s: 'Template · fill-in', img: '../images/p-learn.jpg' },
  'contacts': { t: 'Who-to-notify contact sheet', s: 'Template · printable', img: '../images/p-connect.jpg' }
};
const PAIRS = {
  'when-dies': ['contacts', 'funeral'], 'funeral': ['obituary', 'celebration'], 'estate': ['contacts', 'when-dies'],
  'celebration': ['ebook', 'obituary'], 'grief': ['celebration', 'ebook'], 'ebook': ['celebration', 'obituary'],
  'obituary': ['celebration', 'ebook'], 'contacts': ['estate', 'when-dies']
};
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
  (n ? kit : ['when-dies']).slice().reverse().forEach(id => (PAIRS[id] || []).forEach(p => { if (!kit.includes(p) && !ups.includes(p)) ups.push(p); }));
  if (!n) ups = ['when-dies', 'ebook'];
  Object.keys(CATALOG).forEach(id => { if (ups.length < 2 && !kit.includes(id) && !ups.includes(id)) ups.push(id); });
  $('[data-upsell]').innerHTML = ups.slice(0, 2).map(id => { const c = CATALOG[id]; return `<div class="up"><img src="${c.img}" alt=""><div><b>${c.t}</b><small>${c.s}</small><button data-add="${id}" data-inkit>+ Add free</button></div></div>`; }).join('');
  $('.ups').hidden = ups.length === 0;
  $$('.gp__add, [data-add="when-dies"].btn').forEach(b => {
    const on = kit.includes(b.dataset.add);
    b.classList.toggle('is-saved', on);
    b.textContent = on ? '✓ Saved to my kit' : (b.classList.contains('gp__add') ? '+ Save checklist to my kit' : '+ Save to my kit');
  });
  store.set('sp_kit', kit);
}
function addKit(id, fromDrawer) {
  if (!CATALOG[id]) return;
  if (kit.includes(id)) { if (!fromDrawer) openDrawer(); return; }
  kit.push(id);
  renderKit();
  $$('[data-kit-count]').forEach(c => { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); });
  toast(`<b>✦</b> Saved: ${CATALOG[id].t}`);
  if (!fromDrawer) openDrawer();
}
document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) { e.preventDefault(); addKit(add.dataset.add, add.hasAttribute('data-inkit')); }
  const rm = e.target.closest('[data-remove]');
  if (rm) { kit = kit.filter(k => k !== rm.dataset.remove); renderKit(); }
});
function openDrawer() { closeAll(true); drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); scrim.classList.add('is-on'); lockScroll(true); setTimeout(() => $('.x', drawer).focus(), 300); }
renderKit();

/* ---------------- Modal / search / menu ---------------- */
const modal = $('.modal'), search = $('.search'), mnav = $('.mnav'), burger = $('.burger');
function openModal(kicker) {
  closeAll(true);
  $('[data-modal-k]').textContent = kicker || 'Before you go';
  modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); lockScroll(true);
  setTimeout(() => $('#md-email').focus(), 400);
}
function closeAll(keepScrim) {
  drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
  modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true');
  search.classList.remove('is-open'); search.setAttribute('aria-hidden', 'true');
  mnav.classList.remove('is-open'); mnav.setAttribute('aria-hidden', 'true'); burger.setAttribute('aria-expanded', 'false');
  $('.notes').classList.remove('is-open');
  if (!keepScrim) scrim.classList.remove('is-on');
  lockScroll(false);
}
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]');
  if (o) {
    e.preventDefault();
    const k = o.dataset.open;
    if (k === 'kit') openDrawer();
    if (k === 'ebook') openModal('Free ebook');
    if (k === 'search') { closeAll(true); search.classList.add('is-open'); search.setAttribute('aria-hidden', 'false'); setTimeout(() => $('#s-in').focus(), 350); }
  }
  if (e.target.closest('[data-close]')) closeAll();
  if (e.target === modal) closeAll();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
$('#s-in').addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.value.trim()) location.href = 'https://sevenponds.com/?s=' + encodeURIComponent(e.target.value.trim());
});
burger.addEventListener('click', () => {
  const open = !mnav.classList.contains('is-open');
  closeAll();
  if (open) { mnav.classList.add('is-open'); mnav.setAttribute('aria-hidden', 'false'); burger.setAttribute('aria-expanded', 'true'); lockScroll(true); }
});

/* Exit intent: once per session, never after they've subscribed */
const subscribed = () => store.get('sp_sub', false);
const canExit = () => !subscribed() && !sessionStorage.getItem('sp3_exit') && !document.querySelector('.drawer.is-open,.modal.is-open');
const markExit = () => sessionStorage.setItem('sp3_exit', '1');
const bornAt = Date.now();
document.addEventListener('mouseout', e => {
  if (!e.relatedTarget && e.clientY <= 0 && Date.now() - bornAt > 10000 && canExit()) { markExit(); openModal('Before you go'); }
});
if (isTouch) setTimeout(() => { if (canExit() && scrollY > innerHeight * 2) { markExit(); openModal('A gift for you'); } }, 50000);
if (params.get('popup') === '1') setTimeout(() => openModal('Before you go'), 1800);

/* ---------------- Forms ---------------- */
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
$$('form[data-form]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const inp = $('input[type=email]', f);
  if (!emailOk(inp.value.trim())) { inp.classList.remove('is-err'); void inp.offsetWidth; inp.classList.add('is-err'); inp.focus(); toast('Please enter a valid email address'); return; }
  inp.classList.remove('is-err');
  store.set('sp_sub', true);
  const ok = $('.capture__ok', f); if (ok) ok.hidden = false;
  inp.value = '';
  const kind = f.dataset.form;
  if (kind === 'ebook' || kind === 'modal') { if (!kit.includes('ebook')) { kit.push('ebook'); renderKit(); } }
  toast(kind === 'kit' ? `<b>✦</b> Your kit is on its way (${kit.length} items)` : '<b>✦</b> Thank you. Check your inbox.');
  if (kind === 'modal') setTimeout(closeAll, 1800);
}));

/* ---------------- Header, mobile bar ---------------- */
const header = $('.header'), mbar = $('.mbar'), rail = $('.rail');
let lastY = scrollY;
function onScrollUI() {
  const y = scrollY;
  header.classList.toggle('is-solid', y > 30);
  header.classList.toggle('is-hidden', y > 400 && y > lastY + 2 && !mnav.classList.contains('is-open'));
  if (y < lastY - 2) header.classList.remove('is-hidden');
  lastY = y;
  const nearEnd = y + innerHeight > document.documentElement.scrollHeight - innerHeight * 1.2;
  mbar.classList.toggle('is-on', y > innerHeight * .8 && !nearEnd);
  rail.classList.toggle('is-on', y > innerHeight * .5);
}
addEventListener('scroll', onScrollUI, { passive: true });
onScrollUI();

/* ---------------- Story progress (drives sky + rail) ---------------- */
const SKY_AT = [
  ['.hero', 0], ['#urgent', .13], ['#ponds', .26], ['#guides', .34], ['#ebook', .42], ['#services', .49],
  ['#events', .56], ['#magazine', .63], ['#library', .71], ['.stories', .77], ['#partners', .82], ['.faq', .88], ['.final', 1], ['.footer', 1]
];
let marks = [];
function measure() {
  marks = SKY_AT.map(([s, v]) => { const el = $(s); if (!el) return null; const r = el.getBoundingClientRect(); return [r.top + scrollY + r.height * .5, v]; }).filter(Boolean);
}
measure();
addEventListener('resize', measure);
addEventListener('load', measure);
setInterval(measure, 2000);
function storyAt() {
  const c = scrollY + innerHeight * .5;
  if (!marks.length || c <= marks[0][0]) return 0;
  for (let i = 1; i < marks.length; i++) {
    if (c <= marks[i][0]) { const [y0, v0] = marks[i - 1], [y1, v1] = marks[i]; return lerp(v0, v1, (c - y0) / (y1 - y0)); }
  }
  return 1;
}
const chapters = $$('[data-chapter]');
const railN = $('[data-rail-n]'), railT = $('[data-rail-t]'), railSun = $('.rail__sun');
let curChap = null;
function updRail(s) {
  railSun.style.top = (s * 100) + '%';
  const mid = innerHeight * .5;
  let cur = null;
  for (const c of chapters) { const r = c.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) { cur = c; break; } }
  rail.classList.toggle('is-off', !cur);
  if (cur && cur !== curChap) {
    curChap = cur;
    const [n, t] = cur.dataset.chapter.split('|');
    railN.textContent = n; railT.textContent = t;
    rail.classList.toggle('is-ink', cur.classList.contains('paper'));
  }
}

addEventListener('scroll', () => { if (!sceneReady) updRail(storyAt()); }, { passive: true });

/* ---------------- Cursor + magnetic ---------------- */
const cursor = $('.cursor');
if (!isTouch && cursor) {
  const dot = $('.cursor__dot'), ring = $('.cursor__ring'), lab = $('.cursor__ring em');
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`; });
  const loop = () => { rx += (mx - rx) * .18; ry += (my - ry) * .18; ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`; requestAnimationFrame(loop); };
  loop();
  $$('.pond').forEach(el => el.dataset.cursor = 'Open');
  $$('.mag a').forEach(el => el.dataset.cursor = 'Read');
  if (tickets) tickets.dataset.cursor = 'Drag';
  document.addEventListener('pointerover', e => {
    const l = e.target.closest('[data-cursor]');
    const h = e.target.closest('a,button,label,summary,select,input,.gp');
    cursor.classList.toggle('is-label', !!l);
    cursor.classList.toggle('is-hover', !l && !!h);
    lab.textContent = l ? l.dataset.cursor : '';
  });
  $$('.magnetic').forEach(m => {
    m.addEventListener('mousemove', e => { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
    m.addEventListener('mouseleave', () => m.style.transform = '');
  });
}

/* ---------------- Scroll animations ---------------- */
const quoteP = $('[data-fill]');
const qWords = (() => { const t = quoteP.textContent.trim(); quoteP.innerHTML = t.split(' ').map(w => `<span class="w">${w}</span>`).join(' '); return $$('.w', quoteP); })();
if (G && ST && !reduced) {
  $$('[data-split]').forEach(el => {
    const ws = splitWords(el);
    G.from(ws, { yPercent: 115, rotate: 4, duration: 1.2, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  const rev = '.lead, .kicker, .urgent__card, .breath, .urgent__tel, .ebook__list li, .capture, .finder, .cat-list a, .join-strip, .ticket, .mag > *, .lib a, .p3 li, .faq__list details, .partners .row, .footer__g > div, .pondfield__center, .pond, .ebook__art, .acc5, .seg-wrap, .say__nav';
  $$(rev).forEach(el => {
    if (el.closest('.hero') || el.closest('.drawer') || el.closest('.modal')) return;
    G.from(el, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
  ST.create({ trigger: quoteP, start: 'top 80%', end: 'bottom 45%', scrub: true, onUpdate: s => { const k = Math.round(s.progress * qWords.length); qWords.forEach((w, i) => w.classList.toggle('on', i < k)); } });
  G.to('.partners__img img', { yPercent: -14, ease: 'none', scrollTrigger: { trigger: '.partners__img', start: 'top bottom', end: 'bottom top', scrub: true } });
  G.to('.footer__mark img', { yPercent: -20, opacity: .14, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  // hero gently sinks + fades as you scroll into the night
  G.to('.hero__t', { yPercent: -18, opacity: .1, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 20%', scrub: true } });
} else {
  qWords.forEach(w => w.classList.add('on'));
}

/* ---------------- Design notes (?notes=1) ---------------- */
const NOTES = [
  ['Announcement bar', 'Your best lead magnet, the free ebook, is visible on every screen. One click opens a short email form.', 'Captures emails from people who never scroll.'],
  ['Hero: the living pond', 'A real-time 3D pond under your own brand line, "The end of life can be beautiful." Visitors touch the water and it ripples. The "Where are you?" selector lets each visitor pick their situation and get 3 next steps plus one clear button.', 'Lower bounce rate; each visitor gets a personal path in one tap.'],
  ['First 48 hours checklist', 'Many visitors come from Google in a crisis ("what to do when someone dies"). We help them right away with a calm checklist that remembers their progress.', 'Builds trust fast; brings people back; "Save to my kit" is the first micro-step.'],
  ['Seven ponds', 'Your name becomes the menu: 7 floating ponds show all 7 parts of the site in one view. They cycle on their own so people notice them.', 'Shows how much the site offers without a confusing mega menu.'],
  ['Planning guides', 'Your 5 guides are the core product. Expanding panels show steps for each one. "Save checklist" adds it to the Planning Kit side drawer.', 'Main engagement point; feeds the kit, which feeds email sign-ups.'],
  ['Free ebook', 'We ask for the email only after we have helped, with a clear list of what is inside, a 3D book cover and a privacy line.', 'Highest-converting form on the page.'],
  ['Venues & services', 'Directory search comes first because it has the highest intent. Category rows show a photo on hover. Partner strip below.', 'Drives directory traffic, your listing revenue.'],
  ['Events', 'Events look like tickets you can drag. A filter for online and in person.', 'Community and repeat visits; promotes partner events.'],
  ['Magazine', 'Real articles from your magazine, with an inline subscribe box right where readers are interested.', 'Second email capture point; keeps SEO visitors reading.'],
  ['Healing library quote', 'A quiet pause: the quote fills in word by word as you scroll, while the sky turns to first light.', 'Emotional pacing keeps people scrolling to the final asks.'],
  ['Reader stories', 'Social proof just before the business asks.', 'Trust before conversion.'],
  ['Partner Network', 'Your second audience (professionals) gets its own section near the end, so families are not distracted early.', 'B2B sign-ups without hurting the family journey.'],
  ['FAQ', 'Answers the doubts that stop people ("Is it free?", "Are services vetted?") right before the last form.', 'Removes friction before the final CTA.'],
  ['Sunrise finale', 'The whole page moves from night to sunrise: from loss to hope. It ends on your line "We care. And we know you do too." with one simple email field.', 'Memorable, on-brand ending with a final sign-up.']
];
const EXTRA = [
  ['Planning Kit side drawer', 'Works like a shopping cart for free resources: a progress bar with rewards at 3 and 5 items, plus "Families often add these too" suggestions. It ends with one email field.'],
  ['Exit intent + mobile bar', 'A gentle ebook offer when a desktop visitor is about to leave (once per session), and a sticky bar on mobile with the two key actions.']
];
if (params.get('notes') === '1') {
  const btn = $('.notes-btn'), panel = $('.notes'), list = $('.notes__l');
  btn.hidden = false;
  list.innerHTML = NOTES.map((n, i) => `<li data-go="${i + 1}"><b><i>${i + 1}</i>${n[0]}</b>${n[1]}<em>Goal: ${n[2]}</em></li>`).join('') +
    EXTRA.map(n => `<li><b><i>+</i>${n[0]}</b>${n[1]}</li>`).join('');
  $$('[data-note]').forEach(s => { const p = document.createElement('span'); p.className = 'pin'; p.textContent = s.dataset.note; if (getComputedStyle(s).position === 'static') s.style.position = 'relative'; s.appendChild(p); });
  btn.addEventListener('click', () => { panel.classList.toggle('is-open'); panel.setAttribute('aria-hidden', !panel.classList.contains('is-open')); });
  $('[data-notes-close]').addEventListener('click', () => panel.classList.remove('is-open'));
  list.addEventListener('click', e => { const li = e.target.closest('[data-go]'); if (!li) return; const s = $(`[data-note="${li.dataset.go}"]`); if (innerWidth < 900) panel.classList.remove('is-open'); scrollToEl(s); });
}

/* ---------------- Loader + intro ---------------- */
const loader = $('.loader'), lbar = $('.loader__bar i');
const firstVisit = !sessionStorage.getItem('sp3_seen');
sessionStorage.setItem('sp3_seen', '1');
let sceneReady = false, introDone = false;
lbar.style.width = '30%';
function intro() {
  if (introDone) return; introDone = true;
  lbar.style.width = '100%';
  setTimeout(() => {
    loader.classList.add('is-done');
    document.body.classList.remove('is-loading');
    if (G && !reduced) {
      const tl = G.timeline({ defaults: { ease: 'expo.out' } });
      tl.from(heroChars, { y: 60, opacity: 0, filter: 'blur(14px)', duration: 1.6, stagger: .035 }, .1)
        .from('.hero__k', { y: 20, opacity: 0, duration: 1.2 }, .3)
        .from('.hero__sub', { y: 20, opacity: 0, duration: 1.2 }, .9)
        .from('.intent', { y: 30, opacity: 0, duration: 1.3 }, 1.1)
        .from('.hero__foot', { opacity: 0, duration: 1.2 }, 1.5);
    }
    ST && ST.refresh();
  }, firstVisit ? 500 : 150);
}
setTimeout(intro, firstVisit ? 3200 : 900);

/* =========================================================
   THE POND — WebGL scene (Three.js)
   ========================================================= */
let scene3 = null;
(async () => {
  try {
    const THREE = await import('three');
    scene3 = initScene(THREE);
    sceneReady = true;
    lbar.style.width = '80%';
    setTimeout(intro, firstVisit ? 900 : 100);
  } catch (err) {
    console.warn('3D scene unavailable, using fallback', err);
    intro();
  }
})();

function initScene(THREE) {
  THREE.ColorManagement.enabled = false;
  const canvas = $('.scene');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  const mobile = isMobile();
  const PR = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.6);
  renderer.setPixelRatio(PR);
  renderer.setSize(innerWidth, innerHeight, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(mobile ? 62 : 52, innerWidth / innerHeight, .1, 1000);

  /* ---- shared uniforms ---- */
  const U = {
    uTime: { value: 0 },
    uTop: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uDeep: { value: new THREE.Color() },
    uSunDir: { value: new THREE.Vector3() }, uSunCol: { value: new THREE.Color() }, uSunVis: { value: 0 },
    uMoonDir: { value: new THREE.Vector3() }, uMoonVis: { value: 1 }, uStar: { value: 1 },
    uRip: { value: Array.from({ length: 12 }, () => new THREE.Vector4(0, 0, -99, 0)) },
    uLan: { value: Array.from({ length: 7 }, () => new THREE.Vector3()) }, uLanVis: { value: 1 }
  };

  const SKY_GLSL = `
    uniform vec3 uTop, uMid, uHor, uSunDir, uSunCol, uMoonDir;
    uniform float uSunVis, uMoonVis;
    vec3 sky(vec3 d){
      float h = max(d.y, 0.0);
      vec3 c = mix(uHor, uMid, smoothstep(0.0, 0.22, h));
      c = mix(c, uTop, smoothstep(0.16, 0.75, h));
      c += uHor * 0.18 * exp(-h * 28.0);
      float sd = max(dot(d, uSunDir), 0.0);
      c += uSunCol * (pow(sd, 6.0) * 0.32 + pow(sd, 48.0) * 0.55) * uSunVis;
      c += uSunCol * smoothstep(0.99955, 0.99975, sd) * 1.6 * smoothstep(-0.03, 0.01, uSunDir.y);
      float md = max(dot(d, uMoonDir), 0.0);
      c += vec3(0.92, 0.9, 1.0) * (smoothstep(0.99986, 0.99991, md) * 1.0 + pow(md, 900.0) * 0.25 + pow(md, 40.0) * 0.06) * uMoonVis;
      return c;
    }`;

  /* ---- Sky dome ---- */
  const skyMat = new THREE.ShaderMaterial({
    uniforms: U, side: THREE.BackSide, depthWrite: false,
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `precision highp float; varying vec3 vW; uniform float uStar, uTime; ${SKY_GLSL}
      float hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      void main(){
        vec3 d = normalize(vW - cameraPosition);
        vec3 c = sky(d);
        vec3 q = floor(d * 380.0);
        float s = hash(q);
        float tw = 0.55 + 0.45 * sin(uTime * (1.0 + s * 3.0) + s * 40.0);
        c += vec3(1.0, 0.95, 0.9) * step(0.9975, s) * tw * uStar * smoothstep(0.02, 0.25, d.y) * 0.9;
        gl_FragColor = vec4(c, 1.0);
      }`
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(500, 48, 24), skyMat);
  scene.add(sky);

  /* ---- Water ---- */
  const waterMat = new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `precision highp float; varying vec3 vW; uniform float uTime, uLanVis; uniform vec3 uDeep; uniform vec4 uRip[12]; uniform vec3 uLan[7]; ${SKY_GLSL}
      void wave(inout vec2 g, vec2 p, vec2 dir, float f, float a, float s){ float ph = dot(dir, p) * f + uTime * s; g += dir * cos(ph) * a * f; }
      void main(){
        vec2 p = vW.xz;
        float dist = length(p - cameraPosition.xz);
        float fade = 1.0 / (1.0 + dist * 0.06);
        vec2 g = vec2(0.0);
        wave(g, p, normalize(vec2(0.3, 1.0)), 0.55, 0.035, 0.9);
        wave(g, p, normalize(vec2(-0.7, 0.6)), 0.9, 0.022, 1.2);
        wave(g, p, normalize(vec2(0.9, 0.2)), 1.7, 0.010, 1.8);
        wave(g, p, normalize(vec2(-0.2, -1.0)), 3.1, 0.006, 2.4);
        wave(g, p, normalize(vec2(0.6, -0.5)), 5.3, 0.003, 3.1);
        g *= mix(0.35, 1.0, fade);
        float ring = 0.0;
        for (int i = 0; i < 12; i++) {
          vec4 r = uRip[i];
          float age = uTime - r.z;
          if (age < 0.0 || age > 7.0) continue;
          vec2 d = p - r.xy;
          float dd = length(d) + 1e-4;
          float x = dd - age * 1.6;
          float env = exp(-x * x * 0.9) * exp(-age * 0.55) * r.w;
          g += (d / dd) * cos(x * 7.0) * env * 0.38;
          ring += env * max(sin(x * 7.0), 0.0);
        }
        vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
        vec3 V = normalize(vW - cameraPosition);
        vec3 R = reflect(V, N); R.y = abs(R.y);
        vec3 refl = sky(R);
        float fres = 0.02 + 0.98 * pow(1.0 - max(dot(-V, N), 0.0), 5.0);
        vec3 col = mix(uDeep, refl, clamp(fres + 0.08, 0.0, 1.0));
        col += uSunCol * pow(max(dot(R, uSunDir), 0.0), 260.0) * 1.1 * smoothstep(-0.05, 0.02, uSunDir.y);
        col += vec3(0.85, 0.85, 1.0) * pow(max(dot(R, uMoonDir), 0.0), 260.0) * 1.6 * uMoonVis;
        vec3 lan = vec3(0.0);
        for (int i = 0; i < 7; i++) {
          vec2 d = p - uLan[i].xz;
          vec2 ax = normalize(cameraPosition.xz - uLan[i].xz);
          float al = dot(d, ax);
          float pe = dot(d, vec2(-ax.y, ax.x)) + N.x * 1.4;
          float k = exp(-pe * pe * 8.0 - max(al, 0.0) * max(al, 0.0) * 0.09 - min(al, 0.0) * min(al, 0.0) * 6.0);
          lan += vec3(1.0, 0.62, 0.38) * k * 0.55;
        }
        col += lan * uLanVis;
        col += mix(uHor, vec3(1.0), 0.4) * ring * 0.16;
        col = mix(col, uHor * 0.92 + uMid * 0.08, smoothstep(30.0, 220.0, dist));
        gl_FragColor = vec4(col, 1.0);
      }`
  });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(700, 700, 1, 1), waterMat);
  water.rotation.x = -Math.PI / 2;
  scene.add(water);

  /* ---- Textures ---- */
  const tex = (draw, size = 128) => { const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size); const t = new THREE.CanvasTexture(c); return t; };
  const glowTex = tex((x, s) => { const g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); g.addColorStop(0, 'rgba(255,240,215,1)'); g.addColorStop(.18, 'rgba(255,190,140,.75)'); g.addColorStop(.5, 'rgba(255,140,100,.18)'); g.addColorStop(1, 'rgba(255,120,90,0)'); x.fillStyle = g; x.fillRect(0, 0, s, s); });
  const petalTex = tex((x, s) => {
    x.translate(s / 2, s / 2);
    const g = x.createRadialGradient(0, 18, 4, 0, 0, s / 2); g.addColorStop(0, '#fff6f1'); g.addColorStop(.55, '#f6c9bd'); g.addColorStop(1, '#d99fb0');
    x.fillStyle = g; x.beginPath(); x.moveTo(0, -56); x.bezierCurveTo(42, -40, 38, 30, 0, 58); x.bezierCurveTo(-38, 30, -42, -40, 0, -56); x.fill();
  });

  /* ---- Floating lanterns (memorial lanterns) ---- */
  const lanterns = [];
  const lanMat = new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  const coreMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xfff3dc, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  for (let i = 0; i < 7; i++) {
    const g = new THREE.Group();
    const halo = new THREE.Sprite(lanMat); halo.scale.set(2.4, 2.4, 1);
    const core = new THREE.Sprite(coreMat); core.scale.set(.55, .7, 1);
    g.add(halo, core);
    g.userData = { x: (i - 3) * 2.6 + (Math.random() - .5) * 1.6, z: -6 - i * 4.2 - Math.random() * 2, ph: Math.random() * 6.28, sp: .16 + Math.random() * .1 };
    scene.add(g); lanterns.push(g);
  }

  /* ---- Petals ---- */
  const PETALS = mobile ? 38 : 80;
  const petalMat = new THREE.MeshBasicMaterial({ map: petalTex, transparent: true, side: THREE.DoubleSide, depthWrite: false, alphaTest: .05 });
  const petals = new THREE.InstancedMesh(new THREE.PlaneGeometry(.16, .22), petalMat, PETALS);
  petals.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const pd = [];
  const dummy = new THREE.Object3D();
  const spawnPetal = (p, initial) => {
    p.x = (Math.random() - .5) * 22; p.z = camZ() - 3 - Math.random() * 24;
    p.y = initial ? Math.random() * 9 : 7 + Math.random() * 4;
    p.vy = .25 + Math.random() * .25; p.sw = Math.random() * 6.28; p.rx = Math.random() * 6.28; p.ry = Math.random() * 6.28; p.rs = .5 + Math.random();
    p.landed = false; p.life = 0;
  };
  let camBaseZ = 6;
  const camZ = () => camBaseZ;
  for (let i = 0; i < PETALS; i++) { const p = {}; spawnPetal(p, true); pd.push(p); }
  scene.add(petals);

  /* ---- Fireflies ---- */
  const FF = mobile ? 50 : 120;
  const ffGeo = new THREE.BufferGeometry();
  const ffPos = new Float32Array(FF * 3), ffPh = new Float32Array(FF);
  for (let i = 0; i < FF; i++) { ffPos[i * 3] = (Math.random() - .5) * 30; ffPos[i * 3 + 1] = .25 + Math.random() * 3.2; ffPos[i * 3 + 2] = 8 - Math.random() * 50; ffPh[i] = Math.random(); }
  ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
  ffGeo.setAttribute('aPh', new THREE.BufferAttribute(ffPh, 1));
  const ffMat = new THREE.ShaderMaterial({
    uniforms: { uTime: U.uTime, uPR: { value: PR }, uVis: { value: 1 } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aPh; uniform float uTime, uPR, uVis; varying float vA;
      void main(){ vec3 p = position; p.y += sin(uTime * 0.5 + aPh * 6.28) * 0.35; p.x += sin(uTime * 0.27 + aPh * 12.0) * 0.6; p.z += cos(uTime * 0.21 + aPh * 9.0) * 0.4;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = uPR * 110.0 / -mv.z * (0.7 + 0.3 * sin(uTime * 2.0 + aPh * 20.0));
        vA = uVis * (0.35 + 0.65 * pow(0.5 + 0.5 * sin(uTime * 1.4 + aPh * 30.0), 3.0)); }`,
    fragmentShader: `varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(1.0, 0.86, 0.62, a * a * vA); }`
  });
  scene.add(new THREE.Points(ffGeo, ffMat));

  /* ---- Sky keyframes: night → blue hour → first light → dawn → morning ---- */
  const KF = [
    { s: 0, top: '#03021a', mid: '#0d0b30', hor: '#2a2258', deep: '#020210', moon: 1, star: 1 },
    { s: .26, top: '#050423', mid: '#151240', hor: '#3a2f6c', deep: '#040416', moon: 1, star: .9 },
    { s: .48, top: '#0f0f38', mid: '#302b66', hor: '#7a6496', deep: '#090822', moon: .65, star: .45 },
    { s: .66, top: '#1e2158', mid: '#5c4f8c', hor: '#d79c9c', deep: '#121031', moon: .25, star: .12 },
    { s: .84, top: '#3e4888', mid: '#9c82b4', hor: '#f4bc9f', deep: '#262350', moon: 0, star: 0 },
    { s: 1, top: '#7f93cf', mid: '#d3bfe0', hor: '#fde0c6', deep: '#57538a', moon: 0, star: 0 }
  ].map(k => ({ ...k, top: new THREE.Color(k.top), mid: new THREE.Color(k.mid), hor: new THREE.Color(k.hor), deep: new THREE.Color(k.deep) }));
  const sunA = new THREE.Color('#ff7f5c'), sunB = new THREE.Color('#fff0d4');
  function applySky(s) {
    let i = 0; while (i < KF.length - 2 && s > KF[i + 1].s) i++;
    const a = KF[i], b = KF[i + 1], t = smooth(0, 1, clamp((s - a.s) / (b.s - a.s), 0, 1));
    U.uTop.value.lerpColors(a.top, b.top, t); U.uMid.value.lerpColors(a.mid, b.mid, t);
    U.uHor.value.lerpColors(a.hor, b.hor, t); U.uDeep.value.lerpColors(a.deep, b.deep, t);
    U.uMoonVis.value = lerp(a.moon, b.moon, t); U.uStar.value = lerp(a.star, b.star, t);
    const me = lerp(.3, -.12, smooth(0, .7, s));
    U.uMoonDir.value.set(.5, Math.sin(me), -Math.cos(me)).normalize();
    const se = lerp(-.14, .16, smooth(.6, 1, s));
    U.uSunDir.value.set(.18, Math.sin(se), -Math.cos(se)).normalize();
    U.uSunCol.value.lerpColors(sunA, sunB, smooth(.78, 1, s));
    U.uSunVis.value = smooth(.45, .9, s);
    U.uLanVis.value = 1 - smooth(.8, .97, s);
    lanMat.opacity = coreMat.opacity = U.uLanVis.value;
    ffMat.uniforms.uVis.value = 1 - smooth(.45, .75, s);
    petalMat.color.setRGB(lerp(.55, 1, smooth(.2, .8, s)), lerp(.5, .96, smooth(.2, .8, s)), lerp(.75, .98, smooth(.2, .8, s)));
  }

  /* ---- Ripples ---- */
  let ripI = 0;
  const addRipple = (x, z, amp) => { U.uRip.value[ripI].set(x, z, U.uTime.value, amp); ripI = (ripI + 1) % 12; };
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3(), ndc = new THREE.Vector2();
  const toWater = (cx, cy) => { ndc.set(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera); return ray.ray.intersectPlane(plane, hit); };
  const blocked = t => t && t.closest && t.closest('.paper, .drawer, .modal, .header, .notes, .search, .mnav, .glass, .ticket, .intent__card, .footer');
  let lastRip = 0, lx = 0, ly = 0;
  addEventListener('pointermove', e => {
    mouse.tx = e.clientX / innerWidth - .5; mouse.ty = e.clientY / innerHeight - .5;
    if (e.pointerType !== 'mouse') return;
    const now = performance.now();
    if (now - lastRip < 110 || Math.hypot(e.clientX - lx, e.clientY - ly) < 26 || blocked(e.target)) return;
    if (toWater(e.clientX, e.clientY)) { addRipple(hit.x, hit.z, .55); lastRip = now; lx = e.clientX; ly = e.clientY; }
  }, { passive: true });
  addEventListener('pointerdown', e => { if (blocked(e.target)) return; if (toWater(e.clientX, e.clientY)) addRipple(hit.x, hit.z, 1.5); }, { passive: true });
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

  /* ---- Visibility: only render when some clear (non-paper) area is on screen ---- */
  let clearVisible = 0;
  const clearEls = $$('main > section:not(.paper)');
  const io = new IntersectionObserver(es => es.forEach(e => { e.target._v = e.isIntersecting; }), { rootMargin: '80px' });
  clearEls.forEach(el => io.observe(el));
  const anyClear = () => scrollY < innerHeight || clearEls.some(el => el._v);

  /* ---- Resize ---- */
  const resize = () => { camera.aspect = innerWidth / innerHeight; camera.fov = isMobile() ? 62 : 52; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight, false); };
  addEventListener('resize', resize);

  /* ---- Loop ---- */
  let s = 0, last = performance.now(), lastLand = 0;
  const look = new THREE.Vector3();
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) { last = now; return; }
    const dt = Math.min((now - last) / 1000, .05); last = now;
    U.uTime.value += dt * (reduced ? .3 : 1);
    const t = U.uTime.value;
    const target = storyAt();
    s += (target - s) * Math.min(1, dt * 3);
    updRail(s);
    if (!anyClear()) return;
    applySky(s);
    mouse.x += (mouse.tx - mouse.x) * .04; mouse.y += (mouse.ty - mouse.y) * .04;
    camBaseZ = lerp(6, -4, s);
    camera.position.set(mouse.x * .8, lerp(2.1, 1.55, s) - mouse.y * .25, camBaseZ);
    look.set(mouse.x * .4, lerp(2.55, 2.3, s), camBaseZ - 36);
    camera.lookAt(look);
    sky.position.copy(camera.position);
    water.position.set(camera.position.x, 0, camera.position.z);

    lanterns.forEach((g, i) => {
      const u = g.userData;
      u.z -= u.sp * dt;
      if (u.z < camBaseZ - 36) u.z = camBaseZ - 5 - Math.random() * 3;
      if (u.z > camBaseZ - 3) u.z = camBaseZ - 30 - Math.random() * 4;
      const y = .32 + Math.sin(t * .9 + u.ph) * .06;
      g.position.set(u.x + Math.sin(t * .2 + u.ph) * .4, y, u.z);
      U.uLan.value[i].set(g.position.x, 0, g.position.z);
    });

    for (let i = 0; i < PETALS; i++) {
      const p = pd[i];
      p.life += dt;
      if (!p.landed) {
        p.y -= p.vy * dt; p.x += Math.sin(t * .8 + p.sw) * dt * .35 + dt * .12; p.rx += dt * p.rs; p.ry += dt * p.rs * .7;
        if (p.y <= .02) {
          p.y = .02; p.landed = true; p.life = 0;
          if (now - lastLand > 380 && !reduced) { addRipple(p.x, p.z, .35); lastLand = now; }
        }
        dummy.rotation.set(p.rx, p.ry, Math.sin(t + p.sw) * .6);
      } else {
        p.x += dt * .08; p.z -= dt * .05;
        dummy.rotation.set(-Math.PI / 2, 0, p.sw + t * .05);
        if (p.life > 14 + p.rs * 6) spawnPetal(p, false);
      }
      if (p.z > camBaseZ - 1.5 || p.z < camBaseZ - 40) spawnPetal(p, false);
      dummy.position.set(p.x, p.y, p.z);
      dummy.scale.setScalar(p.landed ? 1.1 : 1);
      dummy.updateMatrix();
      petals.setMatrixAt(i, dummy.matrix);
    }
    petals.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  }
  applySky(0);
  requestAnimationFrame(frame);
  // a few welcoming drops
  setTimeout(() => { if (toWater(innerWidth * .5, innerHeight * .78)) addRipple(hit.x, hit.z, 1.2); }, 1400);
  setInterval(() => {
    if (document.hidden || scrollY > innerHeight || reduced) return;
    if (toWater(innerWidth * (.15 + Math.random() * .7), innerHeight * (.62 + Math.random() * .3))) addRipple(hit.x, hit.z, .7);
  }, 2600);
  canvas.classList.add('is-on');
  return { renderer };
}
