/* VE Electric homepage concept */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

/* ---------- Hero: the power comes on ---------- */
const lightsOn = () => { root.classList.add('power'); setTimeout(() => root.classList.remove('dark-start', 'power'), 1500); };
if (root.classList.contains('dark-start')) {
  const img = $('.hero-bg img');
  const go = () => setTimeout(lightsOn, 650);
  img.complete ? go() : (img.onload = img.onerror = go);
  setTimeout(() => root.classList.contains('dark-start') && !root.classList.contains('power') && lightsOn(), 3500);
}

/* ---------- Estimate list ---------- */
const S = {};
$$('.row').forEach(r => { const d = r.dataset; S[d.key] = { name: d.name, lo: +d.lo, hi: +d.hi, price: d.price, img: d.img }; });
S.check = { name: '21-point safety check', lo: 129, hi: 129, price: '$129', img: 'assets/check.webp' };
S.biz = { name: 'Commercial job', lo: 0, hi: 0, price: 'Quoted as a bid', img: 'assets/commercial.webp' };

/* What goes well together, and the honest reason why */
const PAIRS = {
  ev: [['battery', 'Charge the car with your own stored solar.'], ['panel', 'A full panel may need more room for a charger. We check first.']],
  panel: [['ev', 'The easiest time to add a charger circuit.'], ['generator', 'Set up backup power while the panel is open.']],
  generator: [['battery', 'Pair both for longer outages.'], ['check', 'Know your home is safe before it runs on backup.']],
  battery: [['ev', 'Drive on the solar you store.'], ['generator', 'Pair both for longer outages.']],
  fan: [['outlets', 'Add ceiling fans on the same visit.'], ['battery', 'A complete home efficiency upgrade.']],
  outlets: [['check', 'We look over the whole home while we’re there.'], ['fan', 'Cool the house with evening air.']],
  rewire: [['panel', 'Older homes often need both.'], ['ev', 'Run the charger circuit while the walls are open.']],
  repair: [['check', 'Find the cause, and anything else hiding.'], ['panel', 'Breakers that keep tripping can mean a full panel.']],
  check: [['outlets', 'Fix worn outlets on the same visit.'], ['panel', 'Worth asking about in an older home.']],
  biz: []
};
let list = [];
try { list = JSON.parse(sessionStorage.getItem('ve-list') || '[]').filter(k => S[k]); } catch (e) {}
const usd = n => '$' + n.toLocaleString('en-US');
const total = () => {
  const lo = list.reduce((a, k) => a + S[k].lo, 0), hi = list.reduce((a, k) => a + S[k].hi, 0);
  return { text: hi ? (lo === hi ? usd(lo) : usd(lo) + ' – ' + usd(hi)) : 'Quoted at your visit', open: hi && list.some(k => !S[k].hi) };
};

function render() {
  try { sessionStorage.setItem('ve-list', JSON.stringify(list)); } catch (e) {}
  const n = list.length, t = total();
  $$('[data-count]').forEach(e => { e.textContent = n; });
  document.body.classList.toggle('has-list', n > 0);
  $$('.brk').forEach(b => b.setAttribute('aria-checked', list.includes(b.dataset.key)));
  $$('[data-toggle]').forEach(b => {
    const on = list.includes(b.dataset.toggle); b.setAttribute('aria-pressed', on);
    if (b.classList.contains('chip')) return;
    const s = $('span', b); b.dataset.off ||= s.textContent;
    s.textContent = on ? (b.dataset.on || 'Added') : b.dataset.off;
    if (b.classList.contains('add')) b.setAttribute('aria-label', (on ? 'Remove ' : 'Add ') + S[b.dataset.toggle].name + (on ? ' from' : ' to') + ' your list');
  });
  $$('.row').forEach(r => r.classList.toggle('on', list.includes(r.dataset.key)));
  $('#mainAmt').textContent = n ? t.text : 'Pick a job';
  $('#mainLbl').textContent = n ? (n === 1 ? '1 job, typical price' : n + ' jobs, typical price') : 'Typical Vacaville price';
  $('#mainBtn').disabled = !n;
  /* drawer */
  $('#items').innerHTML = list.map(k => `<li><img src="${S[k].img}" alt="" width="90" height="70"><div><b>${S[k].name}</b><span>${S[k].price}</span></div><button type="button" data-rm="${k}" aria-label="Remove ${S[k].name}">Remove</button></li>`).join('');
  const ups = [];
  [...list].reverse().forEach(k => PAIRS[k].forEach(p => { if (!list.includes(p[0]) && !ups.some(u => u[0] === p[0])) ups.push(p); }));
  $('#ups').innerHTML = ups.length ? '<h3>Worth adding to your list</h3>' + ups.slice(0, 2).map(([k, why]) => `<div class="up"><img src="${S[k].img}" alt="" width="180" height="140"><div><b>${S[k].name}</b><p>${why}</p><span>${S[k].price}</span></div><button type="button" class="btn" data-up="${k}" aria-label="Add ${S[k].name}">Add</button></div>`).join('') : '';
  $('#sum').textContent = t.text;
  $('#sumNote').textContent = t.open ? 'Plus the jobs we need to see before we can price them. Your visit is free.' : 'Based on typical Vacaville prices. Your written price comes after a free visit.';
  $('#drawer').classList.toggle('empty', !n);
  if (n) $('#e-svc').textContent = '';
}
const toggle = k => { list = list.includes(k) ? list.filter(x => x !== k) : [...list, k]; render(); };

