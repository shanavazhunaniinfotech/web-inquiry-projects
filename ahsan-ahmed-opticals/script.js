/* Eyecare For You — homepage behaviour
   Everything the client must confirm lives in CONFIG. Empty values fall back safely. */
const CONFIG = {
  area: { en: 'Dubai', ar: 'دبي' },                 // TBC: e.g. "Al Karama, Dubai"
  address: { en: 'Eyecare For You (EFY) Optical Centre, Dubai', ar: 'آي كير فور يو (EFY) مركز البصريات، دبي' }, // TBC
  phone: '',             // TBC, international format e.g. +9714XXXXXXX
  phoneDisplay: { en: 'Number TBC', ar: 'الرقم بانتظار التأكيد' },
  whatsapp: '',          // TBC, digits only e.g. 9715XXXXXXXX
  mapsQuery: 'Eyecare For You Optical Centre Dubai',
  email: '',            // TBC: store email
  gbpUrl: '',            // TBC: Google Business Profile link
  social: { instagram: '', facebook: '' }, // TBC
  coords: [25.2048, 55.2708], // TBC: exact shop latitude/longitude for the map pin
  // SAMPLE hours (0 = Sunday). Replace with the store's confirmed hours.
  hours: { 0:['10:00','22:00'], 1:['10:00','22:00'], 2:['10:00','22:00'], 3:['10:00','22:00'], 4:['10:00','22:00'], 5:['16:00','22:00'], 6:['10:00','22:00'] }
};

const META = {
  en: { title: 'Optician in Dubai | Vision Checks, Glasses and Contact Lenses | Eyecare For You (EFY)',
        desc: "Eyecare For You (EFY) Optical Centre, Dubai: vision checks and prescription assessments, designer prescription glasses, contact lenses, kids' eyewear and sunglasses. Book a vision check or message us on WhatsApp." },
  ar: { title: 'محل نظارات في دبي | فحص النظر والنظارات والعدسات اللاصقة | آي كير فور يو (EFY)',
        desc: 'آي كير فور يو (EFY) مركز البصريات في دبي: فحص النظر وتقييم الوصفة الطبية، ونظارات طبية من أرقى العلامات، وعدسات لاصقة، ونظارات أطفال ونظارات شمسية. احجز فحص النظر أو راسلنا عبر واتساب.' }
};

const PAGE = document.body.dataset.page || 'home';
const PAGE_META = {
  about: { en: ['About Us | Eyecare For You (EFY) Optical Centre, Dubai', "About Eyecare For You (EFY), a modern optical centre in Dubai led by director Ahsan Ahmed: honest advice, accurate prescriptions and the world's best eyewear brands."],
           ar: ['من نحن | آي كير فور يو (EFY) مركز البصريات، دبي', 'تعرّف على آي كير فور يو (EFY)، مركز بصريات عصري في دبي بإدارة أحسن أحمد: نصيحة صادقة ووصفات دقيقة وأفضل علامات النظارات العالمية.'] },
  brands: { en: ['Our Brands | Dior, Prada, Gucci, Tom Ford, Ray-Ban Meta | Eyecare For You (EFY) Dubai', 'Designer frames and sunglasses in Dubai: Dior, Prada, Gucci, Fendi, Tom Ford, Montblanc, Ray-Ban, Ray-Ban Meta and Oakley, fitted with your prescription.'],
            ar: ['علاماتنا | ديور، برادا، غوتشي، توم فورد، راي بان ميتا | آي كير فور يو دبي', 'إطارات ونظارات شمسية من أرقى العلامات في دبي: ديور وبرادا وغوتشي وفندي وتوم فورد ومونت بلانك وراي بان وراي بان ميتا وأوكلي، مع عدسات وفق وصفتك.'] },
  contact: { en: ['Contact Us | Book a Vision Check | Eyecare For You (EFY) Dubai', 'Call, WhatsApp or book a vision check at Eyecare For You (EFY) Optical Centre in Dubai. Opening hours, map and directions.'],
             ar: ['تواصل معنا | احجز فحص النظر | آي كير فور يو (EFY) دبي', 'اتصل أو راسلنا عبر واتساب أو احجز فحص النظر في آي كير فور يو (EFY) في دبي. ساعات العمل والخريطة والاتجاهات.'] }
};

const DAYS = {
  en: ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
  ar: ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت']
};

