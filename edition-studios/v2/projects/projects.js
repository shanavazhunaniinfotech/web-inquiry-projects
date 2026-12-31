/* Used by the Projects page and by every single project page */
(() => {
const { $, $$, calm, byId, saved, changed, render, pic } = window.ES;

/* ---- Gallery wall: scrolling down walks along the photos. On phones the photos simply follow each other ---- */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = calm ? 'instant' : 'smooth';
function wall(gal, items, moved) {
  const walk = $('#walk'), viewEl = $('#view'), bar = () => $('.top').offsetHeight; let W, dist = 0, at = [];
  const top = () => gal.getBoundingClientRect().top + scrollY - bar();
  const size = () => { W = document.documentElement.clientWidth; if (W <= 900) { gal.style.height = ''; walk.style.transform = ''; dist = 0; } else { dist = Math.max(0, walk.scrollWidth - W); gal.style.height = dist + innerHeight - bar() + 'px'; at = items.map(p => p.offsetLeft - W * .09); } paint(); };
  const paint = () => { if (!dist) return; const x = clamp(scrollY - top(), 0, dist); walk.style.transform = `translate3d(${-x}px,0,0)`; moved(x, dist, at, W); };
  const go = i => scrollTo({ top: top() + (i > 0 ? Math.min(at[i], dist) : 0), behavior: smooth });
  viewEl.addEventListener('scroll', () => { if (dist) viewEl.scrollLeft = 0; });
  walk.addEventListener('focusin', e => { if (!dist || !e.target.matches(':focus-visible')) return; viewEl.scrollLeft = 0; paint(); const r = e.target.getBoundingClientRect(); if (r.left < 40 || r.right > W - 40) scrollTo({ top: top() + clamp(r.left + clamp(scrollY - top(), 0, dist) - W * .15, 0, dist), behavior: 'instant' }); paint(); });
  return { size, paint, go };
}
// runs on scroll and resize, and lands links like projects/#bars after the gallery got its height
function follow(size, paint) {
  let tick = 0, moved = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(n => addEventListener(n, () => { moved = true; }, { once: true, passive: true }));
  const land = () => { size(); const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (el && !moved) el.scrollIntoView({ behavior: 'instant' }); };
  addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; paint(); }); }, { passive: true });
  addEventListener('resize', size); addEventListener('load', land); document.fonts && document.fonts.ready.then(land); size();
}

