(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const P = window.PROJECTS, byId = Object.fromEntries(P.map(p => [p.id, p])), say = t => { $('#live').textContent = t; };
const TYPES = { home: ['A home', 'corson-1'], condo: ['A condominium', 'corson-3'], retail: ['A shop', 'zim-3'], hospitality: ['A bar or restaurant', 'fogg-1'] };
const CARE = ['Architectural drawings and details', 'Material sampling', 'Procurement'];
const saved = [], care = new Set();

/* ---- Logo: huge over the photo, then it docks in the header. Black or white is picked by the picture behind it ---- */
const mark = $('.mark'), hero = $('#hero'), hi = $('.hi');
let W, H, bar, big, dock, L = 0;
function size() {
  W = document.documentElement.clientWidth; H = innerHeight; bar = $('.top').offsetHeight;
  const tall = W <= 640, ar = tall ? 181.387 / 69.621 : 350.291 / 28.687, bw = tall ? Math.min(W - 40, H * .8) : W - 80, dw = tall ? 92 : W <= 1000 ? 210 : 250;
  big = { w: bw, x: (W - bw) / 2, y: tall ? bar + (H - bar) * .3 - bw / ar / 2 : bar + (H - bar) * .24 - bw / ar / 2 };
  dock = { w: dw, x: tall && W < 350 ? 60 : (W - dw) / 2, y: (bar - dw / ar) / 2 };
  const st = $('.stage'); st.style.setProperty('--sh', st.clientHeight + 'px'); paint();
}
let qOld = -1, sOld = -1;
function paint() {
  const y = scrollY, q = calm ? +(y > H * .4) : ease(clamp((y - H * .12) / (H * .68)));
  if (q !== qOld || L) { const m = k => big[k] + (dock[k] - big[k]) * q; mark.style.width = m('w') + 'px'; mark.style.transform = `translate(${m('x')}px,${m('y')}px)`; mark.style.setProperty('--sw', q > .9 ? .22 : 0); qOld = q; }
  const h = clamp(y / (H * .85)); if (h !== sOld) { if (!calm) hi.style.transform = `scale(${1.12 - h * .12})`; hi.style.filter = `grayscale(${1 - h}) contrast(${1.45 - h * .45}) brightness(${1.12 - h * .12})`; sOld = h; }
  process();
}

/* ---- Process: the pencil drawing becomes the finished room ---- */
const pr = $('#process'), sk = $('.sk'), dim = $('.dim'), gr = $('.gr'), ti = $('.ti'), co = $('.co'), li = $$('.steps li'), now = $('#now'); let stepOld = -1;
function process() {
  const r = pr.getBoundingClientRect(); if (r.top > H || r.bottom < 0) return;
  const x = clamp((bar - r.top - 75) / (r.height - H - 75 + 1)) * 6, s = Math.min(5, Math.floor(x + .001));
  sk.style.opacity = .3 + clamp(x / 1.2) * .7; dim.style.opacity = clamp((x - 1.9) * 3) * (1 - clamp((x - 3.9) * 2)); ti.style.opacity = clamp((x - 2.95) * 3);
  gr.style.clipPath = `inset(0 ${100 - clamp((x - 3.95) / .85) * 100}% 0 0)`; co.style.clipPath = `inset(0 ${100 - clamp((x - 4.95) / .7) * 100}% 0 0)`;
  li.forEach((l, i) => l.style.setProperty('--p', clamp(x - i)));
  if (s !== stepOld) { stepOld = s; li.forEach((l, i) => { l.classList.toggle('on', i === s); $('button', l).setAttribute('aria-current', i === s ? 'step' : 'false'); }); now.innerHTML = (W <= 900 ? `<b>${$('span', li[s]).textContent}</b>` : '') + $('p', li[s]).textContent; }
}
const toStep = i => scrollTo({ top: pr.offsetTop + 75 - bar + (pr.offsetHeight - H - 75) * (i + .75) / 6, behavior: calm ? 'auto' : 'smooth' });
let tick = 0; addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; paint(); }); }, { passive: true });
addEventListener('resize', () => { L = 1; stepOld = -1; size(); L = 0; }); addEventListener('load', size); size();