/* ---------- Drawer ---------- */
const drawer = $('#drawer'); let last;
const openList = () => { last = document.activeElement; drawer.inert = false; document.body.classList.add('list-open'); $('.x', drawer).focus({ preventScroll: true }); };
const closeList = back => { if (!document.body.classList.contains('list-open')) return; document.body.classList.remove('list-open'); drawer.inert = true; if (back && last) last.focus({ preventScroll: true }); };
drawer.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const f = $$('a[href],button', drawer).filter(x => x.offsetParent);
  if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
  else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
});

document.addEventListener('click', e => {
  const q = s => e.target.closest(s); let b;
  if (b = q('.brk')) return toggle(b.dataset.key);
  if (b = q('[data-rm]')) { toggle(b.dataset.rm); $('.x', drawer).focus(); return; }
  if (b = q('[data-up]')) { toggle(b.dataset.up); $('.x', drawer).focus(); return; }
  if (b = q('[data-toggle]')) {
    const adding = !list.includes(b.dataset.toggle); toggle(b.dataset.toggle);
    if (adding && !b.classList.contains('chip')) openList();
    return;
  }
  if (q('[data-biz]')) { if (!list.includes('biz')) toggle('biz'); $('#estimate').scrollIntoView(); return; }
  if (q('[data-open-list]')) return openList();
  if (b = q('[data-close-list]')) { closeList(b.tagName !== 'A' && !b.dataset.goto); if (b.dataset.goto) $(b.dataset.goto).scrollIntoView(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeList(true); menu(false); } });

/* ---------- Menu ---------- */
const burger = $('.burger');
const menu = o => { document.body.classList.toggle('menu', o); burger.setAttribute('aria-expanded', o); };
burger.onclick = () => menu(!document.body.classList.contains('menu'));
$$('#nav a').forEach(a => a.addEventListener('click', () => menu(false)));

/* ---------- Price board photo follows the row ---------- */
let front = $('#boardA'), rear = $('#boardB');
const show = r => { const src = r.dataset.img; if (front.getAttribute('src') === src) return; rear.src = src; rear.classList.add('front'); front.classList.remove('front'); [front, rear] = [rear, front]; };
front.classList.add('front');
$$('.row').forEach(r => { r.addEventListener('mouseenter', () => show(r)); r.addEventListener('focusin', () => show(r)); });

/* ---------- Grid down / backup slider ---------- */
const cmp = $('#cmp'), rng = $('input', cmp);
const setCmp = v => cmp.style.setProperty('--x', v + '%');
rng.addEventListener('input', () => setCmp(rng.value)); setCmp(rng.value);

/* ---------- Open now (Vacaville time) ---------- */
(() => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const wk = !['Sat', 'Sun'].includes(p.weekday), h = +p.hour, open = wk && h >= 8 && h < 17;
  $('#open').textContent = open ? 'Open until 5 PM' : 'After-hours available';
  $('#open2').textContent = open ? 'We’re open now, until 5 PM.' : 'The office opens at 8 AM ' + (wk && h < 8 ? 'today' : p.weekday === 'Fri' || !wk ? 'Monday' : 'tomorrow') + '. After-hours service is available.';
  document.body.classList.toggle('is-open', open);
})();

/* ---------- Form ---------- */
const form = $('#form');
const step = n => { $$('.step', form).forEach(s => s.hidden = s.dataset.step != n); $('#prog').textContent = `Step ${n} of 2`; };
$('#next').onclick = () => { if (!list.length) { $('#e-svc').textContent = 'Pick at least one job so we send the right person.'; return; } step(2); $('#n').focus(); };
$('#back').onclick = () => step(1);
$('#urgent').onchange = e => { $('#urgentMsg').hidden = !e.target.checked; };
const rules = {
  n: v => v.trim().length > 1 || 'Please enter your name.',
  p: v => v.replace(/\D/g, '').length >= 10 || 'Please enter a 10-digit phone number.',
  em: v => /^\S+@\S+\.\S+$/.test(v) || 'Please enter an email like name@example.com.',
  z: v => v.trim().length > 2 || 'Please enter your city or ZIP.'
};
const check = id => { const i = $('#' + id), r = rules[id](i.value), e = $('.err', i.parentNode); e.textContent = r === true ? '' : r; i.setAttribute('aria-invalid', r !== true); return r === true; };
Object.keys(rules).forEach(id => $('#' + id).addEventListener('input', () => $('#' + id).getAttribute('aria-invalid') === 'true' && check(id)));
form.addEventListener('submit', e => {
  e.preventDefault();
  if (!$('.step[data-step="2"]', form).offsetParent) return $('#next').click();
  const bad = Object.keys(rules).filter(id => !check(id));
  if (bad.length) return $('#' + bad[0]).focus();
  $('#dn').textContent = $('#n').value.trim().split(/\s+/)[0];
  $$('.step', form).forEach(s => s.hidden = true); $('.card-top', form).hidden = true;
  const d = $('.done', form); d.hidden = false; d.focus();
});

/* ---------- Mobile bar steps aside at the form ---------- */
new IntersectionObserver(es => document.body.classList.toggle('at-form', es[0].isIntersecting), { rootMargin: '0px 0px -25% 0px' }).observe($('#estimate'));

/* ---------- Layout notes for the client: add ?notes=1 to the link ---------- */
if (new URLSearchParams(location.search).get('notes') === '1') {
  document.body.classList.add('notes');
  $$('[data-note]').forEach((s, i) => {
    const [t, ...x] = s.dataset.note.split('|'), n = document.createElement('div');
    n.className = 'note'; n.innerHTML = '<b></b><p></p>'; $('b', n).textContent = `${i + 1}. ${t}`; $('p', n).textContent = x.join('|'); s.before(n);
  });
}
render();
