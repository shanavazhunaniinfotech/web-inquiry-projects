(() => {
const { $, $$, calm } = window.ES;
document.documentElement.classList.add('js');

/* ---- About: split into words, then darken them as the reader moves down ---- */
$$('.words p').forEach(p => { p.innerHTML = p.textContent.split(' ').map(w => `<i>${w}</i>`).join(' '); });
const words = $$('.words i'), plate = $('.plate img'); let tick = 0;
function move() {
  tick = 0; const h = innerHeight;
  words.forEach(w => w.classList.toggle('on', calm || w.getBoundingClientRect().top + w.offsetLeft * .06 < h * .72));
  if (!calm) plate.style.setProperty('--y', Math.min(1, scrollY / h).toFixed(3));
}
addEventListener('scroll', () => { tick = tick || requestAnimationFrame(move); }, { passive: true }); addEventListener('resize', move); move();

/* ---- Three words: open one photo at a time ---- */
const vals = $$('.v');
vals.forEach(v => { $('button', v).onclick = () => { vals.forEach(o => { o.classList.toggle('on', o === v); $('button', o).setAttribute('aria-expanded', o === v); }); if (innerWidth <= 900) v.parentNode.scrollTo({ left: v.offsetLeft - 20, behavior: calm ? 'instant' : 'smooth' }); }; });

/* ---- Sample table: drag with mouse or finger, or use the arrow keys ---- */
const board = $('#board'), tidy = $('#tidy'); let front = 1;
$$('.sm').forEach(s => {
  let x = 0, y = 0, from = null;
  const put = (nx, ny) => { // keep every sample on the table
    const l = s.offsetLeft, t = s.offsetTop;
    x = Math.min(board.clientWidth - s.offsetWidth - l, Math.max(-l, nx)); y = Math.min(board.clientHeight - s.offsetHeight * .8 - t, Math.max(-t, ny));
    s.style.setProperty('--x', x + 'px'); s.style.setProperty('--y', y + 'px'); tidy.hidden = false;
  };
  const pick = () => { s.style.zIndex = ++front; $('#pick').innerHTML = `${s.dataset.name}, from <a class="lk" href="${s.dataset.href}">${s.dataset.from}</a>`; };
  s.addEventListener('pointerdown', e => { if (e.button) return; from = [e.clientX - x, e.clientY - y]; s.setPointerCapture(e.pointerId); s.classList.add('up'); pick(); });
  s.addEventListener('pointermove', e => { if (from && Math.hypot(e.clientX - from[0] - x, e.clientY - from[1] - y) > 1) put(e.clientX - from[0], e.clientY - from[1]); });
  ['pointerup', 'pointercancel'].forEach(n => s.addEventListener(n, () => { from = null; s.classList.remove('up'); }));
  s.addEventListener('click', pick);
  s.addEventListener('keydown', e => { const d = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[e.key]; if (d) { e.preventDefault(); put(x + d[0], y + d[1]); pick(); } });
  s.home = () => { x = y = 0; s.style.removeProperty('--x'); s.style.removeProperty('--y'); s.style.zIndex = ''; };
});
const home = () => { $$('.sm').forEach(s => s.home()); tidy.hidden = true; };
tidy.onclick = () => { home(); $('.sm').focus({ preventScroll: true }); };
let wide = innerWidth; addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; home(); } });

/* ---- Frames swing a little when they come into view ---- */
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { $('.wall').classList.add('go'); o.disconnect(); } }, { rootMargin: '0px 0px -25% 0px' }).observe($('.wall ul'));

/* ---- Layout notes for the client: add ?notes=1 to the link ---- */
if (new URLSearchParams(location.search).get('notes') === '1') {
  const N = {
    1: ['Opening', 'Two pages of an open magazine, like Kinfolk: calm grey on one side, one of your photos on the other.'],
    2: ['About', 'The words turn from grey to black as people read. The text is based on the About page of your old site.'],
    3: ['Three words', 'Your old site says simple, powerful and timeless. Each word opens one of your own rooms.'],
    4: ['Sample table', 'You choose real materials with your clients, so visitors can try it here. Every sample is cut from your own photos.'],
    5: ['The person', 'People choose a designer they feel they know. Please send one portrait and one sentence. Visitors do not see this part until it is ready.'],
    6: ['Framed cities', 'Two frames show where you have worked. The third one is empty and waits for the visitor. Please check that the cities are correct.']
  };
  $('.who').hidden = false;
  $$('[data-note]').forEach(x => { const n = N[x.dataset.note], d = document.createElement('aside'); d.className = 'why'; d.innerHTML = `<b>${n[0]}</b>${n[1]}${x.dataset.note === '1' ? ' <a href="./">See it without notes</a>' : ''}`; $('.wrap', x).prepend(d); });
  move();
}
})();
