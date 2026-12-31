/* Used by the Projects page and by every single project page */
(() => {
const { $, $$, calm, byId, saved, changed, render } = window.ES;

/* ---- Projects page: choose a category. The choice is in the address (#homes), so other pages can link to it ---- */
const cards = $('#cards');
if (cards) {
  const all = $$('.card', cards), bar = $$('#cats a'), line = $('#line'), LINES = { all: line.textContent, homes: 'Homes that are calm to live in and easy to keep.', restaurants: 'Dining rooms that look their best when the lights go down.', bars: 'Bars that people remember and come back to.', resorts: 'Places by the water, made for slow days and long evenings.' };
  let now = 'all';
  const show = c => { now = c; let n = 0; all.forEach(k => { k.hidden = c !== 'all' && k.dataset.cat !== c; n += !k.hidden; }); cards.classList.toggle('solo', n === 1); cards.classList.toggle('odd', n > 1 && n % 2 === 1); bar.forEach(a => { if (a.hash === '#' + c) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); line.textContent = LINES[c]; };
  const pick = (move = true) => {
    const c = LINES[location.hash.slice(1)] ? location.hash.slice(1) : 'all'; if (c === now) return;
    if (!move || calm || !document.startViewTransition) return show(c);
    all.forEach((k, i) => { k.style.viewTransitionName = 'card' + i; });
    const v = document.startViewTransition(() => show(c)); [v.ready, v.updateCallbackDone].forEach(p => p.catch(() => {})); v.finished.catch(() => {}).then(() => all.forEach(k => { k.style.viewTransitionName = ''; }));
  };
  addEventListener('hashchange', () => pick()); pick(false);
}

/* ---- Photos open up as they arrive, and the main photo grows into its project page ---- */
if (!calm) {
  document.documentElement.classList.add('anim');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.pic').forEach(p => p.closest('.shot') ? p.classList.add('in') : io.observe(p));
  $$('.card a, .after a').forEach(a => a.addEventListener('click', () => {
    $$('.pic').forEach(p => { p.style.viewTransitionName = 'none'; });
    const photo = $('.pic', a.closest('.card') || a); if (photo) photo.style.viewTransitionName = 'shot';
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
  const N = cards ? {
    1: ['Categories', 'Your four categories in one short line. One click shows only that category, and the number tells how many projects are inside.'],
    2: ['Projects', 'Every project has the same size, so the page feels calm and is quick to look through. Point at a photo to see a second one. Private Residence No. 03 is Hyde Park Square. It needs your own photos.'],
    3: ['Next step', 'People have just seen what they like. This is the best moment to ask for the enquiry, and it names the projects they saved.']
  } : {
    1: ['Project details', 'Name, type and location come first, so people understand the project in a few seconds.'],
    2: ['Photos', 'Large photos in changing sizes, like a magazine story. Every photo opens full screen.'],
    3: ['Sketches', 'This shows how you think, not only the result. These are samples made from the photos. Please send your own drawings.'],
    5: ['Sketch', 'Your own drawing next to the finished piece. If you send drawings for the other projects, they can look like this too.'],
    4: ['Next step', 'The question matches the project they just saw, and the form already knows the type. The next project is just below, so nobody reaches a dead end.']
  };
  $$('[data-note]').forEach(x => { const n = N[x.dataset.note], d = document.createElement('aside'); d.className = 'why'; d.innerHTML = `<b>${n[0]}</b>${n[1]}${x.dataset.note === '1' ? ' <a href="./">See it without notes</a>' : ''}`; $('.wrap', x).prepend(d); });
}
})();