const root = document.documentElement;
const lang = () => (root.lang === 'ar' ? 'ar' : 'en');
const reduced = () => root.classList.contains('rm') || matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* ---------- links ---------- */
const waText = {
  en: { base: "Hello Eyecare For You, I'd like to ask about", repair: 'Hello, I have glasses that need a repair or adjustment.' },
  ar: { base: 'مرحباً آي كير فور يو، أود الاستفسار عن', repair: 'مرحباً، لدي نظارة تحتاج إلى تصليح أو ضبط.' }
};
function waLink(text) {
  const t = encodeURIComponent(text || (lang() === 'ar' ? 'مرحباً آي كير فور يو' : 'Hello Eyecare For You (EFY)'));
  return CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${t}` : `https://wa.me/?text=${t}`;
}
const dirLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CONFIG.mapsQuery)}`;
const gbpLink = CONFIG.gbpUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapsQuery)}`;

function wireLinks() {
  $$('[data-wa]').forEach(a => {
    const m = a.dataset.waMsg === 'repair' ? waText[lang()].repair : null;
    a.href = waLink(m);
  });
  $$('[data-tel]').forEach(a => { a.href = CONFIG.phone ? `tel:${CONFIG.phone}` : '#visit'; });
  $$('[data-dir]').forEach(a => a.href = dirLink);
  $$('[data-gbp]').forEach(a => a.href = gbpLink);
  $$('[data-social]').forEach(a => { const u = CONFIG.social[a.dataset.social]; if (u) a.href = u; else { a.removeAttribute('target'); a.href = '#'; } });
  $$('[data-mail]').forEach(a => { if (CONFIG.email) { a.href = `mailto:${CONFIG.email}`; const v = $('.cc__v', a); if (v) { v.textContent = CONFIG.email; v.classList.remove('tbc-inline'); } } else a.href = '#visit'; });
  $$('[data-cfg]').forEach(el => { const v = CONFIG[el.dataset.cfg]; el.textContent = typeof v === 'object' ? v[lang()] : v; });
}

/* ---------- hours / open now (Dubai time) ---------- */
function dubaiNow() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Dubai', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false })
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  const day = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday);
  return { day, mins: (parseInt(p.hour, 10) % 24) * 60 + parseInt(p.minute, 10) };
}
const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
function fmt(t) {
  const [h, m] = t.split(':').map(Number);
  const d = new Date(2000, 0, 1, h, m);
  return d.toLocaleTimeString(lang() === 'ar' ? 'ar-AE' : 'en-AE', { hour: 'numeric', minute: '2-digit' });
}
function renderHours() {
  const L = lang(), { day, mins } = dubaiNow(), h = CONFIG.hours[day];
  const closedTxt = L === 'ar' ? 'مغلق' : 'Closed';
  const today = $('[data-today]'); if (today) today.textContent = h ? `${fmt(h[0])} – ${fmt(h[1])}` : closedTxt;
  const open = h && mins >= toMin(h[0]) && mins < toMin(h[1]);
  $$('.strip__status, [data-status]').forEach(st => st.classList.toggle('is-closed', !open));
  let msg;
  if (open) msg = L === 'ar' ? `مفتوح الآن · حتى ${fmt(h[1])}` : `Open now · until ${fmt(h[1])}`;
  else if (h && mins < toMin(h[0])) msg = L === 'ar' ? `مغلق · يفتح ${fmt(h[0])}` : `Closed · opens ${fmt(h[0])}`;
  else { const n = CONFIG.hours[(day + 1) % 7]; msg = L === 'ar' ? `مغلق · يفتح غداً ${n ? fmt(n[0]) : ''}` : `Closed · opens tomorrow ${n ? fmt(n[0]) : ''}`; }
  $$('[data-open]').forEach(el => el.textContent = msg);
  const tbl = $('[data-hours]'); if (!tbl) return;
  // Week table, starting Saturday (UAE week feel)
  const order = [6, 0, 1, 2, 3, 4, 5];
  tbl.innerHTML = order.map(d => {
    const x = CONFIG.hours[d];
    return `<tr class="${d === day ? 'is-today' : ''}"><td>${DAYS[L][d]}</td><td><bdi>${x ? `${fmt(x[0])} – ${fmt(x[1])}` : closedTxt}</bdi></td></tr>`;
  }).join('');
}

