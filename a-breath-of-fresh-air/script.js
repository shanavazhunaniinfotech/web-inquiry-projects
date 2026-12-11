/* A Breath of Fresh Air · homepage concept
   Episodes come from the show's podcast RSS feed (assets/data.js),
   videos from the YouTube channel feed (assets/yt.js). On WordPress both
   would refresh automatically each week. */
(() => {
  const EPS = window.ABOFA_EPISODES || [];
  const RADIO = window.ABOFA_RADIO || [];
  const YT = window.ABOFA_YT || [];
  const TR = window.ABOFA_TRANSCRIPT || { ep: 1, lines: [] };
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmtDate = d => new Date(d + 'T12:00:00').toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' });
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
  const tidy = t => t.replace(/\s+/g, ' ').trim();

  const audio = $('#audio'), player = $('#player');
  let current = -1;
  $('#yr').textContent = new Date().getFullYear();

  /* ---------- Counts ---------- */
  const stationSet = new Set();
  RADIO.forEach(d => d.st.forEach(s => stationSet.add(s[1].toLowerCase().replace(/[^a-z0-9]/g, ''))));
  const stationCount = Math.max(stationSet.size, 1);
  $$('[data-count="65"]').forEach(el => { el.dataset.count = stationCount; el.textContent = stationCount + '+'; });
  $$('[data-count="268"]').forEach(el => { el.dataset.count = EPS.length; el.textContent = EPS.length; });
  $('#allCount').textContent = EPS.length;
  $$('.ad-small').forEach(el => el.textContent = el.textContent.replace('65+', stationCount + '+'));

  /* ---------- Hero now-card + feature ---------- */
  const latest = EPS[0];
  if (latest) {
    $('#nowArt').src = latest.i; $('#nowTitle').textContent = tidy(latest.t);
    $('#nowSub').textContent = `${fmtDate(latest.d)} · ${latest.m} min`;
    $('#fImg').src = latest.i; $('#fImg').alt = tidy(latest.t);
    $('#fMeta').textContent = `Episode ${EPS.length} · ${fmtDate(latest.d)} · ${latest.m} min`;
    $('#fTitle').textContent = tidy(latest.t);
    $('#fSum').textContent = latest.x;
    $('#fMins').textContent = latest.m;
    if (latest.tr) $('#fTr').href = latest.tr; else $('#fTr').remove();
  }
  // match this week's episode to its YouTube video by shared words
  const words = s => new Set(s.toLowerCase().replace(/[^a-z ]/g, ' ').split(' ').filter(w => w.length > 3));
  const matchYT = ep => {
    const w = words(ep.t); let best = null, score = 0;
    YT.forEach(v => { const s = [...words(v.t)].filter(x => w.has(x)).length; if (s > score) { score = s; best = v; } });
    return score >= 2 ? best : null;
  };
  const fv = latest && matchYT(latest);
  if (fv) $('#fWatch').addEventListener('click', () => openVideo(fv.id)); else $('#fWatch').remove();

  /* ---------- Episode card ---------- */
  const card = (e, idx, q) => {
    const hl = s => {
      s = esc(s);
      if (!q) return s;
      return s.replace(new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>');
    };
    const tr = e.tr ? (idx === TR.ep ? `<button data-transcript>Transcript</button>` : `<a href="${e.tr}" target="_blank" rel="noopener">Transcript ↗</a>`) : '';
    return `<article class="ep">
      <div class="ep-art"><img src="${e.i}" alt="" loading="lazy" width="320" height="320">
        <button class="ep-play" data-play="${idx}" aria-label="Play ${esc(tidy(e.t))}">${PLAY}</button></div>
      <div class="ep-body">
        <span class="ep-date">${fmtDate(e.d)} · ${e.m} min</span>
        <h3 class="ep-title">${hl(tidy(e.t))}</h3>
        <p class="ep-x">${hl(e.x)}</p>
        <div class="ep-links"><button data-play="${idx}">Listen</button>${tr}</div>
      </div></article>`;
  };
  $('#recent').innerHTML = EPS.slice(1, 5).map((e, k) => card(e, k + 1)).join('');

  /* ---------- Ticker of guest names ---------- */
  const names = [];
  EPS.slice(0, 60).forEach(e => {
    let n = tidy(e.t).split(/[:|–-]/)[0].replace(/^(Remembering|Aussie Rockstar|The Late|A Conversation With|Transcript)\s+/i, '').trim();
    if (n.length > 3 && n.length < 30 && !/^(the|how|why|from|what|when|it|so)\b/i.test(n)) names.push(n.replace(/^\w|\s\w/g, c => c.toUpperCase()).replace(/\b([A-Z])([A-Z]+)\b/g, (m, a, b) => a + b.toLowerCase()));
  });
  const uniq = [...new Set(names)].slice(0, 26);
  $('#ticker').innerHTML = [...uniq, ...uniq].map(n => `<span>${esc(n)}</span>`).join('');

  /* ---------- Legends wall ---------- */
  const wall = $('#wall');
  const pool = EPS.filter(e => e.i);
  const perRow = 16;
  for (let r = 0; r < 3; r++) {
    const set = pool.slice(r * perRow, r * perRow + perRow);
    const html = set.map(e => `<button class="wall-tile" data-play="${EPS.indexOf(e)}"><img src="${e.i}" alt="" loading="lazy" width="170" height="170"><span>${esc(tidy(e.t))}</span></button>`).join('');
    const row = document.createElement('div');
    row.className = 'wall-row'; row.dataset.dir = r % 2 ? 1 : -1;
    row.innerHTML = html + html.replace(/<button /g, '<button tabindex="-1" aria-hidden="true" ');
    wall.appendChild(row);
  }

  /* ---------- Archive ---------- */
  const years = ['All', ...new Set(EPS.map(e => e.d.slice(0, 4)))];
  let year = 'All', query = '', shown = 12;
  $('#years').innerHTML = years.map(y => `<button class="chip" aria-pressed="${y === 'All'}" data-year="${y}">${y === 'All' ? 'All episodes' : y}</button>`).join('');
  const filtered = () => {
    const q = query.toLowerCase();
    return EPS.map((e, i) => [e, i]).filter(([e]) => (year === 'All' || e.d.startsWith(year)) && (!q || (e.t + ' ' + e.x).toLowerCase().includes(q)));
  };
  const renderArchive = () => {
    const list = filtered();
    $('#epGrid').innerHTML = list.length ? list.slice(0, shown).map(([e, i]) => card(e, i, query)).join('') :
      `<p class="ep-empty">No episodes match “${esc(query)}” yet. <a href="#request" class="link-arrow">Ask Sandy to book them</a></p>`;
    $('#aCount').textContent = `Showing ${Math.min(shown, list.length)} of ${list.length} episode${list.length === 1 ? '' : 's'}${query ? ` for “${query}”` : ''}`;
    $('#more').hidden = shown >= list.length;
    syncPlayButtons();
  };
  $('#years').addEventListener('click', ev => {
    const b = ev.target.closest('.chip'); if (!b) return;
    year = b.dataset.year; shown = 12;
    $$('.chip', $('#years')).forEach(c => c.setAttribute('aria-pressed', c === b));
    renderArchive();
  });
  let qt; $('#q').addEventListener('input', ev => { clearTimeout(qt); qt = setTimeout(() => { query = ev.target.value.trim(); shown = 12; renderArchive(); }, 160); });
  $('#more').addEventListener('click', () => { shown += 12; renderArchive(); });
  renderArchive();

  /* ---------- Audio player ---------- */
  const t2s = t => { const p = t.split(':').map(Number); return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1]; };
  const s2t = s => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
  function syncPlayButtons() {
    const on = !audio.paused;
    $$('[data-play]').forEach(b => {
      const me = +b.dataset.play === current && on;
      if (b.classList.contains('ep-play') || b.classList.contains('now-play')) { b.innerHTML = me ? PAUSE : PLAY; b.classList.toggle('is-on', me); }
    });
    document.body.classList.toggle('playing', on);
    player.classList.toggle('paused', !on);
  }
  function play(i, at) {
    const e = EPS[i]; if (!e || !e.a) return;
    if (i === current) { if (at != null) audio.currentTime = at; audio.paused ? audio.play() : (at == null && audio.pause()); return; }
    current = i; audio.src = e.a; audio.preload = 'metadata';
    $('#pArt').src = e.i; $('#pTitle').textContent = tidy(e.t);
    player.hidden = false; document.body.classList.add('has-player');
    if (at) audio.addEventListener('loadedmetadata', () => { audio.currentTime = at; }, { once: true });
    audio.play().catch(() => {});
    if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: tidy(e.t), artist: 'Sandy Kaye', album: 'A Breath of Fresh Air', artwork: [{ src: e.i, sizes: '640x640', type: 'image/webp' }] });
    if (window.gsap && !reduce) gsap.fromTo(player, { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'expo.out' });
  }
  document.addEventListener('click', ev => {
    const b = ev.target.closest('[data-play]'); if (!b) return;
    ev.preventDefault(); play(+b.dataset.play);
  });
  ['play', 'pause', 'ended'].forEach(t => audio.addEventListener(t, syncPlayButtons));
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
    if (current === TR.ep) followTranscript(audio.currentTime);
  });

  /* ---------- Drawers ---------- */
  const scrim = $('#scrim'); let lastFocus = null;
  const openDrawer = id => {
    lastFocus = document.activeElement;
    $$('.drawer.open').forEach(d => closeDrawer(d, true));
    const d = $('#' + id); d.classList.add('open'); d.setAttribute('aria-hidden', 'false'); scrim.classList.add('on');
    lenis && lenis.stop(); document.documentElement.style.overflow = 'hidden';
    setTimeout(() => $('.drawer-x', d).focus(), 50);
  };
  const closeDrawer = (d, silent) => {
    d.classList.remove('open'); d.setAttribute('aria-hidden', 'true');
    if (!silent) { scrim.classList.remove('on'); lenis && lenis.start(); document.documentElement.style.overflow = ''; lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }); }
  };
  document.addEventListener('click', ev => {
    const o = ev.target.closest('[data-open]'); if (o) { ev.preventDefault(); closeMenu(); openDrawer(o.dataset.open); }
    const c = ev.target.closest('[data-close]'); if (c) { const d = c.closest('.drawer'); d && closeDrawer(d); }
    const t = ev.target.closest('[data-transcript]'); if (t) { ev.preventDefault(); openDrawer('tr'); }
  });
  scrim.addEventListener('click', () => $$('.drawer.open').forEach(d => closeDrawer(d)));
  document.addEventListener('keydown', ev => {
    if (ev.key !== 'Escape') return;
    $$('.drawer.open').forEach(d => closeDrawer(d)); closeVideo(); closeMenu();
  });
  $('#rssCopy').addEventListener('click', () => {
    navigator.clipboard && navigator.clipboard.writeText('https://anchor.fm/s/9000f484/podcast/rss');
    $('#rssMsg').textContent = 'Copied ✓'; setTimeout(() => $('#rssMsg').textContent = 'Copy', 2200);
  });

  /* ---------- Transcript ---------- */
  const trEp = EPS[TR.ep];
  if (trEp) {
    $('#trTitle').textContent = tidy(trEp.t);
    $('#trFull').href = trEp.tr || '#';
    $('#trBody').innerHTML = TR.lines.map(([t, s]) => `<p data-t="${t2s(t)}"><time>${t}</time>${esc(s)}</p>`).join('');
    const prev = TR.lines.slice(0, 16).map(([t, s]) => `<p><time>${t}</time>${esc(s)}</p>`).join('');
    $('#raPreview').innerHTML = `<div class="ra-in">${prev}${prev}</div>`;
  }
  $('#trBody').addEventListener('click', ev => { const p = ev.target.closest('p'); if (p) play(TR.ep, +p.dataset.t); });
  $('#trPlay').addEventListener('click', () => play(TR.ep));
  $('#trQ').addEventListener('input', ev => {
    const q = ev.target.value.trim().toLowerCase(); let n = 0;
    $$('#trBody p').forEach(p => {
      const raw = p.textContent.replace(/^\d+:\d+/, '');
      const hit = !q || raw.toLowerCase().includes(q); p.classList.toggle('hide', !hit); if (hit && q) n++;
      const time = $('time', p).outerHTML;
      p.innerHTML = time + (q && hit ? esc(raw).replace(new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>') : esc(raw));
    });
    $('#trHits').textContent = q ? `${n} moment${n === 1 ? '' : 's'} mention “${ev.target.value.trim()}”` : '';
  });
  let lastCur = null;
  function followTranscript(t) {
    const ps = $$('#trBody p'); let cur = null;
    for (const p of ps) { if (+p.dataset.t <= t) cur = p; else break; }
    if (cur && cur !== lastCur) {
      lastCur && lastCur.classList.remove('cur'); cur.classList.add('cur'); lastCur = cur;
      if ($('#tr').classList.contains('open')) cur.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }

  /* ---------- YouTube ---------- */
  const ytBtn = (v, big) => `<button class="yt-btn" data-yt="${v.id}" aria-label="Play video: ${esc(v.t)}"><img src="assets/yt/${v.id}.webp" alt="" loading="lazy" width="640" height="360"><span class="yt-ic">${PLAY}</span>${big ? `<span class="yt-cap">${esc(v.t)}</span>` : ''}</button>`;
  if (YT.length) {
    $('#ytMain').innerHTML = ytBtn(YT[0], true);
    $('#ytList').innerHTML = YT.slice(1).map(v => `<li><button class="yt-row" data-yt="${v.id}"><img src="assets/yt/${v.id}.webp" alt="" loading="lazy" width="150" height="84"><span><b>${esc(v.t)}</b><small>${fmtDate(v.d)}</small></span></button></li>`).join('');
  }
  const lb = $('#lightbox');
  function openVideo(id) {
    $('#lbFrame').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); audio.pause(); $('#lbX').focus();
  }
  function closeVideo() { if (!lb.classList.contains('open')) return; lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); setTimeout(() => $('#lbFrame').innerHTML = '', 300); }
  document.addEventListener('click', ev => { const b = ev.target.closest('[data-yt]'); if (b) openVideo(b.dataset.yt); });
  $('#lbX').addEventListener('click', closeVideo);
  lb.addEventListener('click', ev => { if (ev.target === lb) closeVideo(); });

  /* ---------- Radio ---------- */
  const label = { Internationals: 'Around the world', 'Other Host Stations': 'Also on' };
  const todayAU = new Intl.DateTimeFormat('en-AU', { weekday: 'long', timeZone: 'Australia/Sydney' }).format(new Date());
  $('#days').innerHTML = RADIO.map(d => `<button class="day-btn" role="tab" aria-selected="false" data-day="${esc(d.day)}">${label[d.day] || d.day.slice(0, 3)}${d.day === todayAU ? '<span class="today" title="Today in Australia"></span>' : ''}</button>`).join('');
  const showDay = day => {
    const d = RADIO.find(x => x.day === day) || RADIO[0]; if (!d) return;
    $$('.day-btn').forEach(b => b.setAttribute('aria-selected', b.dataset.day === d.day));
    $('#stations').innerHTML = d.st.map(([t, n]) => `<li><time>${esc(t || '—')}</time><span>${esc(n)}</span></li>`).join('');
    if (window.gsap && !reduce) gsap.from('#stations li', { opacity: 0, y: 10, stagger: .03, duration: .4, ease: 'power2.out' });
  };
  $('#days').addEventListener('click', ev => { const b = ev.target.closest('.day-btn'); b && showDay(b.dataset.day); });
  showDay(RADIO.some(d => d.day === todayAU) ? todayAU : 'Monday');

  /* ---------- Forms ---------- */
  const okEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const news = (form, ok) => form.addEventListener('submit', ev => {
    ev.preventDefault(); const i = $('input[type=email]', form);
    if (!okEmail(i.value)) { i.parentElement.classList.add('is-err'); i.focus(); setTimeout(() => i.parentElement.classList.remove('is-err'), 1600); return; }
    if (ok) { form.hidden = true; ok.hidden = false; } else { form.innerHTML = '<p style="margin:0;font-weight:700;color:var(--gold-2)">You\'re in! Welcome aboard 🎶</p>'; }
  });
  news($('#newsForm'), $('#newsOk')); news($('#drawerNews'));
  $('#reqForm').addEventListener('submit', ev => {
    ev.preventDefault(); let bad = null;
    ['#rName', '#rEmail', '#rArtist'].forEach(s => { const i = $(s); const v = i.value.trim(); const err = !v || (s === '#rEmail' && !okEmail(v)); i.classList.toggle('is-err', err); if (err && !bad) bad = i; });
    if (bad) { bad.focus(); return; }
    $$('.field, .check, button[type=submit]', ev.target).forEach(el => el.hidden = true);
    $('#reqOk').hidden = false;
  });

  /* ---------- Header, menu, mobile bar ---------- */
  const hdr = $('#hdr'), mbar = $('#mbar'); let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('scrolled', y > 30);
    hdr.classList.toggle('hide', y > 500 && y > lastY && !$('#mmenu').classList.contains('open'));
    mbar.classList.toggle('show', y > innerHeight * .7);
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('#burger'), mm = $('#mmenu');
  function closeMenu() { mm.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); mm.setAttribute('aria-hidden', 'true'); }
  burger.addEventListener('click', () => { const o = !mm.classList.contains('open'); mm.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); mm.setAttribute('aria-hidden', !o); });
  $$('a', mm).forEach(a => a.addEventListener('click', closeMenu));
  const navLinks = $$('.nav a');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  ['this-week', 'archive', 'watch', 'radio', 'sandy', 'sponsor'].forEach(id => $('#' + id) && io.observe($('#' + id)));

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  document.addEventListener('click', ev => {
    const a = ev.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = $(id); if (!t) return;
    ev.preventDefault();
    if (lenis) lenis.scrollTo(t, { offset: -70, duration: 1.3 }); else t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- Counters ---------- */
  const countUp = el => {
    const end = +el.dataset.count, suf = el.dataset.suffix || '';
    if (!window.gsap || reduce) { el.textContent = end + suf; return; }
    const o = { v: 0 }; gsap.to(o, { v: end, duration: 1.8, ease: 'power3.out', onUpdate: () => el.textContent = Math.round(o.v) + suf });
  };

  /* ---------- Loader + motion ---------- */
  const loader = $('#loader');
  function start() {
    const G = window.gsap, ST = window.ScrollTrigger;
    if (!G || reduce) {
      loader.classList.add('done');
      $$('[data-count]').forEach(countUp);
      $$('.wall-row').forEach((r, k) => r.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${r.dataset.dir > 0 ? '' : '-'}50%)` }], { duration: 90000 + k * 10000, iterations: Infinity, direction: r.dataset.dir > 0 ? 'reverse' : 'normal' }));
      return;
    }
    G.registerPlugin(ST);
    document.documentElement.classList.add('js');
    if (window.Lenis) {
      lenis = new Lenis({ lerp: .1, wheelMultiplier: 1 });
      lenis.on('scroll', ST.update);
      G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0);
    }
    // loader: dial sweeps from 88.0 to 101.7
    const f = { v: 88 };
    const tl = G.timeline();
    tl.to(f, { v: 101.7, duration: 1.1, ease: 'power2.inOut', onUpdate: () => $('#freq').textContent = f.v.toFixed(1) }, 0)
      .to('#needle', { left: '72%', duration: 1.1, ease: 'power2.inOut' }, 0)
      .add(() => loader.classList.add('done'), '+=.15')
      .from('.hero-h .w', { yPercent: 115, rotate: 4, duration: 1.1, stagger: .07, ease: 'expo.out' }, '-=.1')
      .from('.eyebrow, .hero-sub, .hero .hero-btns, .hero-proof, .platforms', { y: 26, opacity: 0, duration: .9, stagger: .08, ease: 'power3.out' }, '<.25')
      .from('.hero-photo', { clipPath: 'inset(100% 0 0 0 round 300px 300px 28px 28px)', duration: 1.4, ease: 'expo.inOut' }, '<-.6')
      .from('.hero-photo img', { scale: 1.5, duration: 1.8, ease: 'expo.out' }, '<')
      .from('.vinyl', { x: -140, rotate: -200, opacity: 0, duration: 1.5, ease: 'expo.out' }, '<.3')
      .from('.neon', { scale: .6, opacity: 0, duration: .7, ease: 'back.out(2)' }, '<.4')
      .from('.now-card', { y: 50, opacity: 0, duration: .9, ease: 'expo.out' }, '<.1')
      .add(() => $$('.hero-proof [data-count]').forEach(countUp), '<');

    // hero parallax
    G.to('.hero-photo img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    G.to('.vinyl', { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    G.to('.hero-copy', { yPercent: -12, opacity: .3, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'center top', end: 'bottom top', scrub: true } });

    // headings: word reveal
    $$('.reveal').forEach(h => {
      h.innerHTML = h.innerHTML.split(/(<em>.*?<\/em>|<br>|\s+)/).filter(Boolean).map(p => /^\s+$/.test(p) ? ' ' : p === '<br>' ? p : `<span style="display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em"><span class="rw" style="display:inline-block">${p}</span></span>`).join('');
      G.set(h, { opacity: 1 });
      G.from($$('.rw', h), { yPercent: 110, duration: 1, stagger: .05, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%' } });
    });
    // generic fade-ups
    const up = (sel, opts = {}) => ST.batch(sel, { start: 'top 88%', once: true, onEnter: b => G.from(b, { y: 40, opacity: 0, duration: .9, stagger: .08, ease: 'power3.out', clearProps: 'transform,opacity', ...opts }) });
    up('.kicker, .lede, .feature-body > *, .ra-copy > *, .sandy-copy > p, .creds li, .team-card, .pkg, .sp-stats li, .faq details, .yt-main, .yt-list li, .radio-box, .ftr-grid > div');
    up('#recent .ep', { y: 60 });
    G.from('.feature-art', { clipPath: 'inset(0 0 100% 0 round 22px)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: '.feature', start: 'top 75%' } });
    G.from('.news', { scale: .92, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.news', start: 'top 85%' } });
    G.from('.news-photo img', { scale: 1.3, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.news', start: 'top 85%' } });
    G.from('.ad-slot', { opacity: 0, y: 20, duration: .8, scrollTrigger: { trigger: '.ad-slot', start: 'top 92%' } });
    G.from('.strip img', { yPercent: 30, opacity: 0, stagger: .1, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.strip', start: 'top 85%' } });
    G.from('.sandy-photo', { y: 80, rotate: -3, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.sandy-grid', start: 'top 80%' } });
    G.from('.req-form', { x: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.request', start: 'top 70%' } });
    G.from('.final-h, .final .hero-btns', { y: 50, opacity: 0, duration: 1, stagger: .12, ease: 'expo.out', scrollTrigger: { trigger: '.final', start: 'top 80%' } });
    $$('.sp-stats [data-count]').forEach(el => ST.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => countUp(el) }));

    // legends wall: endless drift + scroll-driven push
    $$('.wall-row').forEach((row, k) => {
      const dir = +row.dataset.dir;
      const loop = G.fromTo(row, { xPercent: dir > 0 ? -50 : 0 }, { xPercent: dir > 0 ? 0 : -50, duration: 70 + k * 12, ease: 'none', repeat: -1 });
      ST.create({ trigger: '.wall', start: 'top bottom', end: 'bottom top', onUpdate: s => G.to(loop, { timeScale: 1 + Math.min(Math.abs(s.getVelocity()) / 300, 6), duration: .2, overwrite: true, onComplete: () => G.to(loop, { timeScale: 1, duration: 1 }) }) });
    });
    G.from('.wall-rows', { rotate: -8, scale: 1.2, ease: 'none', scrollTrigger: { trigger: '.wall', start: 'top bottom', end: 'center center', scrub: true } });

    // archive cards on re-render
    new MutationObserver(() => G.from('#epGrid .ep', { y: 30, opacity: 0, duration: .6, stagger: .04, ease: 'power3.out', clearProps: 'transform,opacity' })).observe($('#epGrid'), { childList: true });
    ST.create({ trigger: '#epGrid', start: 'top 85%', once: true, onEnter: () => G.from('#epGrid .ep', { y: 50, opacity: 0, duration: .8, stagger: .05, ease: 'power3.out', clearProps: 'transform,opacity' }) });

    // magnetic buttons + 3D tilt (pointer devices only)
    if (matchMedia('(hover:hover)').matches) {
      $$('.magnetic').forEach(b => {
        b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); G.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4 }); });
        b.addEventListener('mouseleave', () => G.to(b, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }));
      });
      $$('.tilt').forEach(el => {
        el.addEventListener('mousemove', e => { const r = el.getBoundingClientRect(); G.to(el, { rotateY: ((e.clientX - r.left) / r.width - .5) * 10, rotateX: -((e.clientY - r.top) / r.height - .5) * 10, transformPerspective: 900, duration: .5 }); });
        el.addEventListener('mouseleave', () => G.to(el, { rotateX: 0, rotateY: 0, duration: .8, ease: 'power3.out' }));
      });
    }
    addEventListener('load', () => ST.refresh());
  }
  // wait for deferred libraries (they load before this script), with a safety net
  const go = () => { try { start(); } catch (err) { console.error(err); loader.classList.add('done'); document.documentElement.classList.remove('js'); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  setTimeout(() => loader.classList.add('done'), 4000);
})();
