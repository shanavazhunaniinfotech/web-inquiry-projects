/* Shared by every page: saved projects, side panel, photo viewer and menu. Load data.js first. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const P = window.PROJECTS, byId = Object.fromEntries(P.map(p => [p.id, p])), say = t => { $('#live').textContent = t; };
const CARE = ['Architectural drawings and details', 'Material sampling', 'Procurement'];
const photos = new URL('../assets/', document.currentScript.src).href, pic = (n, s = '-s') => `${photos}${n}${s}.webp`;
const enquire = document.body.dataset.enquire || '#enquire', showAll = 'all' in document.body.dataset, mark = $('#mark');

// Saved projects stay saved when visitors move between pages
const saved = [], care = new Set(), KEY = 'edition-studios';
function recall() { let d = {}; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {} saved.splice(0, saved.length, ...(d.saved || []).filter(id => byId[id])); care.clear(); (d.care || []).filter(c => CARE.includes(c)).forEach(c => care.add(c)); }
function keep() { try { localStorage.setItem(KEY, JSON.stringify({ saved, care: [...care] })); } catch (e) {} }
recall();
const ES = window.ES = { $, $$, calm, P, byId, saved, care, pic, changed: [], render };

/* ---- Your edition: saved projects, shown on the cover and sent with the enquiry ---- */
function render() {
  $$('[data-count]').forEach(b => b.textContent = saved.length); $('.ed').classList.toggle('has', saved.length > 0);
  $$('[data-save]').forEach(b => { const on = saved.includes(b.dataset.save); b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? 'Saved' : 'Save'; });
  $('#saved').innerHTML = saved.length ? saved.map(id => { const p = byId[id]; return `<li><button class="im" type="button" data-view="${id}" aria-label="View ${p.name} photos"><img src="${pic(p.photos[0][0])}" alt=""></button><span class="t">${p.name}</span><button class="x" type="button" data-rm="${id}" aria-label="Remove ${p.name}"></button></li>`; }).join('') : '<li class="none">Nothing saved yet. Add the projects you like, so we understand your taste before we speak.</li>';
  const rest = P.filter(p => !saved.includes(p.id) && (!p.more || showAll)), kinds = saved.map(i => byId[i].kind.split(',')[0]); rest.sort((a, b) => kinds.includes(b.kind.split(',')[0]) - kinds.includes(a.kind.split(',')[0]));
  $('#more').hidden = !rest.length; $('#moreT').textContent = saved.length ? 'You may also like' : 'Start with one of these';
  $('#mg').innerHTML = rest.map(p => `<button type="button" data-add="${p.id}" aria-label="Save ${p.name}"><img src="${pic(p.photos[1][0])}" alt="" loading="lazy"><span>${p.name}<small>${p.kind}</small></span><i aria-hidden="true">+</i></button>`).join('');
  $('#dGo').textContent = saved.length ? `Send with my enquiry` : 'Start an enquiry';
  ES.changed.forEach(f => f());
}
function save(id, on = !saved.includes(id)) { const i = saved.indexOf(id); if (i >= 0) saved.splice(i, 1); if (on) saved.push(id); keep(); render(); const e = $('.ed'); e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); say(`${byId[id].name} ${on ? 'saved to' : 'removed from'} your edition`); }
$('#ad').innerHTML = CARE.map(c => `<label><input type="checkbox" value="${c}"${care.has(c) ? ' checked' : ''}><span>${c}</span></label>`).join('');
$('#ad').addEventListener('change', e => { care[e.target.checked ? 'add' : 'delete'](e.target.value); keep(); render(); });
/* ---- Side panel and photo viewer ---- */
const drawer = $('#drawer'), viewer = $('#viewer'), shade = $('#shade'), stack = [];
function open(el) { if (stack.some(s => s.el === el)) return; stack.push({ el, back: document.activeElement }); el.inert = false; el.classList.add('on'); if (el === drawer) shade.classList.add('on'); document.body.classList.add('lock'); $('.x', el === drawer ? $('.dh') : el).focus({ preventScroll: true }); }
function close(refocus = true) { const s = stack.pop(); if (!s) return; s.el.classList.remove('on'); s.el.inert = true; if (s.el === drawer) shade.classList.remove('on'); if (!stack.length) document.body.classList.remove('lock'); if (refocus && s.back && s.back.isConnected) s.back.focus({ preventScroll: true }); }
shade.onclick = () => close();
let vp, vi = 0;
function show(i) { vi = (i + vp.photos.length) % vp.photos.length; const f = vp.photos[vi], im = $('#vI'); im.src = pic(f[0], ''); im.width = f[2]; im.height = f[3]; im.alt = f[1]; im.classList.remove('sw'); void im.offsetWidth; im.classList.add('sw'); $('#vS').textContent = `${vp.kind}, photo ${vi + 1} of ${vp.photos.length}`; $$('#vt button').forEach((b, k) => { b.setAttribute('aria-current', k === vi); if (k === vi) b.parentNode.scrollTo({ left: b.offsetLeft - b.parentNode.clientWidth / 2 + b.offsetWidth / 2 }); }); }
function view(id, at = 0) {
  vp = byId[id]; $('#vT').textContent = vp.name; $('#vt').innerHTML = vp.photos.map((f, i) => `<button type="button" data-ph="${i}" aria-label="Photo ${i + 1}"><img src="${pic(f[0])}" alt=""></button>`).join('');
  $('#vA').innerHTML = `<a class="lk" href="${enquire}" data-close="all">Ask about a project like this</a><button class="sv" type="button" data-save="${id}" aria-label="Save ${vp.name}"><i></i><span></span></button>`;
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
  else if ('open' in d) open(drawer);
  else if ('close' in d) { if (b.tagName === 'A') while (stack.length) close(false); else close(); }
  if (b.closest('#nav')) menu(false);
});

addEventListener('pageshow', e => { if (!e.persisted) return; recall(); $$('#ad input').forEach(i => { i.checked = care.has(i.value); }); render(); });
render();
})();
