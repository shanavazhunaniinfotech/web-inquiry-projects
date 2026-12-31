(() => {
const { $, $$, calm, care, changed, render } = window.ES;
document.documentElement.classList.add('js');

/* ---- One room, six steps: the step in the middle of the screen decides how much of the room you see ---- */
const room = $('#room'), li = $$('#steps li'), bar = $$('.bar i'), stage = $('.stage'); let now = -1, tick = 0;
$('.work').classList.add('live');
function step() {
  tick = 0; const s = stage.getBoundingClientRect(), under = innerWidth <= 900, line = under ? s.bottom + (innerHeight - s.bottom) * .45 : innerHeight * .55;
  let at = 0; li.forEach((l, i) => { if (l.getBoundingClientRect().top <= line) at = i; }); if (at === now) return; now = at;
  room.setAttribute('class', 's' + (at + 1)); li.forEach((l, i) => l.classList.toggle('on', i === at)); bar.forEach((b, i) => b.classList.toggle('on', i <= at));
}
addEventListener('scroll', () => { tick = tick || requestAnimationFrame(step); }, { passive: true }); addEventListener('resize', step); step();

/* ---- Parts of the service: the same choices as in the side panel ---- */
const parts = $$('[data-care]');
const box = v => $$('#ad input').find(i => i.value === v);
parts.forEach(b => { b.onclick = () => box(b.dataset.care).click(); });
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
changed.push(() => {
  parts.forEach(b => b.setAttribute('aria-pressed', care.has(b.dataset.care))); const n = [...care].map(c => c.toLowerCase());
  $('#pGo').textContent = n.length ? 'Send with my enquiry' : 'Start an enquiry'; $('#pTx').textContent = n.length ? `Added: ${list(n)}.` : '';
});
render();

/* ---- Questions: open and close smoothly, one at a time ---- */
$$('.fq button').forEach(b => { b.onclick = () => { const on = b.getAttribute('aria-expanded') !== 'true'; $$('.fq').forEach(f => { const me = on && f.contains(b); f.classList.toggle('on', me); $('button', f).setAttribute('aria-expanded', me); }); }; });

/* ---- Last section: the four photos arrive one after the other ---- */
const go = $('.go');
if (!calm) { go.classList.add('wait'); new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); go.classList.remove('wait'); } }, { threshold: .1 }).observe(go); }

/* ---- Layout notes for the client: add ?notes=1 to the link ---- */
if (new URLSearchParams(location.search).get('notes') === '1') {
  const N = {
    1: ['Opening', 'One line says what you do. People who are ready can go straight to how you work or to the part they need.'],
    2: ['Spaces', 'Homes first, because they are your main work. The words sit over large photos, like Kinfolk. Each photo has its own enquiry button, and the form already knows the type.'],
    3: ['Six steps', 'Many people do not know what they pay an interior architect for. Here they watch one of your own rooms being made, and each step says what they get.'],
    4: ['Parts of the service', 'Some people need only drawings or only materials. They can add a part here, and it is sent with their enquiry.'],
    5: ['Questions', 'Six boxes instead of a long list. Press one and it turns black and shows the answer. Please check that the answers are right for your studio.'],
    6: ['Next step', 'The question is easy to answer. One click opens the enquiry with the first answer already filled in.']
  };
  $$('[data-note]').forEach(x => { const n = N[x.dataset.note], d = document.createElement('aside'); d.className = 'why'; d.innerHTML = `<b>${n[0]}</b>${n[1]}${x.dataset.note === '1' ? ' <a href="./">See it without notes</a>' : ''}`; (x.classList.contains('spaces') ? x : $('.wrap', x)).prepend(d); });
}
})();
