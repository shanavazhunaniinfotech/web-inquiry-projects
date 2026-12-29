(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => t * t * (3 - 2 * t);
const P = window.PROJECTS, byId = Object.fromEntries(P.map(p => [p.id, p])), say = t => { $('#live').textContent = t; };
const TYPES = { home: ['A home', 'corson-1'], restaurant: ['A restaurant', 'max-1'], bar: ['A bar', 'fogg-1'], resort: ['A resort', 'fogg-11'] };
const CARE = ['Architectural drawings and details', 'Material sampling', 'Procurement'];
const saved = [], care = new Set(), pic = (n, s = '-s') => `../assets/${n}${s}.webp`;

/* ---- Opening: the logo sits in the centre and moves into the header as you walk through the doorway ---- */
const mark = $('#mark'), [mE, mS] = $$('svg', mark), hero = $('#hero'), room = $('.room'), walls = $('.walls'), orig = $('.orig'), cut = $('.cut'), veil = $('.veil'), copy = $('.intro0');
const E = 154.450, G = 14.750, T = 181.090, LH = 28.690;            // logo proportions from the logo file
const DX = .4637, DY = .62, DW = .2635;                          // where the doorway sits in the photo
let W, H, bar, from, to, small;
function size() {
  W = document.documentElement.clientWidth; H = innerHeight; bar = $('.top').offsetHeight; small = W <= 900;
  const fh = $('.frame').offsetHeight, iw = Math.max(W, fh * 1.5), ih = iw / 1.5, x = clamp(W * (small ? .5 : DX) - iw * DX, W - iw, 0), y = (fh - ih) * .7;
  [room, orig, cut].forEach(i => { i.style.width = iw + 'px'; i.style.height = ih + 'px'; i.style.left = x + 'px'; i.style.top = y + 'px'; });
  const ox = x + iw * DX, oy = y + ih * DY; walls.style.transformOrigin = `${ox}px ${oy}px`; room.style.transformOrigin = `${iw * DX}px ${ih * DY}px`;
  const pad = W <= 900 ? 20 : W <= 1180 ? 32 : 48, dk = (W < 350 ? 116 : W <= 640 ? 148 : W <= 1180 ? 200 : 236) / (E + G + T);
  to = { k: dk, ex: pad, sx: pad + (E + G) * dk, ey: (bar - LH * dk) / 2, sy: (bar - LH * dk) / 2 };
  if (small) { const k = Math.min(W - pad * 2, 520) / T, mid = fh * .43; from = { k, ex: (W - E * k) / 2, sx: (W - T * k) / 2, ey: mid - LH * k * 1.200, sy: mid + LH * k * .200 }; }
  else { const k = Math.min(W * .76, 1500) / (E + G + T), yy = fh * .47 - LH * k / 2, ex = (W - (E + G + T) * k) / 2; from = { k, ex, sx: ex + (E + G) * k, ey: yy, sy: yy }; }
  wall(); paint();
}
function paint() {
  const y = scrollY, len = hero.offsetHeight - H, p = calm ? +(y > H * .3) : clamp(y / len), q = ease(clamp((p - .03) / .4)), m = k => from[k] + (to[k] - from[k]) * q, k = from.k + (to.k - from.k) * (small ? clamp(q / .6) : q);
  const ex = m('ex'), gap = from.sx - from.ex, sx = small ? Math.min(gap + ((E + G) * k - gap) * clamp(q / .35), W - ex - T * k - 8) : (E + G) * k;
  mark.style.width = (small && q < .5 ? T : E + G + T) * k + 'px'; mark.style.height = LH * k + 'px'; mark.style.transform = `translate(${ex}px,${m('ey')}px)`;
  mE.style.width = E * k + 'px'; mS.style.width = T * k + 'px'; mS.style.transform = `translate(${sx}px,${m('sy') - m('ey')}px)`;
  if (!calm && y < hero.offsetHeight) { const z = Math.pow(clamp(p / .88), 1.700); walls.style.transform = `scale(${1 + z * 5.200})`; walls.style.visibility = z >= 1 ? 'hidden' : ''; orig.style.opacity = 1 - clamp((p - .07) / .11); room.style.transform = `scale(${1 + clamp(p / .95) * .1})`; veil.style.opacity = 1 - clamp((p - .16) / .28); copy.style.opacity = 1 - clamp((p - .04) / .16); copy.style.visibility = p > .2 ? 'hidden' : ''; }
  document.body.classList.toggle('solid', calm ? y > H * .3 : p > .43);
  walkTo(); drift(); swell();
}

/* ---- Gallery wall: scrolling down walks you along the projects ---- */
const gal = $('#projects'), walk = $('#walk'), viewEl = $('#view'), pj = $$('.pj'), tabs = $$('#tabs button'); let dist = 0, at = [];
function wall() { if (W <= 900) { gal.style.height = ''; dist = 0; return; } dist = Math.max(0, walk.scrollWidth - W); gal.style.height = dist + H - bar + 'px'; at = pj.map(p => p.offsetLeft - W * .09); }
const gTop = () => gal.getBoundingClientRect().top + scrollY - bar;
function walkTo() { if (!dist) return; const x = clamp(scrollY - gTop(), 0, dist); walk.style.transform = `translate3d(${-x}px,0,0)`; tabs.forEach((t, i) => { const a = i ? at[i] - W * .35 : 0, b = i < pj.length - 1 ? at[i + 1] - W * .35 : dist; t.style.setProperty('--p', clamp((x - a) / (b - a))); t.classList.toggle('on', x >= a && x < b || (i === pj.length - 1 && x >= b)); }); }
const goTo = i => scrollTo({ top: gTop() + Math.min(at[i], dist), behavior: calm ? 'instant' : 'smooth' });
viewEl.addEventListener('scroll', () => { if (dist) viewEl.scrollLeft = 0; });
walk.addEventListener('focusin', e => { if (!dist || !e.target.matches(':focus-visible')) return; viewEl.scrollLeft = 0; walkTo(); const r = e.target.getBoundingClientRect(); if (r.left < 40 || r.right > W - 40) scrollTo({ top: gTop() + clamp(r.left + clamp(scrollY - gTop(), 0, dist) - W * .15, 0, dist), behavior: 'instant' }); walkTo(); });
// phones: the project name sits above its own row of photos
pj.forEach(p => { const c = $('.cap', p).cloneNode(true); c.className = 'capm'; const d = document.createElement('div'); d.append($('h3', c), $('p', c)); c.prepend(d); p.before(c); });

const sp = $('.sp'), spi = $('.sp img');
function drift() { if (calm) return; const r = sp.getBoundingClientRect(); if (r.bottom < 0 || r.top > H) return; spi.style.transform = `translateY(${-clamp((H - r.top) / (H + r.height)) * 15}%)`; }
// "Homes" starts small and grows to the full screen as you scroll
const grow = $('#grow'), gcard = $('.gcard');
function swell() { if (calm) return; const r = grow.getBoundingClientRect(); if (r.bottom < 0 || r.top > H) return; const p = ease(clamp((H * .7 - r.top) / (H * .7 - bar + (r.height - gcard.offsetHeight) * .8))), s = small ? .56 : .34; gcard.style.transform = `scale(${s + (1 - s) * p})`; }
let tick = 0; addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; paint(); }); }, { passive: true });
addEventListener('resize', size); addEventListener('load', size); document.fonts && document.fonts.ready.then(size);

