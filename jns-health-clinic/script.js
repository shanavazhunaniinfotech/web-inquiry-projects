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

// Step-by-step form made of choice buttons
const root = $('.drawer'), steps = $$('.step', root), next = $('.next', root), back = $('.back', root);
let at = 0;
const answered = () => !$('input[type=radio]', steps[at]) || !!$('input[type=radio]:checked', steps[at]);
function show(n, focus = true) {
  at = n;
  steps.forEach((s, k) => s.hidden = k !== at);
  const last = at === steps.length - 1;
  back.hidden = at === 0;
  next.hidden = last;
  next.disabled = !answered();
  $('.count', root).textContent = last ? 'Your summary' : `Step ${at + 1} of ${steps.length - 1}`;
  $('.fill', root).style.transform = `scaleX(${(at + 1) / steps.length})`;
  if (last) summarise();
  if (focus) { $('[tabindex="-1"]', steps[at]).focus({ preventScroll: true }); root.parentElement.scrollTop = 0; }
}
const notes = {
  partd: 'Good news: a Part D plan is the kind of coverage the $50 program asks for. The doctor will check the other rules with you.',
  ma: 'Good news: Medicare Advantage with drug coverage can count for the $50 program. The doctor will check the other rules with you.',
  unsure: 'That is fine. Have your Medicare card and any plan cards nearby and we will help you work it out.',
  none: 'The $50 price needs Medicare drug coverage. Call us and we will explain what other options you may have.'
};
function summarise() {
  ['cov', 'how', 'time'].forEach(n => $(`[data-s="${n}"]`).textContent = picked(n));
  $('#covnote').textContent = notes[$('input[name="cov"]:checked').value];
  $('#done').textContent = '';
}
root.addEventListener('change', () => next.disabled = !answered());
next.addEventListener('click', () => show(at + 1));
back.addEventListener('click', () => show(at - 1));
$('#finish').addEventListener('click', () => {
  $('#done').textContent = 'This is a design preview, so nothing was sent. On the finished site, a secure page would ask for your name, phone number and visit time here.';
  $('#done').scrollIntoView({ block: 'nearest' });
});
show(0, false);
