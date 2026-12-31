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

/* ---- Saved projects are clipped to the letter ---- */
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
changed.push(() => {
  $('#prints').innerHTML = saved.map(id => `<button type="button" data-view="${id}" aria-label="View ${byId[id].name}"><img src="${pic(byId[id].photos[0][0])}" alt=""></button>`).join('');
  const bits = [...saved.map(id => byId[id].name), ...[...care].map(c => c.toLowerCase())];
  $('#with').textContent = bits.length ? `With this letter: ${list(bits)}.` : ''; $('#pick').textContent = bits.length ? 'Change' : 'Add projects you like';
});
render();

/* ---- The letter ---- */
const form = $('#form'), done = $('#done'), val = id => $('#' + id).value.trim();
const RULES = { city: v => v ? '' : 'Please add your city or area.', contact: v => /^\S+@\S+\.\S{2,}$/.test(v) || (/^[\d\s()+.-]+$/.test(v) && v.replace(/\D/g, '').length >= 7) ? '' : 'Please add an email or phone number, so we can reply.', name: v => v ? '' : 'Please add your name.' };
const check = id => { const el = $('#' + id), m = RULES[id](val(id)); $('#e-' + id).textContent = m; el.setAttribute('aria-invalid', !!m); el.setAttribute('aria-describedby', 'e-' + id); return !m; };
Object.keys(RULES).forEach(id => $('#' + id).addEventListener('input', () => { if ($('#e-' + id).textContent) check(id); }));
// Links can choose the project type, for example contact/?type=bar
const asked = new URLSearchParams(location.search).get('type'); if ($$('#type option').some(o => o.value === asked)) $('#type').value = asked;
const top = () => { const y = form.parentNode.getBoundingClientRect().top; if (y < 80) scrollBy({ top: y - 100, behavior: 'instant' }); };
form.onsubmit = e => {
  e.preventDefault(); const bad = Object.keys(RULES).filter(id => !check(id)); if (bad.length) return $('#' + bad[0]).focus();
  const kind = val('type'); $('#sT').textContent = `A ${kind} in ${val('city')}`; $('#sN').textContent = `From ${val('name')}`;
  $('#dH').textContent = `Thank you, ${val('name').split(' ')[0]}.`; $('#dP').textContent = `A ${kind} in ${val('city')} sounds like a good place to start. We will reply to ${val('contact')}.`;
  form.hidden = true; done.hidden = false; top(); done.focus({ preventScroll: true });
};
$('#again').onclick = () => { done.hidden = true; form.hidden = false; top(); $('#city').focus({ preventScroll: true }); };

/* ---- Layout notes for the client: add ?notes=1 to the link ---- */
if (notes) {
  const N = {
    1: ['The letter', 'A normal form feels like work. A letter with a few gaps feels personal and is quick to finish. Projects people saved are clipped to it, so you know their taste.'],
    2: ['After they write', 'People like to know what happens next. Please check that these three steps are right for you.'],
    3: ['Your details', 'Please send your email, phone number, Google Business link and Instagram. Visitors do not see this part until they are added.'],
    4: ['Still looking', 'Not everyone is ready to write. This keeps them on the site.']
  };
  $$('[data-note]').forEach(x => { const n = N[x.dataset.note], d = document.createElement('aside'); d.className = 'why'; d.innerHTML = `<b>${n[0]}</b>${n[1]}${x.dataset.note === '1' ? ' <a href="./">See it without notes</a>' : ''}`; $('.wrap', x).prepend(d); });
}
})();