/* ---------- brand slideshow ---------- */
function initShow() {
  const show = $('.show'); if (!show) return;
  const slides = $$('.slide', show), dots = $$('.dot-btn', show);
  let i = 0, timer = null, paused = false;
  const go = n => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => { const on = k === i; s.classList.toggle('is-on', on); s.setAttribute('aria-hidden', !on); });
    dots.forEach((d, k) => { d.classList.toggle('is-on', k === i); d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
  };
  const fwd = () => go(lang() === 'ar' ? i - 1 : i + 1);
  const play = () => { clearInterval(timer); if (!reduced() && !paused) timer = setInterval(() => go(i + 1), 5200); };
  $('.show__next', show).addEventListener('click', () => { go(i + 1); play(); });
  $('.show__prev', show).addEventListener('click', () => { go(i - 1); play(); });
  dots.forEach((d, k) => d.addEventListener('click', () => { go(k); play(); }));
  show.addEventListener('mouseenter', () => { paused = true; clearInterval(timer); });
  show.addEventListener('mouseleave', () => { paused = false; play(); });
  show.addEventListener('focusin', () => { paused = true; clearInterval(timer); });
  show.addEventListener('focusout', () => { paused = false; play(); });
  let x0 = null;
  show.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  show.addEventListener('touchend', e => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) < 40) return;
    const next = dx < 0; go((lang() === 'ar' ? !next : next) ? i + 1 : i - 1); play();
  });
  show.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { go(lang() === 'ar' ? i - 1 : i + 1); play(); }
    if (e.key === 'ArrowLeft') { go(lang() === 'ar' ? i + 1 : i - 1); play(); }
  });
  document.addEventListener('visibilitychange', () => document.hidden ? clearInterval(timer) : play());
  go(0); play();
  initShow.replay = play;
}

/* ---------- map: zoomed in on the shop, gold glasses pin ---------- */
function initMap() {
  const el = $('#map'); if (!el || !window.L) return;
  const io = new IntersectionObserver(es => {
    if (!es[0].isIntersecting) return; io.disconnect();
    const map = L.map(el, { center: CONFIG.coords, zoom: 17, scrollWheelZoom: false, zoomControl: true, attributionControl: true });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    const icon = L.divIcon({ className: 'pin', iconSize: [64, 72], iconAnchor: [32, 70],
      html: '<span class="pin__pulse"></span><svg viewBox="0 0 64 72" aria-hidden="true"><path d="M32 70 22 50h20Z" fill="#CDB283"/><rect x="2" y="12" width="60" height="40" rx="20" fill="#121417" stroke="#CDB283" stroke-width="2"/><circle cx="19" cy="32" r="9" fill="none" stroke="#CDB283" stroke-width="2.6"/><circle cx="45" cy="32" r="9" fill="none" stroke="#CDB283" stroke-width="2.6"/><path d="M28 30q4-4 8 0" fill="none" stroke="#CDB283" stroke-width="2.6" stroke-linecap="round"/></svg>' });
    L.marker(CONFIG.coords, { icon, title: 'Eyecare For You (EFY)', keyboard: true }).addTo(map)
      .bindPopup('<strong>Eyecare For You</strong><br>EFY · Optical Centre');
  }, { rootMargin: '300px' });
  io.observe(el);
}

/* ---------- gentle parallax on frame art ---------- */
let parallaxItems = [], ticking = false;
function parallax() {
  ticking = false;
  if (reduced()) return;
  const vh = innerHeight;
  if (!parallaxItems.length) parallaxItems = $$('[data-par]');
  parallaxItems.forEach(el => {
    const r = el.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return;
    const off = ((r.top + r.height / 2) - vh / 2) / vh; // -0.5..0.5
    const big = el.hasAttribute('data-par');
    el.style.setProperty('--py', `${(off * (big ? -30 : -18)).toFixed(1)}px`);
  });
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } }, { passive: true });

/* ---------- reveal on scroll ---------- */
function initReveal() {
  const els = $$('.reveal:not(.in)');
  if (!('IntersectionObserver' in window)) return els.forEach(e => e.classList.add('in'));
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  els.forEach((e, i) => { e.style.transitionDelay = `${(i % 3) * 70}ms`; io.observe(e); });
}