/* ---- Your edition: saved projects, shown on the cover and sent with the enquiry ---- */
const pic = (n, s = '-s') => `assets/${n}${s}.webp`;
function render() {
  $$('[data-count]').forEach(b => b.textContent = saved.length); $('.ed').classList.toggle('has', saved.length > 0); $('.pill').hidden = !saved.length;
  $$('[data-save]').forEach(b => { const on = saved.includes(b.dataset.save); b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? 'Saved' : 'Save'; });
  $('#saved').innerHTML = saved.length ? saved.map(id => { const p = byId[id]; return `<li><button class="im" type="button" data-view="${id}" aria-label="View ${p.name} photos"><img src="${pic(p.photos[0][0])}" alt=""></button><span class="t">${p.name}</span><button class="x" type="button" data-rm="${id}" aria-label="Remove ${p.name}"></button></li>`; }).join('') : '<li class="none">Nothing saved yet. Add the projects you like, so we understand your taste before we speak.</li>';
  const rest = P.filter(p => !saved.includes(p.id)), kinds = saved.map(i => byId[i].kind.split(',')[0]); rest.sort((a, b) => kinds.includes(b.kind.split(',')[0]) - kinds.includes(a.kind.split(',')[0]));
  $('#more').hidden = !rest.length; $('#moreT').textContent = saved.length ? 'You may also like' : 'Start with one of these';
  $('#mg').innerHTML = rest.map(p => `<button type="button" data-add="${p.id}" aria-label="Save ${p.name}"><span class="im"><img src="${pic(p.photos[1][0])}" alt="" loading="lazy"><i aria-hidden="true">+</i></span>${p.name}</button>`).join('');
  $('#dGo').textContent = saved.length ? `Send with my enquiry` : 'Start an enquiry';
  const bits = [...saved.map(i => byId[i].name), ...care]; $('#with').textContent = bits.length ? `We'll send this with it: ${bits.join(', ')}.` : 'Tip: save a project above and it goes on your cover.';
  cover();
}
function save(id, on = !saved.includes(id)) { const i = saved.indexOf(id); if (i >= 0) saved.splice(i, 1); if (on) saved.push(id); render(); const e = $('.ed'); e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); say(`${byId[id].name} ${on ? 'saved to' : 'removed from'} your edition`); }
$('#ad').innerHTML = CARE.map(c => `<label><input type="checkbox" value="${c}">${c}</label>`).join('');
$('#ad').addEventListener('change', e => { care[e.target.checked ? 'add' : 'delete'](e.target.value); render(); });
const type = () => $('input[name=type]:checked').value;
function cover() {
  const last = byId[saved[saved.length - 1]], ph = last && last.photos.find(p => p[3] > p[2]), src = pic(last ? (ph || last.photos[0])[0] : TYPES[type()][1], ''), c = $('#cImg');
  if (c.getAttribute('src') !== src) { c.src = src; c.classList.remove('sw'); void c.offsetWidth; c.classList.add('sw'); }
  $('#cTxt').textContent = `${TYPES[type()][0]} in ${$('#city').value.trim() || 'Miami'}`;
}
$('#city').addEventListener('input', cover); $$('input[name=type]').forEach(r => r.addEventListener('change', cover));

/* ---- Side panel and photo viewer ---- */
const drawer = $('#drawer'), viewer = $('#viewer'), shade = $('#shade'), vs = $('#vs'), stack = [];
function open(el) { if (stack.some(s => s.el === el)) return; stack.push({ el, back: document.activeElement }); el.inert = false; el.classList.add('on'); if (el === drawer) shade.classList.add('on'); document.body.classList.add('lock'); $('.x', el === drawer ? $('.dh') : el).focus({ preventScroll: true }); }
function close(refocus = true) { const s = stack.pop(); if (!s) return; s.el.classList.remove('on'); s.el.inert = true; if (s.el === drawer) shade.classList.remove('on'); if (!stack.length) document.body.classList.remove('lock'); if (refocus && s.back && s.back.isConnected) s.back.focus({ preventScroll: true }); }
shade.onclick = () => close();
function view(id, at = 0) {
  const p = byId[id]; $('#vT').textContent = p.name; $('#vS').textContent = `${p.kind}, ${p.photos.length} photos`;
  vs.innerHTML = p.photos.map(f => `<img src="${pic(f[0], '')}" width="${f[2]}" height="${f[3]}" style="aspect-ratio:${f[2]}/${f[3]}" alt="${f[1]}">`).join('');
  $('#vA').innerHTML = `<a class="lk" href="#enquire" data-close="all">Ask about a project like this</a><button class="sv" type="button" data-save="${id}" aria-label="Save ${p.name}"><i></i><span></span></button>`;
  render(); open(viewer); requestAnimationFrame(() => { vs.scrollTo({ left: vs.children[at].offsetLeft - parseFloat(getComputedStyle(vs).paddingLeft), behavior: 'instant' }); });
}
function go(d) { const pad = parseFloat(getComputedStyle(vs).paddingLeft), xs = $$('img', vs).map(i => i.offsetLeft - pad), x = vs.scrollLeft; let t = d > 0 ? xs.find(v => v > x + 8) : [...xs].reverse().find(v => v < x - 8); if (d > 0 && (t === undefined || x >= vs.scrollWidth - vs.clientWidth - 4)) t = 0; if (d < 0 && t === undefined) t = vs.scrollWidth; vs.scrollTo({ left: t, behavior: calm ? 'instant' : 'smooth' }); }
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (stack.length) close(); else menu(false); }
  const s = stack[stack.length - 1]; if (!s) return;
  if (s.el === viewer && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); go(e.key === 'ArrowRight' ? 1 : -1); }
  if (e.key === 'Tab') { const f = $$('button,a[href],input,[tabindex="0"]', s.el).filter(x => x.offsetParent), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
});

