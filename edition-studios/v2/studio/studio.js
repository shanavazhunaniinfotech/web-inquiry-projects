(() => {
const { $, $$, calm } = window.ES;
document.documentElement.classList.add('js');

/* ---- Statement: the small photos open when the words come into view ---- */
const see = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { x.target.classList.add('on'); see.disconnect(); } }), { threshold: .45 });
see.observe($('.say'));

/* ---- Details: start close, move back to the whole room as you scroll ---- */
const zooms = $$('.zm'), CLOSE = 2.6; let tick = 0;
function zoom() {
  tick = 0; const h = innerHeight;
  zooms.forEach(z => {
    const r = z.getBoundingClientRect(), from = h * .72, to = Math.max((h - r.height) / 2, 0), p = Math.min(1, Math.max(0, (from - r.top) / (from - to)));
    z.style.setProperty('--z', (1 + (CLOSE - 1) * (1 - p) ** 1.2).toFixed(3));
  });
}
if (!calm) { addEventListener('scroll', () => { tick = tick || requestAnimationFrame(zoom); }, { passive: true }); addEventListener('resize', zoom); zoom(); }

/* ---- Layout notes for the client: add ?notes=1 to the link ---- */
if (new URLSearchParams(location.search).get('notes') === '1') {
  const N = {
    1: ['Opening', 'A quiet start with a lot of white and one strong photo in black, white and grey, because you like the grey accents.'],
    2: ['Who you are', 'Large words like a magazine page. The text is based on the About page of your old site.'],
    3: ['How you think', 'Your old site says simple, powerful and timeless. Here each word is shown with one of your own rooms. It starts on a detail and moves back to the whole room.'],
    4: ['The person', 'People choose a designer they feel they know. Please send one portrait and a few lines about you. Visitors do not see this part until it is ready.'],
    5: ['Places', 'The cities show real work, and the last line invites the visitor to add their own. Please check that the cities are correct.']
  };
  $('.who').hidden = false;
  $$('[data-note]').forEach(x => { const n = N[x.dataset.note], d = document.createElement('aside'); d.className = 'why'; d.innerHTML = `<b>${n[0]}</b>${n[1]}${x.dataset.note === '1' ? ' <a href="./">See it without notes</a>' : ''}`; $('.wrap', x).prepend(d); });
}
})();