/* ---------- lens comparison ---------- */
function initLens() {
  const cmp = $('.cmp'), tpl = $('#scene'); if (!cmp || !tpl) return;
  $('.cmp__before').append(tpl.content.cloneNode(true));
  $('.cmp__after').append(tpl.content.cloneNode(true));
  const range = $('.cmp__range');
  const set = v => cmp.style.setProperty('--x', v + '%');
  range.addEventListener('input', () => set(range.value));
  const tabs = $$('.tab');
  const select = t => {
    tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
    cmp.dataset.mode = t.dataset.mode;
    $('#lens-panel').setAttribute('aria-labelledby', t.id);
    $$('[data-desc]').forEach(d => d.hidden = d.dataset.desc !== t.dataset.mode);
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const rtl = root.dir === 'rtl';
      let j = null;
      if (e.key === 'ArrowRight') j = rtl ? i - 1 : i + 1;
      if (e.key === 'ArrowLeft') j = rtl ? i + 1 : i - 1;
      if (j === null) return;
      e.preventDefault();
      const n = tabs[(j + tabs.length) % tabs.length]; n.focus(); select(n);
    });
  });
  // a one-time gentle demo sweep when it comes into view
  if (!reduced() && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      let t0 = null;
      const step = ts => { t0 ??= ts; const p = Math.min((ts - t0) / 1600, 1);
        const v = 50 + Math.sin(p * Math.PI * 2) * 22; set(v); range.value = v;
        if (p < 1) requestAnimationFrame(step); else { set(50); range.value = 50; } };
      requestAnimationFrame(step);
    }, { threshold: .5 });
    io.observe(cmp);
  }
}

/* ---------- booking form → WhatsApp ---------- */
function initForm() {
  const form = $('#bookForm'), date = $('#f-date'); if (!form) return;
  const today = new Date(); date.min = today.toISOString().slice(0, 10);
  const svcSel = $('#f-svc');
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-service]');
    if (a && [...svcSel.options].some(o => o.value === a.dataset.service)) svcSel.value = a.dataset.service;
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const checks = [['f-name', v => v.trim().length > 1, 'e-name'], ['f-phone', v => v.replace(/\D/g, '').length >= 7, 'e-phone'], ['f-date', v => !!v, 'e-date']];
    let first = null;
    checks.forEach(([id, ok, err]) => {
      const el = $('#' + id), good = ok(el.value);
      el.setAttribute('aria-invalid', !good);
      el.setAttribute('aria-describedby', good ? '' : err);
      $('#' + err).hidden = good;
      if (!good && !first) first = el;
    });
    if (first) return first.focus();
    const d = Object.fromEntries(new FormData(form));
    const msg = lang() === 'ar'
      ? `طلب موعد\nالاسم: ${d.name}\nالهاتف: ${d.phone}\nالتاريخ: ${d.date}\nالوقت: ${d.time}\nالخدمة: ${d.service}`
      : `Appointment request\nName: ${d.name}\nPhone: ${d.phone}\nDate: ${d.date}\nTime: ${d.time}\nService: ${d.service}`;
    $('.form__ok').hidden = false;
    window.open(waLink(msg), '_blank', 'noopener');
  });
}

/* ---------- language ---------- */
function applyLang(l, push) {
  root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
  const pm = PAGE_META[PAGE];
  document.title = pm ? pm[l][0] : META[l].title;
  $('meta[name="description"]').content = pm ? pm[l][1] : META[l].desc;
  try { localStorage.setItem('aao-lang', l); } catch (e) {}
  if (push) { const u = new URL(location.href); l === 'ar' ? u.searchParams.set('lang', 'ar') : u.searchParams.delete('lang'); history.replaceState(null, '', u); }
  $('[data-lang-toggle]').setAttribute('aria-label', l === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  wireLinks(); renderHours(); parallax();
  if (push) dispatchEvent(new Event('resize'));
}

/* ---------- header / menu / motion toggle ---------- */
function initUI() {
  $('[data-lang-toggle]').addEventListener('click', () => applyLang(lang() === 'ar' ? 'en' : 'ar', true));
  const hdr = $('.hdr'), mb = $('.menu-btn'), nav = $('#pnav');
  if (mb && nav) {
    const setOpen = on => { hdr.classList.toggle('is-open', on); mb.setAttribute('aria-expanded', on); document.body.classList.toggle('menu-open', on); };
    mb.addEventListener('click', () => setOpen(mb.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && hdr.classList.contains('is-open')) { setOpen(false); mb.focus(); } });
    matchMedia('(min-width: 960px)').addEventListener('change', e => { if (e.matches) setOpen(false); });
  }
  // keep the chosen language when moving between pages
  $$('a[href$="index.html"], a[href*="index.html#"]').forEach(a => a.addEventListener('click', () => { try { localStorage.setItem('aao-lang', lang()); } catch (e) {} }));
  const rm = $('.rm-toggle');
  rm.setAttribute('aria-pressed', root.classList.contains('rm'));
  rm.addEventListener('click', () => {
    const on = !root.classList.contains('rm');
    root.classList.toggle('rm', on); rm.setAttribute('aria-pressed', on);
    try { localStorage.setItem('aao-rm', on ? '1' : '0'); } catch (e) {}
    if (on) $$('.cmp__range').forEach(r => { r.value = 50; $('.cmp').style.setProperty('--x', '50%'); });
  });
  $('[data-year]').textContent = new Date().getFullYear();
}