/* ---- Projects page ---- */
const top0 = $('#open0');
if (top0) {
  // Opening: point at a name to see its photo. Until then the photos change once by themselves
  const rows = $$('.toc0 li'), shots = $$('.bp>*'); let now0 = 0, timer = 0;
  const pick0 = i => { now0 = i; [rows, shots].forEach(a => a.forEach((e, k) => e.classList.toggle('on', k === i))); };
  const stop = () => clearInterval(timer);
  // the other photos load quietly after the page, so they are ready when you point at a name
  const ready = () => $$('.bp img').forEach(i => { i.loading = 'eager'; });
  if (document.readyState === 'complete') ready(); else addEventListener('load', ready);
  rows.forEach((r, i) => { r.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { stop(); pick0(i); } }); r.addEventListener('focusin', () => { stop(); pick0(i); }); });
  if (!calm) timer = setInterval(() => { pick0((now0 + 1) % rows.length); if (!now0) stop(); }, 2800);

  // Homes: the place of the mouse on the photo decides which room you see. On phones you swipe
  const small = matchMedia('(max-width:900px)');
  $$('.flip').forEach(f => {
    const strip = $('.fs', f), im = $$('img', f), bar = document.createElement('i'); let at = 0; bar.className = 'bar0'; f.append(bar); f.style.setProperty('--n', im.length);
    const show = i => { at = Math.min(im.length - 1, Math.max(0, i)); f.style.setProperty('--at', at); im.forEach((e, k) => e.classList.toggle('on', k === at)); };
    show(0); f.classList.add('js');
    f.addEventListener('pointermove', e => { if (small.matches || e.pointerType !== 'mouse') return; const r = f.getBoundingClientRect(), i = Math.floor((e.clientX - r.left) / r.width * im.length); if (i !== at) show(i); });
    f.addEventListener('pointerleave', () => { if (!small.matches) show(0); });
    strip.addEventListener('scroll', () => { if (small.matches) show(Math.round(strip.scrollLeft / strip.clientWidth)); }, { passive: true });
    small.addEventListener('change', () => { strip.scrollLeft = 0; show(0); });
  });

  const sp = $('.sp'), spi = $('.sp img');
  const paint = () => { const H = innerHeight, r = sp.getBoundingClientRect(); if (!calm && r.bottom > 0 && r.top < H) spi.style.transform = `translateY(${-clamp((H - r.top) / (H + r.height)) * 15}%)`; };
  follow(paint, paint);
  const duo = $('.duo'); if (!calm) { duo.classList.add('wait'); new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); duo.classList.remove('wait'); } }, { threshold: .15 }).observe(duo); }

  // Last section: the photos move slowly by themselves. On phones, and with less motion, you swipe
  const band = $('#band'), hold = $('#hold');
  if (!calm) {
    const twin = $('ul', band).cloneNode(true); twin.setAttribute('aria-hidden', 'true'); $$('button', twin).forEach(b => { b.tabIndex = -1; }); band.append(twin);
    const mode = () => { const run = !small.matches && !band.dataset.still; twin.hidden = !run; hold.hidden = !run; band.classList.toggle('run', run); if (run) band.scrollLeft = 0; };
    small.addEventListener('change', mode); mode();
    hold.onclick = () => { const on = band.classList.toggle('held'); hold.classList.toggle('on', on); $('span', hold).textContent = on ? 'Play' : 'Pause'; };
    // with the keyboard the line stands still, so the focus is always in view
    band.addEventListener('focusin', e => { if (!e.target.matches(':focus-visible')) return; if (!band.dataset.still) { band.dataset.still = '1'; mode(); } e.target.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' }); });
  }
}

/* ---- Single project page: the photo wall with its line and arrows ---- */
const pd = $('.pd');
if (pd) {
  const cols = $$('.col'), line = $('#line'), [back, on] = $$('.ar'); let now = 0, between = false;
  const photos = wall($('#photos'), cols, (x, dist, at) => { line.style.transform = `scaleX(${x / dist})`; now = Math.max(0, at.filter(a => a <= x + 4).length - 1); between = now > 0 && x > at[now] + 4; back.setAttribute('aria-disabled', x < 2); on.setAttribute('aria-disabled', x > dist - 2); });
  [back, on].forEach(b => { b.onclick = () => photos.go(clamp(b === on ? now + 1 : between ? now : now - 1, 0, cols.length - 1)); });
  follow(photos.size, photos.paint);
}

/* ---- Photos and text arrive softly, and the photo you click grows into its project page ---- */
if (!calm) {
  document.documentElement.classList.add('anim');
  if (pd) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' }); $$('.col .ph, .skt, .sketches .cmp, .sketches figure, .ns, .nx').forEach(e => { e.classList.add('rv'); io.observe(e); }); }
  $$('.flip, .hm h3 a, .hm .lk[href$="/"], .duo a, .bars a, .resorts a, .nx').forEach(a => a.addEventListener('click', () => {
    $$('.shot .ph').forEach(p => { p.style.viewTransitionName = 'none'; });
    const photo = a.matches('.ph,.sp,.flip') ? a : $('.ph,.sp,.flip', a.closest('.hm,.duo,.bars,.resorts') || a); if (photo) photo.style.viewTransitionName = 'shot';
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
    $('#nP').textContent = saved.length ? `You saved ${list(saved.map(i => byId[i].name))}. Tell us about your space and we will see what you like before we speak.` : C;
  });
  render();
}

/* ---- Layout notes for the client: add ?notes=1 to the link ---- */
if (new URLSearchParams(location.search).get('notes') === '1') {
  document.body.classList.add('notes');
  const N = top0 ? {
    1: ['Opening', 'A contents page, like in a magazine. Point at a project and its photo opens. The four categories are one click away.'],
    2: ['Homes', 'Three layouts for three homes. Move across a photo to see more rooms, or swipe on a phone.'],
    3: ['Restaurants', 'Two tall photos beside the text, like the sketch section on the home page.'],
    4: ['Bars', 'One large photo and one small photo, with the same shadow as the gallery.'],
    5: ['Resorts', 'A full width photo with the name on it, like the studio section on the home page.'],
    6: ['Next step', 'Your projects pass by slowly. Visitors press the photos they like, and these go with their enquiry.']
  } : {
    1: ['Project details', 'Name, type and location sit beside the first photo, so people understand the project in a few seconds.'],
    2: ['Photos', 'The same gallery wall as the home page. Scroll or use the arrows to walk along the photos. Every photo opens full screen.'],
    3: ['Sketches', 'This shows how you think, not only the result. These are samples made from the photos. Please send your own drawings.'],
    5: ['Sketch', 'Your own drawing next to the finished piece. If you send drawings for the other projects, they can look like this too.'],
    4: ['Next step', 'The question matches the project they just saw, and the form already knows the type. The next project is just beside it, so nobody reaches a dead end.']
  };
  $$('[data-note]').forEach(x => { const n = N[x.dataset.note], d = document.createElement('aside'); d.className = 'why'; d.innerHTML = `<b>${n[0]}</b>${n[1]}${x.dataset.note === '1' ? ' <a href="./">See it without notes</a>' : ''}`; ($('.n0', x) || $('.intro0,.ghd,.pt,.skt,.ns,.bt,.kt,.wrap,.st', x)).prepend(d); });
}
})();
