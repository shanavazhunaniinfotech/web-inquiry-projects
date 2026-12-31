/* Used by the Projects page and by every single project page */
(() => {
const { $, $$, calm, byId, saved, changed, render } = window.ES;

/* ---- Projects page: the photo follows the category you point at, and the bar shows where you are ---- */
const frames = $$('#peek img'), bar = $$('#cats a'), cats = bar.map(a => $(a.hash));
$$('#toc a').forEach(a => ['pointerenter', 'focus'].forEach(ev => a.addEventListener(ev, () => frames.forEach(f => f.classList.toggle('on', f.dataset.for === a.dataset.peek)))));
if (bar.length) {
  let tick = 0; const nav = $('#cats'), toc = $('#toc'), mark = () => { tick = 0; nav.classList.toggle('show', toc.getBoundingClientRect().bottom < 150); const line = innerHeight * .4; bar.forEach((a, i) => { const r = cats[i].getBoundingClientRect(), on = r.top <= line && r.bottom > line; a.classList.toggle('on', on); a.toggleAttribute('aria-current', on); }); };
  addEventListener('scroll', () => { tick = tick || requestAnimationFrame(mark); }, { passive: true }); mark();
}

/* ---- Photos open up as they arrive, and the main photo grows into its project page ---- */
if (!calm) {
  document.documentElement.classList.add('anim');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.pic').forEach(p => p.closest('.shot') ? p.classList.add('in') : io.observe(p));
  $$('.pr a, .after a').forEach(a => a.addEventListener('click', () => {
    $$('.pic').forEach(p => { p.style.viewTransitionName = 'none'; });
    const photo = $('.pic.a', a.closest('.pr') || a) || $('.pic', a); if (photo) photo.style.viewTransitionName = 'shot';
  }));
}

/* ---- Sketches: drag to turn the drawing into the finished room ---- */
const cmp = $('#cmp');
if (cmp) {
  const rng = $('#rng'), [draw, fin] = $$('img', cmp), tabs = $$('.sktabs button'); let raf = 0, touched = false;
  const set = v => { rng.value = v; cmp.style.setProperty('--x', v + '%'); rng.setAttribute('aria-valuetext', `${Math.round(v)} percent finished`); };
  const slide = to => { cancelAnimationFrame(raf); if (calm) return set(to); const t0 = performance.now(), f = t => { const k = Math.min(1, (t - t0) / 1100); set(to * k * k * (3 - 2 * k)); if (k < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
  rng.addEventListener('input', () => { touched = true; cancelAnimationFrame(raf); set(+rng.value); }); set(calm ? 50 : 0);
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); if (!touched) slide(50); } }, { threshold: .45 }).observe(cmp);
  tabs.forEach(b => b.onclick = async () => {
    tabs.forEach(t => t.setAttribute('aria-pressed', t === b)); touched = true; cancelAnimationFrame(raf); set(0);
    draw.src = b.dataset.sk; fin.src = b.dataset.fin; const room = b.textContent.toLowerCase(); draw.alt = `Drawing of the room: ${room}`; fin.alt = `The finished room: ${room}`;
    await Promise.allSettled([draw.decode(), fin.decode()]); if (b.getAttribute('aria-pressed') === 'true') slide(50);
  });
}

/* ---- Last section of the Projects page: names the projects the visitor saved ---- */
if ($('#nT')) {
  const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`, T = $('#nT').textContent, C = $('#nP').textContent;
  changed.push(() => {
    $('#nT').textContent = saved.length ? 'Shall we start yours?' : T;
    $('#nP').textContent = saved.length ? `You saved ${list(saved.map(i => byId[i].name))}. Tell us about your space and we'll see what you like before we speak.` : C;
  });
  render();
}

/* ---- Layout notes for the client: add ?notes=1 to the link ---- */
if (new URLSearchParams(location.search).get('notes') === '1') {
  document.body.classList.add('notes');
  const N = $('#toc') ? {
    1: ['Contents', 'Your four categories in one look. The photo changes with each one, and one click takes people straight there.'],
    2: ['Categories', 'Homes come first because they are your main work. The bar stays at the top, so people can always change category. The grey boxes show where your next projects go, so each category can have up to three. Visitors do not see the grey boxes.'],
    3: ['Next step', 'After the last project, people know what they like. This is the best moment to ask for the enquiry, and it names the projects they saved.']
  } : {
    1: ['Project details', 'Name, type and location come first, so people understand the project in a few seconds.'],
    2: ['Photos', 'Large photos in changing sizes, like a magazine story. Every photo opens full screen.'],
    3: ['Sketches', 'This shows how you think, not only the result. These are samples made from the photos. Please send your own drawings.'],
    5: ['Sketch', 'Your own drawing next to the finished piece. If you send drawings for the other projects, they can look like this too.'],
    4: ['Next step', 'The question matches the project they just saw, and the form already knows the type. The next project is just below, so nobody reaches a dead end.']
  };
  $$('[data-note]').forEach(x => { const n = N[x.dataset.note], d = document.createElement('aside'); d.className = 'why'; d.innerHTML = `<b>${n[0]}</b>${n[1]}${x.dataset.note === '1' ? ' <a href="./">See it without notes</a>' : ''}`; ($('.ch', x) || (x.classList.contains('list') ? x : $('.wrap', x))).prepend(d); });
}
})();
