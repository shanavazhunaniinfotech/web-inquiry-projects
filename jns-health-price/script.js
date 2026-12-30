/* Shared page behaviour. No data leaves this page: there are no network calls, cookies or storage. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Reveal on scroll: only things that start below the fold are ever hidden
if (!calm && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-rv]').forEach(el => {
    if (el.getBoundingClientRect().top > innerHeight * .95) { el.classList.add('rv'); io.observe(el); }
  });
}

// Drawers use the native dialog element: Escape, focus trap and focus return come built in
$$('[data-open]').forEach(b => b.addEventListener('click', () => {
  const d = document.getElementById(b.dataset.open);
  if (!d.open) d.showModal();
  d.scrollTop = 0;
  document.documentElement.classList.add('locked');
}));
$$('dialog').forEach(d => {
  d.addEventListener('close', () => document.documentElement.classList.remove('locked'));
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
});

// Small notice for links that will only work on the finished site
const toast = $('.toast');
let toastTimer;
$$('[data-soon]').forEach(b => b.addEventListener('click', () => {
  toast.textContent = b.dataset.soon;
  toast.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('on'), 5000);
}));

// Sticky mobile button: shows once the main button has scrolled away, hides at the footer
const bar = $('.stickybar');
if (bar && 'IntersectionObserver' in window) {
  const seen = new Set();
  const so = new IntersectionObserver(es => {
    es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
    const on = !seen.size;
    bar.classList.toggle('on', on);
    bar.inert = !on;
  });
  $$('[data-hidebar]').forEach(el => so.observe(el));
}

// Label of the chosen option in a group of choice buttons
const picked = name => {
  const c = $(`input[name="${name}"]:checked`);
  return c ? c.dataset.label || c.value : 'Not chosen yet';
};

// ---------- estimate drawer, kept in step with the medicine cards ----------
const go = $('#go');
const value = n => ($(`input[name="${n}"]:checked`) || {}).value;
function update() {
  const med = value('kmed'), vis = value('kvis'), extras = $$('input[name="kx"]:checked').map(i => i.value);
  $('#l-med').textContent = med && med !== 'Doctor to advise' ? `${med}, each month` : 'Medicine, each month';
  $('#l-vis').textContent = vis || 'Doctor visit';
  $('#l-x').hidden = !extras.length;
  $('#l-x dt').textContent = extras.join(', ');
  $('#cartn').textContent = (med ? 1 : 0) + (vis ? 1 : 0) + extras.length;
  go.disabled = !vis;
  go.textContent = vis ? 'Continue to book' : 'Choose a visit type to continue';
  $('#msg').textContent = '';
}
$$('input[name="med"]').forEach(i => i.addEventListener('change', () => { $(`input[name="kmed"][value="${i.value}"]`).checked = true; update(); }));
$('#cart').addEventListener('change', e => {
  if (e.target.name === 'kmed') $$('input[name="med"]').forEach(i => i.checked = i.value === e.target.value);
  update();
});
go.addEventListener('click', () => {
  $('#msg').textContent = 'This is a design preview, so nothing was sent. On the finished site, a secure page would confirm your Medicare details and show your visit cost here.';
  $('#msg').scrollIntoView({ block: 'nearest' });
});

// ---------- price bars grow when they come into view ----------
const chart = $('#chart');
if (!calm && 'IntersectionObserver' in window) {
  chart.classList.add('wait');
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { chart.classList.remove('wait'); o.disconnect(); } }, { threshold: .25 }).observe(chart);
}

// ---------- BMI selector. Rules from Medicare.gov, checked December 30, 2026 ----------
const groupA = ['Diastolic heart failure', 'High blood pressure that is not controlled', 'Chronic kidney disease, stage 3a or higher'];
const groupB = ['Prediabetes', 'A past heart attack or stroke', 'Peripheral artery disease with symptoms'];
const rules = {
  0: ['The $50 program starts at a BMI of 27', 'You would not meet the rules today. If you already take a GLP-1, what counts is your BMI when you started.', []],
  27: ['You also need one of these', '', groupB],
  30: ['You also need one of these', '', [...groupA, ...groupB]],
  35: ['Your BMI is enough by itself', 'No other health condition is needed. A doctor still has to confirm that treatment is safe for you, and the program must approve it.', []]
};
const tabs = $$('.tabs button');
function rule(b) {
  tabs.forEach(t => t.setAttribute('aria-pressed', t === b));
  const [h, p, list] = rules[b.dataset.b], box = $('#answer');
  box.replaceChildren();
  const add = (tag, text, to = box) => { const el = document.createElement(tag); el.textContent = text; to.append(el); return el; };
  add('h3', h);
  if (p) add('p', p);
  if (list.length) { const ul = add('ul', ''); list.forEach(x => add('li', x, ul)); }
}
tabs.forEach(t => t.addEventListener('click', () => rule(t)));
rule(tabs[2]);
update();