/* ---- Drawing and finished room ---- */
const rng = $('#rng'), cmp = $('#cmp'), li = $$('.steps li'); let anim = 0, touched = false;
function setX(v) { rng.value = v; cmp.style.setProperty('--x', v + '%'); li.forEach((l, i) => l.classList.toggle('on', v >= i * 100 / 6 - .01 && v > 0 || i === 0)); rng.setAttribute('aria-valuetext', `${Math.round(v)} percent finished`); }
function slide(v) { cancelAnimationFrame(anim); if (calm) return setX(v); const a = +cmp.style.getPropertyValue('--x').replace('%', '') || 0, t0 = performance.now(), f = t => { const k = clamp((t - t0) / 1100); setX(a + (v - a) * ease(k)); if (k < 1) anim = requestAnimationFrame(f); }; anim = requestAnimationFrame(f); }
rng.addEventListener('input', () => { touched = true; cancelAnimationFrame(anim); setX(+rng.value); }); setX(calm ? 50 : 0);
new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); if (!touched) slide(50); } }, { threshold: .45 }).observe(cmp);

/* ---- Your edition: saved projects, shown on the cover and sent with the enquiry ---- */
function render() {
  $$('[data-count]').forEach(b => b.textContent = saved.length); $('.ed').classList.toggle('has', saved.length > 0);
  $$('[data-save]').forEach(b => { const on = saved.includes(b.dataset.save); b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? 'Saved' : 'Save'; });
  $('#saved').innerHTML = saved.length ? saved.map(id => { const p = byId[id]; return `<li><button class="im" type="button" data-view="${id}" aria-label="View ${p.name} photos"><img src="${pic(p.photos[0][0])}" alt=""></button><span class="t">${p.name}</span><button class="x" type="button" data-rm="${id}" aria-label="Remove ${p.name}"></button></li>`; }).join('') : '<li class="none">Nothing saved yet. Add the projects you like, so we understand your taste before we speak.</li>';
  const rest = P.filter(p => !saved.includes(p.id)), kinds = saved.map(i => byId[i].kind.split(',')[0]); rest.sort((a, b) => kinds.includes(b.kind.split(',')[0]) - kinds.includes(a.kind.split(',')[0]));
  $('#more').hidden = !rest.length; $('#moreT').textContent = saved.length ? 'You may also like' : 'Start with one of these';
  $('#mg').innerHTML = rest.map(p => `<button type="button" data-add="${p.id}" aria-label="Save ${p.name}"><img src="${pic(p.photos[1][0])}" alt="" loading="lazy"><span>${p.name}<small>${p.kind}</small></span><i aria-hidden="true">+</i></button>`).join('');
  $('#dGo').textContent = saved.length ? `Send with my enquiry` : 'Start an enquiry';
  const bits = [...saved.map(i => byId[i].name), ...care]; $('#with').textContent = bits.length ? `We'll send this with it: ${bits.join(', ')}.` : 'Tip: save a project above and it goes in your frame.';
  cover();
}
function save(id, on = !saved.includes(id)) { const i = saved.indexOf(id); if (i >= 0) saved.splice(i, 1); if (on) saved.push(id); render(); const e = $('.ed'); e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); say(`${byId[id].name} ${on ? 'saved to' : 'removed from'} your edition`); }
$('#ad').innerHTML = CARE.map(c => `<label><input type="checkbox" value="${c}"><span>${c}</span></label>`).join('');
$('#ad').addEventListener('change', e => { care[e.target.checked ? 'add' : 'delete'](e.target.value); render(); });
const type = () => $('input[name=type]:checked').value;
function cover() {
  const last = byId[saved[saved.length - 1]], ph = last && last.photos.find(p => p[3] > p[2]), src = pic(last ? (ph || last.photos[0])[0] : TYPES[type()][1], ''), c = $('#cImg');
  if (c.getAttribute('src') !== src) { c.src = src; c.classList.remove('sw'); void c.offsetWidth; c.classList.add('sw'); }
  $('#cTxt').textContent = `${TYPES[type()][0]} in ${$('#city').value.trim() || 'Miami'}`; const nm = $('#name').value.trim(); $('#cFor').textContent = nm ? `For ${nm}` : 'For you';
  $('#cSee').textContent = saved.length ? `Inspired by ${saved.map(i => byId[i].name).join(', ')}` : '';
}
['#city', '#name'].forEach(s => $(s).addEventListener('input', cover)); $$('input[name=type]').forEach(r => r.addEventListener('change', cover));

