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

// ---------- first chat planner: writes the plan as a sentence ----------
const chat = $('#chat'), send = $('#send');
const val = n => ($(`input[name="${n}"]:checked`) || {}).value;
const join = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
chat.addEventListener('change', () => {
  const cov = val('cov'), how = val('how'), time = val('time');
  const extras = $$('input[name="extra"]:checked').map(i => i.value);
  const bits = [how ? `A ${how} chat with the doctor` : 'A chat with the doctor'];
  if (time) bits.push(`one ${time}`);
  let s = bits.join(', ') + '.';
  if (cov) s += ` You have ${cov}.`;
  if (extras.length) s += ` You'd also like ${join(extras)}.`;
  $('#letter').textContent = s;
  send.disabled = !(cov && how && time);
  $('#sent').textContent = '';
});
send.addEventListener('click', () => {
  $('#sent').textContent = 'This is a design preview, so nothing was sent. On the finished site, you would pick a day here and leave your name and phone number on a secure page.';
  $('#sent').scrollIntoView({ block: 'nearest' });
});

// ---------- the park photo drifts gently as you scroll ----------
if (!calm) {
  const img = $('.scene img');
  let tick = false;
  addEventListener('scroll', () => {
    if (tick) return;
    tick = true;
    requestAnimationFrame(() => { tick = false; img.style.setProperty('--s', Math.min(scrollY * .08, 46)); });
  }, { passive: true });
}
