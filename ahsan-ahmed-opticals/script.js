/* Eyecare For You — homepage behaviour
   Everything the client must confirm lives in CONFIG. Empty values fall back safely. */
const CONFIG = {
  area: { en: 'Dubai', ar: 'دبي' },                 // TBC: e.g. "Al Karama, Dubai"
  address: { en: 'Eyecare For You (EFY) Optical Centre, Dubai', ar: 'آي كير فور يو (EFY) مركز البصريات، دبي' }, // TBC
  phone: '',             // TBC, international format e.g. +9714XXXXXXX
  phoneDisplay: { en: 'Number TBC', ar: 'الرقم بانتظار التأكيد' },
  whatsapp: '',          // TBC, digits only e.g. 9715XXXXXXXX
  mapsQuery: 'Eyecare For You Optical Centre Dubai',
  gbpUrl: '',            // TBC: Google Business Profile link
  social: { instagram: '', facebook: '', tiktok: '' }, // TBC
  // SAMPLE hours (0 = Sunday). Replace with the store's confirmed hours.
  hours: { 0:['10:00','22:00'], 1:['10:00','22:00'], 2:['10:00','22:00'], 3:['10:00','22:00'], 4:['10:00','22:00'], 5:['16:00','22:00'], 6:['10:00','22:00'] }
};

const META = {
  en: { title: 'Optician in Dubai | Eye Tests, Glasses and Contact Lenses | Eyecare For You (EFY)',
        desc: "Eyecare For You (EFY) Optical Centre, Dubai: comprehensive eye tests by a qualified optometrist, curated prescription frames, contact lenses, kids' eyewear and sunglasses. Book an eye test or message us on WhatsApp." },
  ar: { title: 'أخصائي بصريات في دبي | فحص النظر والنظارات والعدسات اللاصقة | آي كير فور يو (EFY)',
        desc: 'آي كير فور يو (EFY) مركز البصريات في دبي: فحص نظر شامل مع أخصائي بصريات مؤهَّل، وإطارات طبية مختارة، وعدسات لاصقة، ونظارات أطفال ونظارات شمسية. احجز فحص النظر أو راسلنا عبر واتساب.' }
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
  $('[data-today]').textContent = h ? `${fmt(h[0])} – ${fmt(h[1])}` : closedTxt;
  const open = h && mins >= toMin(h[0]) && mins < toMin(h[1]);
  const st = $('.strip__status');
  st.classList.toggle('is-closed', !open);
  let msg;
  if (open) msg = L === 'ar' ? `مفتوح الآن · حتى ${fmt(h[1])}` : `Open now · until ${fmt(h[1])}`;
  else if (h && mins < toMin(h[0])) msg = L === 'ar' ? `مغلق · يفتح ${fmt(h[0])}` : `Closed · opens ${fmt(h[0])}`;
  else { const n = CONFIG.hours[(day + 1) % 7]; msg = L === 'ar' ? `مغلق · يفتح غداً ${n ? fmt(n[0]) : ''}` : `Closed · opens tomorrow ${n ? fmt(n[0]) : ''}`; }
  $('[data-open]').textContent = msg;
  // Week table, starting Saturday (UAE week feel)
  const order = [6, 0, 1, 2, 3, 4, 5];
  $('[data-hours]').innerHTML = order.map(d => {
    const x = CONFIG.hours[d];
    return `<tr class="${d === day ? 'is-today' : ''}"><td>${DAYS[L][d]}</td><td><bdi>${x ? `${fmt(x[0])} – ${fmt(x[1])}` : closedTxt}</bdi></td></tr>`;
  }).join('');
}