/* ---- Menu and services ---- */
const nav = $('#nav'), burger = $('.burger'), menu = on => { nav.classList.toggle('on', on); burger.setAttribute('aria-expanded', on); burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); mark.classList.toggle('hid', on && qOld < .98); };
burger.onclick = () => menu(!nav.classList.contains('on'));
const sa = $$('.sg li a'), si = $$('.simg img');
function show(i) { if (si[i].classList.contains('on')) return; si.forEach(m => m.classList.toggle('was', m.classList.contains('on'))); si.forEach((m, k) => m.classList.toggle('on', k === i)); sa.forEach((a, k) => a.classList.toggle('on', k === i)); }
sa.forEach((a, i) => { a.addEventListener('pointerenter', () => show(i)); a.addEventListener('focus', () => show(i)); });

document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
  if (d.save) save(d.save);
  else if (d.add) { save(d.add, true); ($('[data-add]', drawer) || $('.dh .x')).focus({ preventScroll: true }); }
  else if (d.rm) { save(d.rm, false); ($('[data-rm]', drawer) || $('.dh .x')).focus(); }
  else if (d.view) view(d.view, +d.at || 0);
  else if (d.go) go(+d.go);
  else if (d.step) toStep(+d.step);
  else if (d.type) { $(`input[value=${d.type}]`).checked = true; cover(); }
  else if ('open' in d) open(drawer);
  else if ('close' in d) { if (b.tagName === 'A') while (stack.length) close(false); else close(); }
  if (b.closest('#nav')) menu(false);
});

/* ---- Enquiry ---- */
const form = $('#form'), done = $('#done');
const RULES = { city: v => v ? '' : 'Tell us the city or area.', name: v => v ? '' : 'Add your name.', contact: v => /^\S+@\S+\.\S{2,}$/.test(v) || v.replace(/\D/g, '').length >= 7 ? '' : 'Add an email or phone number so we can reply.' };
const check = id => { const el = $('#' + id), m = RULES[id](el.value.trim()); $('#e-' + id).textContent = m; el.setAttribute('aria-invalid', !!m); el.setAttribute('aria-describedby', 'e-' + id); return !m; };
Object.keys(RULES).forEach(id => $('#' + id).addEventListener('input', () => { if ($('#e-' + id).textContent) check(id); }));
form.onsubmit = e => {
  e.preventDefault(); const bad = Object.keys(RULES).filter(id => !check(id)); if (bad.length) return $('#' + bad[0]).focus();
  $('h3', done).textContent = `Thank you, ${$('#name').value.trim().split(' ')[0]}.`;
  $('p', done).textContent = `${TYPES[type()][0]} in ${$('#city').value.trim()} sounds like a good place to start. We'll reply to ${$('#contact').value.trim()}.`;
  form.hidden = true; done.hidden = false; done.focus();
};
$('#again').onclick = () => { done.hidden = true; form.hidden = false; $('#city').focus(); };

/* ---- Layout notes for the client: add ?notes=1 to the link ---- */
if (new URLSearchParams(location.search).get('notes') === '1') {
  const T = {
    1: ['Opening', 'Your logo sits large over one wide photo, then moves into the header as you scroll, like the Acne Studios opening you liked. The photo starts in black and white and slowly gains colour. The logo turns black or white by itself, so it always shows. The main button is visible from the first second.'],
    2: ['Intro', 'One line says who you are and what you do. It is the line from your logo file, in your font.'],
    3: ['Projects', 'This is the Studio Indigo idea, made better. The photos are larger, each project has its own layout, and people can open a full gallery without leaving the page. Saving a project is an easy first step for someone who is not ready to call.'],
    4: ['Services', 'A homeowner and a restaurant owner need different things. Each one picks their own, and the enquiry form is already set for them.'],
    5: ['Process', 'Many people do not know what an interior architect does. The drawing turns into the real room, so your six steps are easy to understand.'],
    6: ['Studio', 'After the work, a short note about the people behind it. It builds trust before the form.'],
    7: ['Enquiry', 'A short form is easier to finish. The cover changes as people type, so their project already feels real. Their saved projects come with the enquiry, so you know their taste before you call.']
  };
  $$('[data-note]').forEach(s => { const n = T[s.dataset.note], d = document.createElement('aside'); d.className = 'why'; d.innerHTML = `<b>${n[0]}</b>${n[1]}${s.dataset.note === '1' ? ' <a href="./">See it without notes</a>' : ''}`; $('.slab,.wrap', s).prepend(d); });
  size();
}
render();
})();
