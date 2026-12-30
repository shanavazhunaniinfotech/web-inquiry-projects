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

// ---------- the five-question check ----------
const qs = $$('.q'), next = $('.next'), back = $('.back'), prog = $('.progress');
const ht = $('#ht'), wt = $('#wt');
let at = 0;
const bmi = () => wt.value * 703 / (ht.value * ht.value);
const checked = n => $$(`input[name="${n}"]:checked`).map(c => c.value);

function draw() {
  $('#ht-out').textContent = `${Math.floor(ht.value / 12)} ft ${ht.value % 12} in`;
  $('#wt-out').textContent = `${wt.value} lb`;
}
function answered() {
  const boxes = $$('input[type=radio],input[type=checkbox]', qs[at]);
  return !boxes.length || boxes.some(b => b.checked);
}
const count = (n, none) => { const v = checked(n); return v.includes('none') ? none : v.length === 1 ? '1 selected' : `${v.length} selected`; };
const summary = { cov: () => picked('cov'), body: () => bmi().toFixed(1), cond: () => count('cond', 'None'), other: () => count('other', 'None'), how: () => picked('how') };
function note(key) {
  const row = $(`[data-t="${key}"]`);
  $('dd', row).textContent = summary[key]();
  row.classList.remove('new'); void row.offsetWidth; row.classList.add('new');
}
function show(n, dir = 'fwd', focus = true) {
  at = n;
  qs.forEach((q, i) => { q.hidden = i !== n; q.classList.remove('fwd', 'rev'); });
  if (focus) qs[n].classList.add(dir);
  const done = n === qs.length - 1;
  $('.count').textContent = done ? 'Your result' : `Question ${n + 1} of 5`;
  $('.controls').hidden = done;
  back.hidden = n === 0;
  next.disabled = !answered();
  next.textContent = n === 4 ? 'See my result' : 'Next question';
  prog.setAttribute('aria-valuenow', n);
  $('b', prog).style.transform = `scaleX(${Math.max(.03, n / 5)})`;
  $('.board').classList.toggle('done', done);
  if (done) result();
  if (focus) {
    $('[tabindex="-1"]', qs[n]).focus({ preventScroll: true });
    const y = $('.board').getBoundingClientRect().top;
    if (y < 80) scrollTo({ top: scrollY + y - 100, behavior: calm ? 'auto' : 'smooth' });
  }
}
// Rules from Medicare.gov, checked December 30, 2026
function result() {
  const b = bmi(), cond = checked('cond'), cov = checked('cov')[0];
  const meets = b >= 35 || (b >= 30 && cond.includes('a')) || (b >= 27 && cond.includes('b'));
  let t, x;
  if (cov === 'no') { t = 'You would need drug coverage first'; x = 'The $50 program is only for people with Medicare drug coverage. Call us and we can explain what your options may be.'; }
  else if (checked('other').includes('x')) { t = 'A different kind of coverage may fit you'; x = 'With your answers, the $50 program is unlikely to apply, but your regular Part D plan might cover a GLP-1. A doctor can look into it with you.'; }
  else if (!meets) { t = 'Your answers do not match the program rules today'; x = `Your body mass index comes out at about ${b.toFixed(1)}. The program starts at 27 with certain conditions. If something looks wrong, go back and change it, or talk to a doctor about other care.`; }
  else { t = 'You may meet the starting rules'; x = (cov === 'unsure' ? 'The next step is to confirm your drug coverage. ' : '') + 'A doctor needs to confirm your answers and check that treatment is safe for you. The program must then approve it.'; }
  $('#r-title').textContent = t; $('#r-text').textContent = x;
}
$('.quiz').addEventListener('change', e => {
  const c = e.target;
  if (c.type === 'checkbox' && c.checked) $$(`input[name="${c.name}"]`).forEach(o => { if (o !== c && (c.hasAttribute('data-none') || o.hasAttribute('data-none'))) o.checked = false; });
  next.disabled = !answered();
});
[ht, wt].forEach(r => r.addEventListener('input', draw));
$$('[data-nudge]').forEach(b => b.addEventListener('click', () => { $('#' + b.dataset.nudge).value -= -b.dataset.by; draw(); }));
next.addEventListener('click', () => { note(qs[at].dataset.q); show(at + 1); });
back.addEventListener('click', () => show(at - 1, 'rev'));
$('#restart').addEventListener('click', () => {
  $$('.quiz input').forEach(i => i.type === 'range' ? i.value = i.defaultValue : i.checked = false);
  $$('.ticket dd').forEach(d => d.textContent = '\u00a0'); draw(); show(0, 'rev');
});
// "Get Started" anywhere on the page returns to the current question
$$('.go').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  $('#check').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  $('[tabindex="-1"]', qs[at]).focus({ preventScroll: true });
}));

// ---------- visit plan drawer ----------
$('[data-open="plan"]').addEventListener('click', () => { $('#p-how').textContent = picked('how'); $('#booked').textContent = ''; });
$$('.add').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')));
$('#book').addEventListener('click', () => { $('#booked').textContent = 'This is a design preview, so nothing was sent. On the finished site, available visit times would show here.'; $('#booked').scrollIntoView({ block: 'nearest' }); });

// ---------- progress line fills as you scroll ----------
const line = $('.line'), stops = $$('li', line);
let tick = false;
function fill() {
  tick = false;
  const r = line.getBoundingClientRect(), mark = innerHeight * .65;
  line.style.setProperty('--p', calm ? 1 : Math.min(1, Math.max(0, (mark - r.top) / r.height)));
  stops.forEach(s => s.classList.toggle('on', calm || s.getBoundingClientRect().top < mark));
}
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(fill); } }, { passive: true });
fill(); draw(); show(0, 'fwd', false);