/* ---------- frames gallery ---------- */
const LENS = {
  round:    '<circle cx="60" cy="45" r="31"/>',
  cateye:   '<path d="M22 28 C40 22 72 22 93 31 C96 50 86 66 64 66 C42 66 28 52 22 28 Z"/>',
  aviator:  '<path d="M26 30 C42 24 80 24 94 30 C96 54 82 72 60 72 C38 72 26 54 26 30 Z"/>',
  rimless:  '<rect x="28" y="26" width="64" height="40" rx="16"/>',
  titanium: '<path d="M30 34 C30 26 40 24 60 24 C80 24 92 26 92 36 C92 56 80 66 60 66 C40 66 30 56 30 34 Z"/>',
  kids:     '<rect x="30" y="25" width="60" height="44" rx="20"/>'
};
const BRIDGE = {
  round: '<path d="M91 40 Q100 30 109 40"/>', cateye: '<path d="M93 36 Q100 28 107 36"/>',
  aviator: '<path d="M94 32 Q100 26 106 32"/><path d="M38 25 L162 25" stroke-width="1.6"/>',
  rimless: '<path d="M92 40 Q100 32 108 40"/>', titanium: '<path d="M92 36 Q100 28 108 36"/>', kids: '<path d="M90 40 Q100 30 110 40"/>'
};
function frameSVG(f) {
  const sw = { rimless: 1.2, titanium: 2, aviator: 2.2, kids: 6.5, cateye: 5, round: 4 }[f.style];
  const lens = LENS[f.style];
  const rimAttr = f.style === 'rimless' ? `stroke-dasharray="2 3" stroke-opacity=".55"` : '';
  const id = 'g' + Math.random().toString(36).slice(2, 7);
  return `<svg class="fr__svg" viewBox="0 0 200 92" aria-hidden="true">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${f.tint}" stop-opacity=".55"/><stop offset="1" stop-color="${f.tint}" stop-opacity=".15"/></linearGradient></defs>
    <g fill="url(#${id})" stroke="${f.rim}" stroke-width="${sw}" stroke-linejoin="round" ${rimAttr}>${lens}<g transform="translate(200 0) scale(-1 1)">${lens}</g></g>
    <g fill="none" stroke="${f.rim}" stroke-width="${Math.max(sw * .7, 2)}" stroke-linecap="round">${BRIDGE[f.style]}
      <path d="M${f.style === 'cateye' ? 22 : 28} 34 L4 32"/><path d="M${f.style === 'cateye' ? 178 : 172} 34 L196 32"/></g>
    <g fill="#fff" opacity=".55"><path d="M42 34 q6 -8 14 -9" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M142 34 q6 -8 14 -9" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
    ${f.style === 'rimless' || f.style === 'titanium' ? `<g fill="${f.rim}"><circle cx="28" cy="34" r="2.6"/><circle cx="172" cy="34" r="2.6"/></g>` : ''}
  </svg>`;
}
const FRAMES = [
  { style: 'round',    rim: '#3A2A1E', tint: '#C9B79A', bg: '#E9DFCB', en: ['Round', 'Tortoise acetate round', 'A soft, scholarly classic in warm tortoiseshell.'], ar: ['دائري', 'إطار دائري أسيتات بلون صدفة السلحفاة', 'كلاسيكي ناعم بلون دافئ.'] },
  { style: 'round',    rim: '#B39459', tint: '#D7E2E6', bg: '#DCE3E2', en: ['Round', 'Fine gold-wire round', 'Light, thin and quietly refined.'], ar: ['دائري', 'إطار دائري سلكي ذهبي', 'خفيف ورفيع وأنيق بهدوء.'] },
  { style: 'cateye',   rim: '#1B1E22', tint: '#BFB3A6', bg: '#EADBD3', en: ['Cat-eye', 'Black acetate cat-eye', 'A lifted outer edge for a confident, polished look.'], ar: ['عين القطة', 'إطار عين القطة أسيتات أسود', 'حافة مرفوعة لمظهر واثق وأنيق.'] },
  { style: 'cateye',   rim: '#7A3E3A', tint: '#E2C7B8', bg: '#EFE0D6', en: ['Cat-eye', 'Burgundy cat-eye', 'Rich colour that flatters warm skin tones.'], ar: ['عين القطة', 'إطار عين القطة عنابي', 'لون غني يناسب البشرة الدافئة.'] },
  { style: 'aviator',  rim: '#B39459', tint: '#4E5B52', bg: '#E4E1D4', en: ['Aviator', 'Gold aviator, green lens', 'The timeless pilot shape, made for Dubai sun.'], ar: ['طيّار', 'نظارة طيّار ذهبية بعدسة خضراء', 'الشكل الكلاسيكي، مثالي لشمس دبي.'] },
  { style: 'aviator',  rim: '#5D6166', tint: '#6E6A66', bg: '#DEDCD8', en: ['Aviator', 'Gunmetal aviator', 'Understated and sharp, with optical or sun lenses.'], ar: ['طيّار', 'نظارة طيّار بلون رمادي معدني', 'بسيطة وحادة، بعدسات طبية أو شمسية.'] },
  { style: 'rimless',  rim: '#8E8A84', tint: '#DCE6EA', bg: '#E3E7E6', en: ['Rimless', 'Rimless, drilled mount', 'Barely there: all lens, almost no frame.'], ar: ['بدون إطار', 'نظارة بدون إطار مثبتة بالبراغي', 'تكاد لا تُرى: عدسة بلا إطار تقريباً.'] },
  { style: 'rimless',  rim: '#B39459', tint: '#E8E2D2', bg: '#ECE4D3', en: ['Rimless', 'Rimless with gold temples', 'Lightweight elegance for all-day wear.'], ar: ['بدون إطار', 'بدون إطار بأذرع ذهبية', 'أناقة خفيفة لارتداء طوال اليوم.'] },
  { style: 'titanium', rim: '#3F4448', tint: '#D5DCDF', bg: '#DCE0DF', en: ['Titanium', 'Matte titanium panto', 'Featherweight, strong and kind to sensitive skin.'], ar: ['تيتانيوم', 'إطار تيتانيوم مطفي', 'خفيف جداً وقوي ولطيف على البشرة الحساسة.'] },
  { style: 'titanium', rim: '#A88B5A', tint: '#E9E1CF', bg: '#EFE6D4', en: ['Titanium', 'Champagne titanium', 'A soft metallic tone that warms the face.'], ar: ['تيتانيوم', 'تيتانيوم بلون الشمبانيا', 'لون معدني ناعم يضفي دفئاً على الوجه.'] },
  { style: 'kids',     rim: '#2F6B8F', tint: '#D6E6EF', bg: '#DDE8EC', en: ['Kids', 'Flexible kids frame, ocean blue', 'Bendable, comfortable and built for play.'], ar: ['أطفال', 'إطار أطفال مرن بالأزرق', 'مرن ومريح ومصمم للعب.'] },
  { style: 'kids',     rim: '#C06A4A', tint: '#F0DCCF', bg: '#F1E2D6', en: ['Kids', 'Kids frame, coral', 'Bright, light and tough enough for school days.'], ar: ['أطفال', 'إطار أطفال بلون المرجان', 'مشرق وخفيف ومتين لأيام المدرسة.'] }
];
let currentFilter = 'all';
function renderFrames() {
  const L = lang();
  const tryTxt = L === 'ar' ? 'جرّبه في المتجر' : 'Try this on in store';
  const askTxt = L === 'ar' ? 'اسأل عبر واتساب' : 'Ask on WhatsApp';
  $('#gal').innerHTML = FRAMES.map((f, i) => {
    const [k, n, d] = f[L];
    const alt = L === 'ar' ? `رسم توضيحي: ${n}` : `Illustration: ${n}`;
    const msg = `${waText[L].base}: ${f[L][1]}`;
    return `<li class="fr reveal in" data-style="${f.style}" ${currentFilter !== 'all' && currentFilter !== f.style ? 'hidden' : ''}>
      <div class="fr__stage" style="--bg:${f.bg}" role="img" aria-label="${alt}">${frameSVG(f)}</div>
      <div class="fr__body"><span class="fr__k">${k}</span><h3 class="fr__n">${n}</h3><p class="fr__d">${d}</p>
        <div class="fr__ctas"><a class="btn btn--gold" href="#book" data-service="Frames">${tryTxt}</a><a class="btn btn--ghost" href="${waLink(msg)}" target="_blank" rel="noopener">${askTxt}</a></div>
      </div></li>`;
  }).join('');
  parallaxItems = $$('.fr__svg, [data-par]');
}
function initFilter() {
  $$('.chip').forEach(c => c.addEventListener('click', () => {
    currentFilter = c.dataset.f;
    $$('.chip').forEach(x => { const on = x === c; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on); });
    const cards = $$('.fr');
    const apply = () => cards.forEach(card => { card.hidden = !(currentFilter === 'all' || card.dataset.style === currentFilter); card.classList.remove('is-hiding'); });
    if (reduced()) return apply();
    cards.forEach(card => card.classList.add('is-hiding'));
    setTimeout(apply, 260);
  }));
}