/* ---- Side panel and photo viewer ---- */
const drawer = $('#drawer'), viewer = $('#viewer'), shade = $('#shade'), stack = [];
function open(el) { if (stack.some(s => s.el === el)) return; stack.push({ el, back: document.activeElement }); el.inert = false; el.classList.add('on'); if (el === drawer) shade.classList.add('on'); document.body.classList.add('lock'); $('.x', el === drawer ? $('.dh') : el).focus({ preventScroll: true }); }
function close(refocus = true) { const s = stack.pop(); if (!s) return; s.el.classList.remove('on'); s.el.inert = true; if (s.el === drawer) shade.classList.remove('on'); if (!stack.length) document.body.classList.remove('lock'); if (refocus && s.back && s.back.isConnected) s.back.focus({ preventScroll: true }); }
shade.onclick = () => close();
let vp, vi = 0;
function show(i) { vi = (i + vp.photos.length) % vp.photos.length; const f = vp.photos[vi], im = $('#vI'); im.src = pic(f[0], ''); im.width = f[2]; im.height = f[3]; im.alt = f[1]; im.classList.remove('sw'); void im.offsetWidth; im.classList.add('sw'); $('#vS').textContent = `${vp.kind}, photo ${vi + 1} of ${vp.photos.length}`; $$('#vt button').forEach((b, k) => { b.setAttribute('aria-current', k === vi); if (k === vi) b.parentNode.scrollTo({ left: b.offsetLeft - b.parentNode.clientWidth / 2 + b.offsetWidth / 2 }); }); }
function view(id, at = 0) {
  vp = byId[id]; $('#vT').textContent = vp.name; $('#vt').innerHTML = vp.photos.map((f, i) => `<button type="button" data-ph="${i}" aria-label="Photo ${i + 1}"><img src="${pic(f[0])}" alt=""></button>`).join('');
  $('#vA').innerHTML = `<a class="lk" href="#enquire" data-close="all">Ask about a project like this</a><button class="sv" type="button" data-save="${id}" aria-label="Save ${vp.name}"><i></i><span></span></button>`;
  render(); open(viewer); show(at);
}
const go = d => show(vi + d); let tx = 0;
$('.vm').addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true }); $('.vm').addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 45) go(d < 0 ? 1 : -1); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (stack.length) close(); else menu(false); }
  const s = stack[stack.length - 1]; if (!s) return;
  if (s.el === viewer && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); go(e.key === 'ArrowRight' ? 1 : -1); }
  if (e.key === 'Tab') { const f = $$('button,a[href],input,[tabindex="0"]', s.el).filter(x => x.offsetParent), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
});

