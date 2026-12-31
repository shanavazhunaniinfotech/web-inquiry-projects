(() => {
const { $, $$, byId, saved, care, pic, changed, render } = window.ES;
document.documentElement.classList.add('js');

/* ---- Studio details: write them here and they show on the page. Empty ones stay hidden ---- */
const DETAILS = [
  { label: 'Email', text: '', link: '' },      // link: 'mailto:...'
  { label: 'Phone', text: '', link: '' },      // link: 'tel:+44...'
  { label: 'Google', text: '', link: '' },     // link to the Google Business page
  { label: 'Instagram', text: '', link: '' }
];
const notes = new URLSearchParams(location.search).get('notes') === '1', ready = DETAILS.filter(d => d.text);
(ready.length ? ready : notes ? DETAILS : []).forEach(d => {
  const row = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = d.label;
  if (d.text) { const a = document.createElement('a'); a.href = d.link; a.textContent = d.text; dd.append(a); } else { dd.className = 'no'; dd.textContent = `Space for ${d.label === 'Google' ? 'the Google Business link' : d.label.toLowerCase()}`.replace('instagram', 'Instagram'); }
  row.append(dt, dd);
  if (d.text && /^(mailto|tel):/.test(d.link) && navigator.clipboard) { const b = document.createElement('button'); b.type = 'button'; b.className = 'lk'; b.textContent = 'Copy'; b.onclick = () => navigator.clipboard.writeText(d.text).then(() => { b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy'; }, 1800); }); row.append(b); }
  $('#ways').append(row); $('.ways').hidden = false;
});

/* ---- Saved projects are shown with the enquiry ---- */
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
changed.push(() => {
  $('#prints').innerHTML = saved.map(id => `<button type="button" data-view="${id}" aria-label="View ${byId[id].name}"><img src="${pic(byId[id].photos[0][0])}" alt=""></button>`).join('');
  const bits = [...saved.map(id => byId[id].name), ...[...care].map(c => c.toLowerCase())];
  $('#with').textContent = bits.length ? `We will send this too: ${list(bits)}.` : ''; $('#pick').textContent = bits.length ? 'Change' : 'Add projects you like';
});
render();

/* ---- Enquiry ---- */
const form = $('#form'), done = $('#done'), val = id => $('#' + id).value.trim();
const RULES = { name: v => v ? '' : 'Please add your name.', contact: v => /^\S+@\S+\.\S{2,}$/.test(v) || (/^[\d\s()+.-]+$/.test(v) && v.replace(/\D/g, '').length >= 7) ? '' : 'Please add an email or phone number, so we can reply.', city: v => v ? '' : 'Please add your city or area.' };
const check = id => { const el = $('#' + id), m = RULES[id](val(id)); $('#e-' + id).textContent = m; el.setAttribute('aria-invalid', !!m); el.setAttribute('aria-describedby', 'e-' + id); return !m; };
Object.keys(RULES).forEach(id => $('#' + id).addEventListener('input', () => { if ($('#e-' + id).textContent) check(id); }));
// The photo and title follow the kind of project. Links can choose it too, for example contact/?type=bar
const kind = () => $('input[name=type]:checked').value, pics = $$('.pics img');
function follow() {
  const next = pics.find(p => p.dataset.kind === kind()); $('#hK').textContent = kind(); if (next.classList.contains('on')) return;
  pics.forEach(p => { p.classList.toggle('was', p.classList.contains('on')); p.classList.remove('on'); }); next.loading = 'eager'; void next.offsetWidth; next.classList.add('on');
}
$$('input[name=type]').forEach(r => r.addEventListener('change', follow));
const asked = $$('input[name=type]').find(r => r.value === new URLSearchParams(location.search).get('type')); if (asked) asked.checked = true; follow();
const top = () => { const y = form.parentNode.getBoundingClientRect().top; if (y < 80) scrollBy({ top: y - 100, behavior: 'instant' }); };
form.onsubmit = e => {
  e.preventDefault(); const bad = Object.keys(RULES).filter(id => !check(id)); if (bad.length) return $('#' + bad[0]).focus();
  const what = kind(); $('#sT').textContent = `A ${what} in ${val('city')}`; $('#sN').textContent = `From ${val('name')}`;
  $('#dH').textContent = `Thank you, ${val('name').split(' ')[0]}.`; $('#dP').textContent = `A ${what} in ${val('city')} sounds like a good place to start. We will reply to ${val('contact')}.`;
  form.hidden = true; done.hidden = false; top(); done.focus({ preventScroll: true });
};
$('#again').onclick = () => { done.hidden = true; form.hidden = false; top(); $('#name').focus({ preventScroll: true }); };

/* ---- After you write: the line grows with the scroll and switches on each step it reaches ---- */
const path = $('#path'), steps = $$('li', path); let tick = 0;
function walk() {
  tick = 0; const r = path.getBoundingClientRect(), h = innerHeight, tall = innerWidth <= 900;
  const go = Math.min(1, Math.max(0, tall ? (h * .7 - r.top) / r.height : (h * .8 - r.top) / (h * .5)));
  path.style.setProperty('--go', go.toFixed(3)); steps.forEach(s => s.classList.toggle('on', go > 0 && go >= (tall ? s.offsetTop / r.height : s.offsetLeft / r.width)));
}
if (window.ES.calm) steps.forEach(s => s.classList.add('on')); else { addEventListener('scroll', () => { tick = tick || requestAnimationFrame(walk); }, { passive: true }); addEventListener('resize', walk); walk(); }

/* ---- Layout notes for the client: add ?notes=1 to the link ---- */
if (notes) {
  const N = {
    1: ['Enquiry', 'One of your rooms on one side, a short form on the other. When people choose a restaurant or a bar, the photo and the title change with it. Projects they saved are sent too.'],
    2: ['After they write', 'People like to know what happens next. All three steps are on one screen, and the line runs from step to step as they scroll. Please check that these steps are right for you.'],
    3: ['Your details', 'Please send your email, phone number, Google Business link and Instagram. Visitors do not see this part until they are added.'],
    4: ['Still looking', 'Not everyone is ready to write. This keeps them on the site.']
  };
  $$('[data-note]').forEach(x => { const n = N[x.dataset.note], d = document.createElement('aside'); d.className = 'why'; d.innerHTML = `<b>${n[0]}</b>${n[1]}${x.dataset.note === '1' ? ' <a href="./">See it without notes</a>' : ''}`; $('.in,.wrap', x).prepend(d); });
}
})();