/* ---------- gentle parallax on frame art ---------- */
let parallaxItems = [], ticking = false;
function parallax() {
  ticking = false;
  if (reduced()) return;
  const vh = innerHeight;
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
  const cmp = $('.cmp'), tpl = $('#scene');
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
  const form = $('#bookForm'), date = $('#f-date');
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
  document.title = META[l].title;
  $('meta[name="description"]').content = META[l].desc;
  try { localStorage.setItem('aao-lang', l); } catch (e) {}
  if (push) { const u = new URL(location.href); l === 'ar' ? u.searchParams.set('lang', 'ar') : u.searchParams.delete('lang'); history.replaceState(null, '', u); }
  $('[data-lang-toggle]').setAttribute('aria-label', l === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  wireLinks(); renderHours(); renderFrames(); parallax();
  if (push) dispatchEvent(new Event('resize'));
}

/* ---------- header / menu / motion toggle ---------- */
function initUI() {
  $('[data-lang-toggle]').addEventListener('click', () => applyLang(lang() === 'ar' ? 'en' : 'ar', true));
  const burger = $('.burger'), mnav = $('#mnav');
  const close = () => { burger.setAttribute('aria-expanded', 'false'); mnav.hidden = true; };
  burger.addEventListener('click', () => { const open = burger.getAttribute('aria-expanded') === 'true'; burger.setAttribute('aria-expanded', !open); mnav.hidden = open; });
  mnav.addEventListener('click', e => { if (e.target.closest('a')) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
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
initUI(); initFilter(); initLens(); initForm();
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