/* ---- Menu and clicks ---- */
const nav = $('#nav'), burger = $('.burger'), menu = on => { nav.classList.toggle('on', on); burger.setAttribute('aria-expanded', on); burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); mark.classList.toggle('hid', on && !document.body.classList.contains('solid')); };
burger.onclick = () => menu(!nav.classList.contains('on'));
document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
  if (d.save) save(d.save);
  else if (d.add) { save(d.add, true); ($('[data-add]', drawer) || $('.dh .x')).focus({ preventScroll: true }); }
  else if (d.rm) { save(d.rm, false); ($('[data-rm]', drawer) || $('.dh .x')).focus(); }
  else if (d.view) view(d.view, +d.at || 0);
  else if (d.ph) show(+d.ph);
  else if (d.go) go(+d.go);
  else if (d.tab) goTo(P.findIndex(p => p.id === d.tab));
  else if (d.step) { touched = true; slide(d.step === '5' ? 100 : (+d.step + .5) * 100 / 6); }
  else if (d.type) { $(`input[value=${d.type}]`).checked = true; cover(); ask(1, false); }
  else if ('open' in d) open(drawer);
  else if ('close' in d) { if (b.tagName === 'A') while (stack.length) close(false); else close(); }
  if (b.closest('#nav')) menu(false);
});

