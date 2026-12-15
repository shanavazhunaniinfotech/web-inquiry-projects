/* VPmodels — after launch preview */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Clock follows the scene in view */
  const clock = $('#liveClock');
  const fl = $('.clock').cloneNode(true); fl.classList.add('clock--float'); fl.removeAttribute('id'); $('span:nth-child(2)', fl).removeAttribute('id');
  document.body.appendChild(fl);
  const flT = $('span:nth-child(2)', fl);
  const setClock = t => { clock.textContent = t; if (flT.textContent !== t) { flT.textContent = t; fl.classList.remove('tick'); void fl.offsetWidth; fl.classList.add('tick'); } };
  const day = $('.day');
  new IntersectionObserver(([en]) => fl.classList.toggle('is-on', en.isIntersecting), { rootMargin: '-30% 0px -30% 0px' }).observe(day);

  /* WordPress form: type, then publish */
  let wpPlayed = false;
  const typeInto = (el, text) => new Promise(res => {
    if (reduce) { el.textContent = text; return res(); }
    el.classList.add('is-typing'); let i = 0;
    const tick = () => { el.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(tick, 45 + Math.random() * 40); else { el.classList.remove('is-typing'); setTimeout(res, 180); } };
    tick();
  });
  const playWp = async () => {
    if (wpPlayed) return; wpPlayed = true;
    for (const f of $$('#wp .fill')) await typeInto(f, f.dataset.type);
    const pub = $('#pubBtn'); pub.classList.add('is-ready');
    await new Promise(r => setTimeout(r, reduce ? 0 : 1300));
    pub.classList.remove('is-ready'); pub.classList.add('is-done'); pub.textContent = 'Published ✓';
    $('#liveCard').classList.add('is-on');
  };

  /* Counters */
  const count = el => {
    const end = +el.dataset.count, t0 = performance.now(), dur = 1500;
    const step = t => { const p = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 4))); el.textContent = v.toLocaleString('en-US'); if (p < 1) requestAnimationFrame(step); };
    reduce ? (el.textContent = end.toLocaleString('en-US')) : requestAnimationFrame(step);
  };

  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const s = en.target;
    if (!s.classList.contains('is-in')) {
      s.classList.add('is-in');
      if (s.querySelector('#wp')) setTimeout(playWp, 600);
      $$('[data-count]', s).forEach(count);
    }
  }), { threshold: .3 });
  $$('.scene').forEach(s => io.observe(s));

  const clockIo = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) setClock(en.target.dataset.time); }), { rootMargin: '-45% 0px -45% 0px' });
  $$('.scene').forEach(s => clockIo.observe(s));
})();
