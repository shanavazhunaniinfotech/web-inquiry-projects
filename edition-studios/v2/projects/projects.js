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

/* ---- Projects page: the same movement as the home page ---- */
const top0 = $('#open0');
if (top0) {
  const photo = $('img', top0), copy = $('.intro0', top0), pj = $$('.pj'), tabs = $$('#tabs button'), sp = $('.sp'), spi = $('.sp img');
  const homes = wall($('#homes'), pj, (x, dist, at, W) => tabs.forEach((t, i) => { const a = i ? at[i] - W * .35 : 0, b = i < pj.length - 1 ? at[i + 1] - W * .35 : dist; t.style.setProperty('--p', clamp((x - a) / (b - a))); t.classList.toggle('on', x >= a && x < b || (i === pj.length - 1 && x >= b)); }));
  const paint = () => {
    const y = scrollY, h = top0.offsetHeight, H = innerHeight; document.body.classList.toggle('solid', y > h - $('.top').offsetHeight * 2);
    if (!calm && y < h) { photo.style.transform = `scale(${1 + y / h * .22})`; copy.style.opacity = 1 - clamp(y / h / .6); }
    homes.paint(); const r = sp.getBoundingClientRect(); if (!calm && r.bottom > 0 && r.top < H) spi.style.transform = `translateY(${-clamp((H - r.top) / (H + r.height)) * 15}%)`;
  };
  tabs.forEach((t, i) => { t.onclick = () => homes.go(i); });
  // phones: the project name sits above its own row of photos
  pj.forEach(p => { const c = $('.cap', p).cloneNode(true); c.className = 'capm'; const d = document.createElement('div'); d.append($('h3', c), $('p', c)); c.prepend(d); p.before(c); });
  follow(() => { homes.size(); paint(); }, paint);
  const duo = $('.duo'); if (!calm) { duo.classList.add('wait'); new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); duo.classList.remove('wait'); } }, { threshold: .15 }).observe(duo); }
  // the last project you save goes in the frame
  changed.push(() => {
    const last = byId[saved[saved.length - 1]], ph = last && (last.photos.find(p => p[3] > p[2]) || last.photos[0]), src = pic(ph ? ph[0] : 'corson-1', ''), c = $('#cImg');
    if (!c.src.endsWith(src.split('/').pop())) { c.src = src; c.classList.remove('sw'); void c.offsetWidth; c.classList.add('sw'); }
    $('#cSee').textContent = saved.length ? `Inspired by ${saved.map(i => byId[i].name).join(', ')}` : 'Save a project and it goes in this frame';
  });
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
  $$('.pj a, .duo a, .bars a, .resorts a, .nx').forEach(a => a.addEventListener('click', () => {
    $$('.shot .ph').forEach(p => { p.style.viewTransitionName = 'none'; });
    const photo = a.matches('.ph,.sp') ? a : $('.ph,.sp', a.closest('.pj,.duo,.bars,.resorts') || a); if (photo) photo.style.viewTransitionName = 'shot';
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
  const N = top0 ? {
    1: ['Opening', 'One large photo with the page name in the centre, like the home page. The four categories are one click away.'],
    2: ['Homes', 'The same walk along the wall as on the home page. Private Residence No. 03 is Hyde Park Square from your current website.'],
    3: ['Restaurants', 'Two tall photos beside the text, like the sketch section on the home page.'],
    4: ['Bars', 'One large photo and one small photo, with the same shadow as the gallery.'],
    5: ['Resorts', 'A full width photo with the name on it, like the studio section on the home page.'],
    6: ['Next step', 'The last project people save goes in the frame. This is the best moment to ask for the enquiry.']
  } : {
    1: ['Project details', 'Name, type and location sit beside the first photo, so people understand the project in a few seconds.'],
    2: ['Photos', 'The same gallery wall as the home page. Scroll or use the arrows to walk along the photos. Every photo opens full screen.'],
    3: ['Sketches', 'This shows how you think, not only the result. These are samples made from the photos. Please send your own drawings.'],
    5: ['Sketch', 'Your own drawing next to the finished piece. If you send drawings for the other projects, they can look like this too.'],
    4: ['Next step', 'The question matches the project they just saw, and the form already knows the type. The next project is just beside it, so nobody reaches a dead end.']
  };
  $$('[data-note]').forEach(x => { const n = N[x.dataset.note], d = document.createElement('aside'); d.className = 'why'; d.innerHTML = `<b>${n[0]}</b>${n[1]}${x.dataset.note === '1' ? ' <a href="./">See it without notes</a>' : ''}`; ($('.intro0,.ghd,.pt,.skt,.ns,.bt,.kt,.wrap,.st', x)).prepend(d); });
}
})();