/* ---- Enquiry: one question at a time ---- */
const form = $('#form'), done = $('#done'), qs = $$('.q'); let qi = 0;
function ask(i, focus = true) { qi = i; qs.forEach((q, k) => q.classList.toggle('on', k === i)); $('#back').hidden = !i; $('#pos').textContent = `Question ${i + 1} of 3`; $('#pb').style.transform = `scaleX(${(i + 1) / 3})`; $('#next').textContent = i === 2 ? 'Send my enquiry' : 'Next'; if (focus) $(i === 1 ? '#city' : i === 2 ? '#name' : 'legend', i ? document : qs[0]).focus({ preventScroll: true }); }
$('#back').onclick = () => ask(qi - 1);
const RULES = { city: v => v ? '' : 'Tell us the city or area.', name: v => v ? '' : 'Add your name.', contact: v => /^\S+@\S+\.\S{2,}$/.test(v) || v.replace(/\D/g, '').length >= 7 ? '' : 'Add an email or phone number so we can reply.' };
const check = id => { const el = $('#' + id), m = RULES[id](el.value.trim()); $('#e-' + id).textContent = m; el.setAttribute('aria-invalid', !!m); el.setAttribute('aria-describedby', 'e-' + id); return !m; };
Object.keys(RULES).forEach(id => $('#' + id).addEventListener('input', () => { if ($('#e-' + id).textContent) check(id); }));
form.onsubmit = e => {
  e.preventDefault(); const bad = (qi === 1 ? ['city'] : qi === 2 ? ['name', 'contact'] : []).filter(id => !check(id)); if (bad.length) return $('#' + bad[0]).focus();
  if (qi < 2) return ask(qi + 1); if (!check('city')) return ask(1);
  $('h3', done).textContent = `Thank you, ${$('#name').value.trim().split(' ')[0]}.`;
  $('p', done).textContent = `${TYPES[type()][0]} in ${$('#city').value.trim()} sounds like a good place to start. We'll reply to ${$('#contact').value.trim()}.`;
  form.hidden = true; done.hidden = false; done.focus();
};
$('#again').onclick = () => { done.hidden = true; form.hidden = false; ask(0); };

ask(0, false);

/* ---- Layout notes for the client: add ?notes=1 to the link ---- */
if (new URLSearchParams(location.search).get('notes') === '1') {
  const N = {
    1: ['Opening', 'One wide photo with your logo in the centre, like Acne Studios. As you scroll, you walk through the door and the logo moves up into the header.'],
    2: ['Intro', 'The line from your logo file, with lots of space around it. It says who you are in one breath.'],
    3: ['Projects', 'Three projects now, so people reach the next part quickly. Your homes come first. The names below jump to any project.'],
    4: ['What we design', 'From small to big with the words over the photos, like Kinfolk. Homes grow to the full screen because they are your main work.'],
    5: ['Process', 'Many people do not know what an interior architect does. Dragging the drawing into the real room shows it in one second. Your six steps are below.'],
    6: ['Studio', 'One more large photo further down the page, with the words over it. Your own studio text goes below.'],
    7: ['Enquiry', 'Three small questions feel easier than one long form. The framed photo and wall label change with each answer, so their project already feels real. Saved projects are sent with it.']
  };
  $$('[data-note]').forEach(x => { const n = N[x.dataset.note], d = document.createElement('aside'); d.className = 'why'; d.innerHTML = `<b>${n[0]}</b>${n[1]}${x.dataset.note === '1' ? ' <a href="./">See it without notes</a>' : ''}`; $('.intro0,.ghd,.wrap', x).prepend(d); });
}
render(); size();
})();