/* ---------- boot ---------- */
initUI(); initLens(); initForm(); initShow(); initMap();
applyLang(lang(), false);
initReveal();
setInterval(renderHours, 60000);
/* ---------- hero lens: follows the pointer on desktop, drifts slowly on touch ---------- */
function initHeroLens() {
  const hero = $('.hero'); if (!hero) return null;
  let tx = null, ty = null, cx = null, cy = null, raf = null, t0 = performance.now(), visible = true;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const home = () => {
    hero.style.removeProperty('--lx'); hero.style.removeProperty('--ly');
    const cs = getComputedStyle(hero);
    return [parseFloat(cs.getPropertyValue('--lx')) / 100 * hero.clientWidth, parseFloat(cs.getPropertyValue('--ly')) / 100 * hero.clientHeight];
  };
  let base = home();
  const apply = (x, y) => { hero.style.setProperty('--lx', x.toFixed(1) + 'px'); hero.style.setProperty('--ly', y.toFixed(1) + 'px'); };
  const loop = now => {
    raf = null;
    if (reduced()) { home(); return; }
    if (tx === null) {
      const t = (now - t0) / 1000;
      const x = base[0] + Math.sin(t * .35) * hero.clientWidth * .07;
      const y = base[1] + Math.sin(t * .5) * hero.clientHeight * .045;
      cx = cx === null ? x : cx + (x - cx) * .06; cy = cy === null ? y : cy + (y - cy) * .06;
    } else { cx += (tx - cx) * .12; cy += (ty - cy) * .12; }
    apply(cx, cy);
    if (visible) raf = requestAnimationFrame(loop);
  };
  const kick = () => { if (!raf && visible) raf = requestAnimationFrame(loop); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }).observe(hero);
  if (fine) {
    hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; kick(); });
    hero.addEventListener('pointerleave', () => { tx = ty = null; t0 = performance.now(); });
  }
  addEventListener('resize', () => { base = home(); cx = cy = null; kick(); });
  return () => { base = home(); kick(); };
}
function openLens() {
  const hero = $('.hero'); if (!hero) return;
  if (reduced()) { hero.style.setProperty('--open', 1); return; }
  let t0 = null;
  const step = ts => {
    t0 = t0 ?? ts; const p = Math.min((ts - t0) / 1100, 1), e = 1 - Math.pow(1 - p, 3);
    hero.style.setProperty('--open', e.toFixed(3)); if (p < 1) requestAnimationFrame(step);
  };
  hero.style.setProperty('--open', 0); requestAnimationFrame(step);
}
const startLens = initHeroLens();

/* ---------- splash (a few seconds) → focus-pull into the page ---------- */
const splash = $('.splash');
const sharpen = () => requestAnimationFrame(() => { root.classList.add('is-loaded'); openLens(); if (startLens) startLens(); });
function endSplash() {
  if (!splash || splash.classList.contains('splash--out')) return;
  splash.classList.add('splash--out');
  setTimeout(sharpen, 250);
  setTimeout(() => { splash.hidden = true; }, 900);
}
if (splash) {
  $('.hero').style.setProperty('--open', 0);
  splash.addEventListener('click', endSplash);
  addEventListener('keydown', e => { if (e.key === 'Escape' || e.key === 'Enter') endSplash(); }, { once: true });
  const minTime = reduced() ? 700 : 2400;
  Promise.all([
    new Promise(r => setTimeout(r, minTime)),
    Promise.race([new Promise(r => addEventListener('load', r, { once: true })), new Promise(r => setTimeout(r, 4500))])
  ]).then(endSplash);
} else sharpen();
