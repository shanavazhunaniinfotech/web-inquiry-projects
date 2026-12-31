(() => {
const { $, $$, calm, byId, saved, changed, render } = window.ES;

/* ---- Contents: the photo follows the name you point at ---- */
const frames = $$('#peek img');
const peek = id => frames.forEach(f => f.classList.toggle('on', f.dataset.for === id));
$$('#toc a').forEach(a => ['pointerenter', 'focus'].forEach(ev => a.addEventListener(ev, () => peek(a.dataset.peek))));

/* ---- Photos open up as they arrive ---- */
if (!calm) {
  document.documentElement.classList.add('anim');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.pic').forEach(p => io.observe(p));
}

/* ---- Last section: names the projects the visitor saved ---- */
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const T = $('#nT').textContent, C = $('#nP').textContent;
changed.push(() => {
  $('#nT').textContent = saved.length ? 'Shall we start yours?' : T;
  $('#nP').textContent = saved.length ? `You saved ${list(saved.map(i => byId[i].name))}. Tell us about your space and we'll see what you like before we speak.` : C;
});
render();

/* ---- Layout notes for the client: add ?notes=1 to the link ---- */
if (new URLSearchParams(location.search).get('notes') === '1') {
  const N = {
    1: ['Contents', 'Like the contents page of a magazine. All your projects can be seen in one look, and the photo changes with each name. One click takes people to the project they want.'],
    2: ['Projects', 'Each project has its own layout, so it feels like turning pages. Every photo opens the full set, and every project can be saved.'],
    3: ['Next step', 'After the last project, people know what they like. This is the best moment to ask for the enquiry, and it names the projects they saved.']
  };
  $$('[data-note]').forEach(x => { const n = N[x.dataset.note], d = document.createElement('aside'); d.className = 'why'; d.innerHTML = `<b>${n[0]}</b>${n[1]}${x.dataset.note === '1' ? ' <a href="./">See it without notes</a>' : ''}`; ($('.ch', x) || (x.dataset.note === '2' ? x : $('.wrap', x))).prepend(d); });
}
})();
