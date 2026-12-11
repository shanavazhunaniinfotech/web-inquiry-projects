/* A Breath of Fresh Air · Concept B (light)
   Same live data as Concept A: episodes from the podcast RSS feed (../assets/data.js),
   videos from the YouTube channel feed (../assets/yt.js). */
(() => {
  const EPS = window.ABOFA_EPISODES || [];
  const RADIO = window.ABOFA_RADIO || [];
  const YT = window.ABOFA_YT || [];
  const TR = window.ABOFA_TRANSCRIPT || { ep: 1, lines: [] };
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const tidy = t => t.replace(/\s+/g, ' ').trim();
  const fmtDate = d => new Date(d + 'T12:00:00').toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' });
  const rx = q => new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
  const audio = $('#audio'), player = $('#player');
  let current = -1, lenis = null;
  const LABEL_COLOURS = ['#ff5b1f', '#ff3d8b', '#ffc21a', '#4a1d5e', '#bfe3cf'];

  $('#yr').textContent = new Date().getFullYear();

  /* ---------- counts ---------- */
  const stations = new Set();
  RADIO.forEach(d => d.st.forEach(s => stations.add(s[1].toLowerCase().replace(/[^a-z0-9]/g, ''))));
  const stN = stations.size || 70;
  $('#epCount').textContent = EPS.length; $('#stCount').textContent = stN;
  $('#issue').textContent = EPS.length; $('#reqNo').textContent = EPS.length + 1;
  $$('[data-count="268"]').forEach(el => { el.dataset.count = EPS.length; el.textContent = EPS.length; });
  $$('.stc').forEach(el => { el.dataset.count = stN; el.textContent = stN + '+'; });
  $('#faces').innerHTML = EPS.slice(1, 6).map(e => `<img src="../${e.i}" alt="" width="42" height="42">`).join('');

  /* ---------- latest ---------- */
  const L = EPS[0];
  if (L) {
    $('#casTitle').textContent = tidy(L.t); $('#casDate').textContent = fmtDate(L.d);
    $('#fImg').src = '../' + L.i; $('#fImg').alt = tidy(L.t); $('#voImg').src = '../' + L.i;
    $('#fMeta').textContent = `Episode ${EPS.length} · ${fmtDate(L.d)} · ${L.m} min`;
    $('#fTitle').textContent = tidy(L.t); $('#fSum').textContent = L.x; $('#fMins').textContent = L.m;
    if (L.tr) $('#fTr').href = L.tr; else $('#fTr').remove();
  }
  const words = s => new Set(s.toLowerCase().replace(/[^a-z ]/g, ' ').split(' ').filter(w => w.length > 3));
  const matchYT = ep => { const w = words(ep.t); let best = null, sc = 0; YT.forEach(v => { const s = [...words(v.t)].filter(x => w.has(x)).length; if (s > sc) { sc = s; best = v; } }); return sc >= 2 ? best : null; };
  const fv = L && matchYT(L);
  if (fv) $('#fWatch').addEventListener('click', () => openVideo(fv.id)); else $('#fWatch').remove();

  $('#tracklist').innerHTML = EPS.slice(1, 5).map((e, k) => `<li><span><b>${esc(tidy(e.t))}</b><small>${fmtDate(e.d)} · ${e.m} min${e.tr ? ' · transcript' : ''}</small></span><button class="tl-play" data-play="${k + 1}" aria-label="Play ${esc(tidy(e.t))}">▶</button></li>`).join('');

  /* ---------- band ---------- */
  const names = [];
  EPS.slice(0, 60).forEach(e => {
    let n = tidy(e.t).split(/[:|–-]/)[0].replace(/^(Remembering|Aussie Rockstar|The Late|A Conversation With)\s+/i, '').trim();
    if (n.length > 3 && n.length < 30 && !/^(the|how|why|from|what|when|it|so)\b/i.test(n)) names.push(n.replace(/\b([A-Z])([A-Z]+)\b/g, (m, a, b) => a + b.toLowerCase()));
  });
  const uniq = [...new Set(names)].slice(0, 24);
  $('#band').innerHTML = [...uniq, ...uniq].map(n => `<span>${esc(n)}</span>`).join('');

  /* ---------- polaroid board ---------- */
  const board = $('#board');
  const pick = EPS.filter(e => e.i).slice(5, 19);
  const cols = 7;
  board.innerHTML = pick.map((e, k) => {
    const name = tidy(e.t).split(/[:|–]/)[0].slice(0, 40);
    const c = k % cols, r = Math.floor(k / cols);
    const left = 2 + c * (96 / cols) + ((k * 37) % 5) - 2;
    const top = 4 + r * 46 + ((k * 53) % 9);
    const rot = ((k * 47) % 17) - 8;
    return `<figure class="pola" style="left:${left}%;top:${top}%;--r:${rot}deg;transform:rotate(${rot}deg)"><span class="pin"></span><img src="../${e.i}" alt="" loading="lazy" width="180" height="180"><figcaption>${esc(name)}</figcaption><button data-play="${EPS.indexOf(e)}" aria-label="Play ${esc(tidy(e.t))}">▶</button></figure>`;
  }).join('');

  /* ---------- crate ---------- */
  const card = (e, i, q) => {
    const hl = s => q ? esc(s).replace(rx(q), '<mark>$1</mark>') : esc(s);
    const tr = e.tr ? (i === TR.ep ? `<button data-transcript>Transcript</button>` : `<a href="${e.tr}" target="_blank" rel="noopener">Transcript ↗</a>`) : '';
    return `<article class="rec" style="--c:${LABEL_COLOURS[i % LABEL_COLOURS.length]}">
      <div class="rec-art"><span class="rec-disc" aria-hidden="true"></span><div class="rec-sleeve"><img src="../${e.i}" alt="" loading="lazy" width="320" height="320"></div>
        <button class="rec-play" data-play="${i}" aria-label="Play ${esc(tidy(e.t))}">▶</button></div>
      <div class="rec-body"><span class="rec-date">${fmtDate(e.d)} · ${e.m} min</span>
        <h3 class="rec-title">${hl(tidy(e.t))}</h3><p class="rec-x">${hl(e.x)}</p>
        <div class="rec-links"><button data-play="${i}">Listen</button>${tr}</div></div></article>`;
  };
  const years = ['All', ...new Set(EPS.map(e => e.d.slice(0, 4)))];
  let year = 'All', query = '', shown = 12;
  $('#years').innerHTML = years.map(y => `<button class="tab" aria-pressed="${y === 'All'}" data-year="${y}">${y === 'All' ? 'All episodes' : y}</button>`).join('');
  const list = () => { const q = query.toLowerCase(); return EPS.map((e, i) => [e, i]).filter(([e]) => (year === 'All' || e.d.startsWith(year)) && (!q || (e.t + ' ' + e.x).toLowerCase().includes(q))); };
  const render = () => {
    const l = list();
    $('#epGrid').innerHTML = l.length ? l.slice(0, shown).map(([e, i]) => card(e, i, query)).join('') : `<p class="empty">No episodes match “${esc(query)}” yet. <a class="arrow" href="#request">Ask Sandy to book them</a></p>`;
    $('#aCount').textContent = `Showing ${Math.min(shown, l.length)} of ${l.length} record${l.length === 1 ? '' : 's'}${query ? ` for “${query}”` : ''}`;
    $('#more').hidden = shown >= l.length; sync();
  };
  $('#years').addEventListener('click', ev => { const b = ev.target.closest('.tab'); if (!b) return; year = b.dataset.year; shown = 12; $$('.tab').forEach(t => t.setAttribute('aria-pressed', t === b)); render(); });
  let qt; $('#q').addEventListener('input', ev => { clearTimeout(qt); qt = setTimeout(() => { query = ev.target.value.trim(); shown = 12; render(); }, 160); });
  $('#more').addEventListener('click', () => { shown += 12; render(); });

  /* ---------- player ---------- */
  const t2s = t => { const p = t.split(':').map(Number); return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1]; };
  const s2t = s => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
  function sync() {
    const on = !audio.paused;
    $$('.rec-play,.tl-play,.cas-play,.pola button').forEach(b => { const me = +b.dataset.play === current && on; b.textContent = me ? '❚❚' : '▶'; b.classList.toggle('is-on', me); });
    document.body.classList.toggle('playing', on); player.classList.toggle('paused', !on);
  }
  function play(i, at) {
    const e = EPS[i]; if (!e || !e.a) return;
    if (i === current) { if (at != null) audio.currentTime = at; else audio.paused ? audio.play() : audio.pause(); if (at != null && audio.paused) audio.play(); return; }
    current = i; audio.src = e.a; audio.preload = 'metadata';
    $('#pArt').src = '../' + e.i; $('#pTitle').textContent = tidy(e.t);
    player.hidden = false; document.body.classList.add('has-player');
    if (at) audio.addEventListener('loadedmetadata', () => { audio.currentTime = at; }, { once: true });
    audio.play().catch(() => {});
    if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: tidy(e.t), artist: 'Sandy Kaye', album: 'A Breath of Fresh Air', artwork: [{ src: new URL('../' + e.i, location.href).href, sizes: '640x640', type: 'image/webp' }] });
    if (window.gsap && !reduce) gsap.fromTo(player, { y: 120, rotate: -3 }, { y: 0, rotate: 0, duration: .8, ease: 'back.out(1.6)' });
  }
  let dragMoved = false;
  document.addEventListener('click', ev => { const b = ev.target.closest('[data-play]'); if (!b || dragMoved) return; ev.preventDefault(); play(+b.dataset.play); });
  ['play', 'pause', 'ended'].forEach(t => audio.addEventListener(t, sync));
  $('#pToggle').addEventListener('click', () => audio.paused ? audio.play() : audio.pause());
  $('#pBack').addEventListener('click', () => audio.currentTime -= 15);
  $('#pFwd').addEventListener('click', () => audio.currentTime += 30);
  const rates = [1, 1.25, 1.5, 2, .75]; let ri = 0;
  $('#pRate').addEventListener('click', ev => { ri = (ri + 1) % rates.length; audio.playbackRate = rates[ri]; ev.currentTarget.textContent = rates[ri] + '×'; });
  $('#pClose').addEventListener('click', () => { audio.pause(); player.hidden = true; document.body.classList.remove('has-player'); });
  const seek = $('#pSeek'); let dragging = false;
  seek.addEventListener('input', () => { dragging = true; $('#pCur').textContent = s2t(seek.value / 1000 * audio.duration); });
  seek.addEventListener('change', () => { audio.currentTime = seek.value / 1000 * audio.duration; dragging = false; });
  audio.addEventListener('timeupdate', () => {
    if (!dragging && audio.duration) seek.value = audio.currentTime / audio.duration * 1000;
    $('#pCur').textContent = s2t(audio.currentTime); $('#pDur').textContent = s2t(audio.duration);
    if (current === TR.ep) follow(audio.currentTime);
  });
  render();

  /* ---------- drawers ---------- */
  const scrim = $('#scrim'); let lastFocus;
  const openDrawer = id => { lastFocus = document.activeElement; $$('.drawer.open').forEach(d => d.classList.remove('open')); const d = $('#' + id); d.classList.add('open'); d.setAttribute('aria-hidden', 'false'); scrim.classList.add('on'); lenis && lenis.stop(); document.documentElement.style.overflow = 'hidden'; setTimeout(() => $('.dr-x', d).focus(), 60); };
  const closeDrawer = d => { d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); scrim.classList.remove('on'); lenis && lenis.start(); document.documentElement.style.overflow = ''; lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }); };
  document.addEventListener('click', ev => {
    const o = ev.target.closest('[data-open]'); if (o) { ev.preventDefault(); closeMenu(); openDrawer(o.dataset.open); }
    const c = ev.target.closest('[data-close]'); if (c) { const d = c.closest('.drawer'); d && closeDrawer(d); }
    const t = ev.target.closest('[data-transcript]'); if (t) { ev.preventDefault(); openDrawer('tr'); }
  });
  scrim.addEventListener('click', () => $$('.drawer.open').forEach(closeDrawer));
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape') { $$('.drawer.open').forEach(closeDrawer); closeVideo(); closeMenu(); } });
  $('#rssCopy').addEventListener('click', () => { navigator.clipboard && navigator.clipboard.writeText('https://anchor.fm/s/9000f484/podcast/rss'); $('#rssMsg').textContent = 'Copied ✓'; setTimeout(() => $('#rssMsg').textContent = 'Copy', 2200); });

  /* ---------- transcript ---------- */
  const trEp = EPS[TR.ep];
  if (trEp) {
    $('#trTitle').textContent = tidy(trEp.t); $('#trFull').href = trEp.tr || '#';
    $('#trBody').innerHTML = TR.lines.map(([t, s]) => `<p data-t="${t2s(t)}"><time>${t}</time>${esc(s)}</p>`).join('');
  }
  $('#trBody').addEventListener('click', ev => { const p = ev.target.closest('p'); if (p) play(TR.ep, +p.dataset.t); });
  $('#trPlay').addEventListener('click', () => play(TR.ep));
  $('#trQ').addEventListener('input', ev => {
    const q = ev.target.value.trim(); let n = 0;
    $$('#trBody p').forEach(p => {
      const raw = p.textContent.replace(/^\d+:\d+/, ''); const hit = !q || raw.toLowerCase().includes(q.toLowerCase());
      p.classList.toggle('hide', !hit); if (hit && q) n++;
      p.innerHTML = $('time', p).outerHTML + (q && hit ? esc(raw).replace(rx(q), '<mark>$1</mark>') : esc(raw));
    });
    $('#trHits').textContent = q ? `${n} moment${n === 1 ? '' : 's'} mention “${q}”` : '';
  });
  let lastCur = null;
  function follow(t) {
    let cur = null; for (const p of $$('#trBody p')) { if (+p.dataset.t <= t) cur = p; else break; }
    if (cur && cur !== lastCur) { lastCur && lastCur.classList.remove('cur'); cur.classList.add('cur'); lastCur = cur; if ($('#tr').classList.contains('open')) cur.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  }
  // typewriter liner-notes preview
  const typeLines = TR.lines.slice(0, 14);
  const pl = $('#raPreview');
  const typewriter = () => {
    if (reduce) { pl.innerHTML = typeLines.map(([t, s]) => `<p><time>${t}</time>${esc(s)}</p>`).join(''); return; }
    let li = 0;
    const next = () => {
      if (li >= typeLines.length) { setTimeout(() => { pl.innerHTML = ''; li = 0; next(); }, 2500); return; }
      const [t, s] = typeLines[li++]; const p = document.createElement('p'); p.innerHTML = `<time>${t}</time><span class="typing"></span>`; pl.appendChild(p);
      if (pl.children.length > 9) pl.firstElementChild.remove();
      const span = $('.typing', p); let c = 0;
      const tick = () => { span.textContent = s.slice(0, ++c); if (c < s.length) setTimeout(tick, 18); else { span.classList.remove('typing'); setTimeout(next, 350); } };
      tick();
    };
    next();
  };
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { typewriter(); o.disconnect(); } })).observe(pl);

  /* ---------- TV ---------- */
  const setTV = (v, i) => {
    $('#tvScreen').innerHTML = `<button data-yt="${v.id}" aria-label="Play video: ${esc(v.t)}"><img src="../assets/yt/${v.id}.webp" alt="" width="640" height="360"><span class="tv-play">▶</span><span class="tv-cap">${esc(v.t)}</span></button>`;
    $$('.chan').forEach((c, k) => c.style.background = k === i ? 'var(--sun)' : '');
  };
  if (YT.length) {
    $('#channels').innerHTML = YT.map((v, k) => `<li><button class="chan" data-ch="${k}"><span class="ch-no">${String(k + 1).padStart(2, '0')}</span><img src="../assets/yt/${v.id}.webp" alt="" loading="lazy" width="130" height="73"><span><b>${esc(v.t)}</b><small>${fmtDate(v.d)}</small></span></button></li>`).join('');
    setTV(YT[0], 0);
    $('#channels').addEventListener('click', ev => {
      const b = ev.target.closest('.chan'); if (!b) return; const k = +b.dataset.ch;
      if (window.gsap && !reduce) gsap.fromTo('#tvScreen', { filter: 'brightness(3) contrast(.4)', scaleY: .02 }, { filter: 'brightness(1) contrast(1)', scaleY: 1, duration: .45, ease: 'power3.out' });
      setTV(YT[k], k);
    });
  }
  const lb = $('#lightbox');
  function openVideo(id) { $('#lbFrame').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`; lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); audio.pause(); $('#lbX').focus(); }
  function closeVideo() { if (!lb.classList.contains('open')) return; lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); setTimeout(() => $('#lbFrame').innerHTML = '', 300); }
  document.addEventListener('click', ev => { const b = ev.target.closest('[data-yt]'); if (b) openVideo(b.dataset.yt); });
  $('#lbX').addEventListener('click', closeVideo);
  lb.addEventListener('click', ev => { if (ev.target === lb) closeVideo(); });

  /* ---------- radio dial ---------- */
  const label = { Internationals: 'World', 'Other Host Stations': 'Also on' };
  const today = new Intl.DateTimeFormat('en-AU', { weekday: 'long', timeZone: 'Australia/Sydney' }).format(new Date());
  $('#days').innerHTML = RADIO.map(d => `<button class="day" role="tab" aria-selected="false" data-day="${esc(d.day)}">${label[d.day] || d.day.slice(0, 3)}${d.day === today ? '<span class="today" title="Today in Australia"></span>' : ''}</button>`).join('');
  const showDay = day => {
    const k = Math.max(0, RADIO.findIndex(x => x.day === day)); const d = RADIO[k]; if (!d) return;
    $$('.day').forEach(b => b.setAttribute('aria-selected', b.dataset.day === d.day));
    $('#needle').style.left = `calc(18px + ${(k / Math.max(1, RADIO.length - 1)) * 100}% - ${(k / Math.max(1, RADIO.length - 1)) * 40}px)`;
    $('#stations').innerHTML = d.st.map(([t, n]) => `<li><time>${esc(t || '—')}</time><span>${esc(n)}</span></li>`).join('');
    if (window.gsap && !reduce) gsap.from('#stations li', { opacity: 0, x: -14, stagger: .03, duration: .35, ease: 'power2.out' });
  };
  $('#days').addEventListener('click', ev => { const b = ev.target.closest('.day'); b && showDay(b.dataset.day); });
  showDay(RADIO.some(d => d.day === today) ? today : 'Monday');

  /* ---------- forms ---------- */
  const okEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const news = (form, ok) => form.addEventListener('submit', ev => {
    ev.preventDefault(); const i = $('input[type=email]', form);
    if (!okEmail(i.value)) { i.classList.add('is-err'); i.focus(); setTimeout(() => i.classList.remove('is-err'), 1600); return; }
    if (ok) { form.hidden = true; ok.hidden = false; } else form.innerHTML = '<p style="margin:0;font-weight:800">✸ You\'re in! Welcome aboard.</p>';
  });
  news($('#newsForm'), $('#newsOk')); news($('#drawerNews'));
  $('#reqForm').addEventListener('submit', ev => {
    ev.preventDefault(); let bad = null;
    ['#rName', '#rEmail', '#rArtist'].forEach(s => { const i = $(s), v = i.value.trim(), err = !v || (s === '#rEmail' && !okEmail(v)); i.classList.toggle('is-err', err); if (err && !bad) bad = i; });
    if (bad) { bad.focus(); return; }
    $$('.field,.check,button[type=submit]', ev.target).forEach(el => el.hidden = true); $('#reqOk').hidden = false;
  });

  /* ---------- header / menu ---------- */
  const hdr = $('#hdr'), mbar = $('#mbar'); let lastY = 0;
  const onScroll = () => { const y = scrollY; hdr.classList.toggle('scrolled', y > 30); hdr.classList.toggle('hide', y > 600 && y > lastY && !$('#mmenu').classList.contains('open')); mbar.classList.toggle('show', y > innerHeight * .7); lastY = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('#burger'), mm = $('#mmenu');
  function closeMenu() { mm.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); mm.setAttribute('aria-hidden', 'true'); }
  burger.addEventListener('click', () => { const o = !mm.classList.contains('open'); mm.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); mm.setAttribute('aria-hidden', !o); });
  const navLinks = $$('.nav a');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  ['spinning', 'crate', 'tv', 'dial', 'cover', 'tickets'].forEach(id => io.observe($('#' + id)));
  document.addEventListener('click', ev => {
    const a = ev.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href'); if (id.length < 2) return; const t = $(id); if (!t) return;
    ev.preventDefault(); closeMenu();
    if (lenis) lenis.scrollTo(t, { offset: -90, duration: 1.3 }); else t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  const countUp = el => { const end = +el.dataset.count, suf = el.dataset.suffix || ''; if (!window.gsap || reduce) { el.textContent = end + suf; return; } const o = { v: 0 }; gsap.to(o, { v: end, duration: 1.8, ease: 'power3.out', onUpdate: () => el.textContent = Math.round(o.v) + suf }); };

  /* ---------- motion ---------- */
  const loader = $('#loader');
  function start() {
    const G = window.gsap, ST = window.ScrollTrigger;
    if (!G || reduce) { loader.classList.add('done'); $$('[data-count]').forEach(countUp); return; }
    G.registerPlugin(ST); if (window.Draggable) G.registerPlugin(Draggable);
    if (window.Lenis) { lenis = new Lenis({ lerp: .1 }); lenis.on('scroll', ST.update); G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }

    // rainbow stroke draw
    $$('.rainbow path').forEach(p => { const len = p.getTotalLength(); p.style.strokeDasharray = len; p.style.strokeDashoffset = len; });

    const tl = G.timeline({ delay: .9 });
    tl.add(() => loader.classList.add('done'))
      .to('.rainbow path', { strokeDashoffset: 0, duration: 1.8, stagger: .12, ease: 'power3.inOut' }, .1)
      .from('.mw', { yPercent: 120, rotate: 6, duration: 1, stagger: .07, ease: 'expo.out' }, .25)
      .fromTo('.mw.hl', { '--hl': 0 }, { '--hl': 1, duration: .8, ease: 'power3.inOut' }, '-=.3')
      .from('.tag, .hero-sub, .hero .hero-cta, .rating', { y: 30, opacity: 0, duration: .8, stagger: .08, ease: 'power3.out' }, .6)
      .from('.disc', { x: 200, rotate: 270, opacity: 0, duration: 1.4, ease: 'expo.out' }, .4)
      .from('.sandy-circle', { scale: 0, rotate: -40, duration: 1.1, ease: 'back.out(1.5)' }, .6)
      .from('.badge-spin, .s1, .s2', { scale: 0, rotate: 90, duration: .8, stagger: .1, ease: 'back.out(2.5)' }, 1)
      .from('.cassette', { y: 100, rotate: 8, opacity: 0, duration: 1, ease: 'back.out(1.4)' }, 1.1);

    // hero parallax
    G.to('.disc', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    G.to('.sandy-circle', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    G.to('.burst', { scale: 1.25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // band skews with scroll velocity
    const band = $('.band-track'); let skew = G.quickTo(band, 'skewX', { duration: .4, ease: 'power3' });
    ST.create({ onUpdate: s => skew(G.utils.clamp(-14, 14, s.getVelocity() / -120)) });

    // headings: word rise
    $$('.h2.split').forEach(h => {
      h.innerHTML = h.innerHTML.split(/(<em>.*?<\/em>|\s+)/).filter(Boolean).map(p => /^\s+$/.test(p) ? ' ' : `<span style="display:inline-block;overflow:hidden;vertical-align:top;padding:.04em .02em"><span class="rw" style="display:inline-block">${p}</span></span>`).join('');
      G.from($$('.rw', h), { yPercent: 115, rotate: 5, duration: 1, stagger: .06, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 86%' } });
    });
    const up = (sel, o = {}) => ST.batch(sel, { start: 'top 88%', once: true, onEnter: b => G.from(b, { y: 40, opacity: 0, duration: .9, stagger: .08, ease: 'power3.out', clearProps: 'transform,opacity', ...o }) });
    up('.eyebrow, .lede, .sleeve-copy .meta, .sleeve-copy .h3, .sum, .row-btns, .tracklist li, .faq details, .crew figure, .stats-row > div, .chan, .cover-copy > p, .letter-body > *');

    // sleeve: record slides out as you scroll
    G.fromTo('#vinylOut', { xPercent: 0 }, { xPercent: 42, rotate: 200, ease: 'none', scrollTrigger: { trigger: '.sleeve-row', start: 'top 85%', end: 'center 45%', scrub: 1 } });
    G.from('.sleeve', { rotate: -8, y: 60, opacity: 0, duration: 1.1, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.sleeve-row', start: 'top 80%' } });
    $$('.poster').forEach(p => G.from(p, { rotate: -8, scale: .9, opacity: 0, duration: 1, ease: 'back.out(1.8)', clearProps: 'transform,opacity', scrollTrigger: { trigger: p, start: 'top 90%' } }));

    // polaroids drop and become draggable
    const polas = $$('.pola');
    ST.create({ trigger: '#board', start: 'top 80%', once: true, onEnter: () => G.from(polas, { y: -260, rotate: () => G.utils.random(-50, 50), opacity: 0, duration: 1.1, stagger: .06, ease: 'bounce.out', clearProps: 'opacity' }) });
    if (window.Draggable && fine && innerWidth > 640) {
      let z = 30;
      Draggable.create(polas, {
        bounds: '#board', inertia: false, zIndexBoost: false,
        onPress() { this.target.style.zIndex = ++z; dragMoved = false; G.to(this.target, { scale: 1.08, rotate: 0, duration: .25 }); },
        onDrag() { dragMoved = true; },
        onRelease() { G.to(this.target, { scale: 1, rotate: G.utils.random(-8, 8), duration: .5, ease: 'back.out(2)' }); setTimeout(() => dragMoved = false, 50); }
      });
    }

    // crate cards
    const crateIn = () => G.from('#epGrid .rec', { y: 50, opacity: 0, rotate: () => G.utils.random(-4, 4), duration: .7, stagger: .05, ease: 'back.out(1.4)', clearProps: 'all' });
    ST.create({ trigger: '#epGrid', start: 'top 85%', once: true, onEnter: crateIn });
    new MutationObserver(crateIn).observe($('#epGrid'), { childList: true });

    G.from('.letter', { y: 80, rotate: -3, opacity: 0, duration: 1.1, ease: 'back.out(1.3)', scrollTrigger: { trigger: '.letter', start: 'top 85%' } });
    G.from('.stamp', { scale: 2, rotate: 40, opacity: 0, duration: .8, ease: 'back.out(2)', scrollTrigger: { trigger: '.letter', start: 'top 65%' } });
    G.from('.postmark', { scale: 1.8, opacity: 0, duration: .5, ease: 'power4.in', scrollTrigger: { trigger: '.letter', start: 'top 60%' } });
    G.from('.paper', { rotate: 14, y: 80, opacity: 0, duration: 1.1, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.liner', start: 'top 75%' } });
    G.from('.tv', { scale: .85, rotate: -4, opacity: 0, duration: 1, ease: 'back.out(1.5)', scrollTrigger: { trigger: '.tv', start: 'top 85%' } });
    G.from('.radio', { y: 80, opacity: 0, duration: 1, ease: 'back.out(1.3)', scrollTrigger: { trigger: '.radio', start: 'top 85%' } });
    G.from('.mag', { rotate: -14, x: -80, opacity: 0, duration: 1.2, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.cover-grid', start: 'top 80%' } });
    G.from('.mag-burst', { scale: 0, rotate: -180, duration: .8, ease: 'back.out(2.5)', scrollTrigger: { trigger: '.cover-grid', start: 'top 60%' } });
    G.from('.big-quote', { scale: .7, opacity: 0, duration: .8, ease: 'back.out(2)', scrollTrigger: { trigger: '.big-quote', start: 'top 90%' } });
    G.from('.ticket', { y: 100, rotate: i => [-10, 4, 10][i], opacity: 0, duration: 1, stagger: .12, ease: 'back.out(1.6)', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.ticket-row', start: 'top 85%' } });
    $$('.stats-row [data-count]').forEach(el => ST.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => countUp(el) }));
    G.from('.card-form', { x: 80, rotate: 8, opacity: 0, duration: 1.1, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.req-grid', start: 'top 75%' } });
    G.from('.final-h > *', { yPercent: 60, opacity: 0, duration: 1, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '.final', start: 'top 75%' } });
    G.from('.ftr-word', { xPercent: 12, ease: 'none', scrollTrigger: { trigger: '.ftr', start: 'top bottom', end: 'bottom bottom', scrub: true } });

    // playful hover wobble on main CTAs
    if (fine) $$('.wobble').forEach(b => b.addEventListener('mouseenter', () => G.fromTo(b, { rotate: 0 }, { keyframes: [{ rotate: -3 }, { rotate: 3 }, { rotate: -1.5 }, { rotate: 0 }], duration: .5 })));

    addEventListener('load', () => ST.refresh());
  }
  const go = () => { try { start(); } catch (e) { console.error(e); loader.classList.add('done'); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  setTimeout(() => loader.classList.add('done'), 4500);
})();
