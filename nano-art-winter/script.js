/* Nano Art — Winter Wonderland interactions */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const COLORS = ['#d62839', '#f2b705', '#0f6b3c', '#2f86d9', '#8b5cf6', '#f472b6'];

  /* ---------- data ---------- */
  const TUTORIALS = [
    { id: 'strawberry', title: 'Squishy Strawberry', desc: 'Draw it, cut it, fill it — a berry merry squishy to squeeze all winter.', time: '0:33', level: 'Easy', tags: ['easy', 'squishies', 'mini'], color: '#d62839', dark: '#a50d26', h: 30,
      need: ['Nano tape', 'Red marker', 'Scissors', 'Clay or slime filling'], kit: 'Fill & Squish Friends' },
    { id: 'icecream', title: 'Sprinkle Cone', desc: 'Puff up a sprinkle-packed scoop that looks like a snowy treat.', time: '0:47', level: 'Medium', tags: ['inflate', 'mini'], color: '#f2b705', dark: '#8a5a00', h: 10,
      need: ['Clear nano tape', 'Waffle-cone printout', 'Sprinkle mix-ins', 'Scissors'], kit: 'Make & Inflate Carry Case' },
    { id: 'bunny', title: 'Snow Bunny Bubble', desc: 'Inflate a bubble, add floppy ears and a cute face. Hop, hop, squish!', time: '0:44', level: 'Easy', tags: ['easy', 'characters', 'inflate'], color: '#8b5cf6', dark: '#5b21b6', h: 34,
      need: ['Clear nano tape', 'Inflation tool', 'Ear & face stickers', 'Glitter mix-ins'], kit: 'Make & Inflate Nano Buddies' },
    { id: 'peapods', title: 'Pea Pod Pals', desc: 'Roll tiny happy peas and tuck them into a squishy evergreen pod.', time: '0:49', level: 'Medium', tags: ['squishies', 'characters'], color: '#0f6b3c', dark: '#0b5230', h: 20,
      need: ['Nano tape', 'Green paint or marker', 'Clay for peas', 'Scissors'], kit: "Mix N' Play Creation Kit" },
    { id: 'dice', title: 'Snowy Squishy Dice', desc: 'Stretch, fill and dot a soft dice for cozy game nights.', time: '0:30', level: 'Easy', tags: ['easy', 'squishies', 'mini'], color: '#2f86d9', dark: '#1d5fa3', h: 6,
      need: ['Nano tape', 'White clay filling', 'Pink tool or marker for dots'], kit: 'Keychain Squishy Kit' }
  ];
  const PROJECTS = [['Squishies', 'squishies'], ['Keychains', 'mini'], ['Characters', 'characters'], ['Jewelry', 'mini'], ['Mini Creations', 'mini'], ['Advanced', 'inflate']];
  const GIFTS = [['Snowman Squishy', 1], ['Ornament Keychain', 2], ['Gingerbread Buddy', 3], ['Snowflake Bubble Charm', 4]];

  /* ---------- tutorial ornaments ---------- */
  const grid = $('#tgrid');
  const play = '<svg aria-hidden="true"><use href="#i-play"/></svg>';
  TUTORIALS.forEach((t, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tcard rv';
    b.dataset.id = t.id;
    b.dataset.tags = t.tags.join(' ');
    b.style.cssText = `--c:${t.color};--cd:${t.dark};--h:${t.h}px;--dl:${-i * 1.3}s`;
    b.setAttribute('aria-label', `Watch ${t.title} tutorial, ${t.time} long`);
    b.innerHTML = `
      <span class="tcard__hook" aria-hidden="true"></span><span class="tcard__cap" aria-hidden="true"></span>
      <span class="tcard__orn">
        <span class="tcard__media">
          <img src="assets/img/poster-${t.id}.jpg" alt="" loading="lazy" width="404" height="720">
          <span class="tcard__lvl">${t.level === 'Easy' ? '⭐' : '⭐⭐'} ${t.level}</span>
          <span class="tcard__time">▶ ${t.time}</span>
          <span class="bigplay">${play}</span>
        </span>
        <span class="tcard__body">
          <span class="tcard__title">${t.title}</span>
          <span class="tcard__desc">${t.desc}</span>
          <span class="tcard__cta">${play}Watch &amp; make</span>
        </span>
      </span>`;
    grid.appendChild(b);
  });
  const more = document.createElement('a');
  more.className = 'tcard tcard--more rv';
  more.href = 'https://www.youtube.com/@BornToPlayBrands/videos';
  more.target = '_blank'; more.rel = 'noopener';
  more.dataset.tags = 'easy squishies characters inflate mini';
  more.style.cssText = '--c:#c8102e;--cd:#a50d26;--h:26px;--dl:-7s';
  more.innerHTML = `
    <span class="tcard__hook" aria-hidden="true"></span><span class="tcard__cap" aria-hidden="true"></span>
    <span class="tcard__orn">
      <span class="tcard__media"><span><svg aria-hidden="true"><use href="#i-yt"/></svg><b>More videos on YouTube!</b>
        <span class="mascot m-pig" aria-hidden="true"><img src="assets/img/char-pig.webp" alt="" loading="lazy" width="200" height="177"><svg class="acc"><use href="#beanie"/></svg></span></span></span>
      <span class="tcard__body"><span class="tcard__title">New videos all season</span>
        <span class="tcard__desc">Shorts, how-tos and challenges on the Born to Play channel.</span>
        <span class="tcard__cta">Open YouTube <svg aria-hidden="true"><use href="#i-ext"/></svg></span></span>
    </span><span class="sr">(opens in a new tab)</span>`;
  grid.appendChild(more);

  /* ---------- filters ---------- */
  const chips = $$('.fchip');
  function applyFilter(f) {
    chips.forEach((c) => { const on = c.dataset.filter === f; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', on); });
    $$('.tcard').forEach((c) => {
      const show = f === 'all' || c.dataset.tags.split(' ').includes(f);
      c.classList.toggle('is-hidden', !show);
      if (show) c.classList.add('in');
    });
  }
  chips.forEach((c) => c.addEventListener('click', () => applyFilter(c.dataset.filter)));

  /* ---------- advent doors (tap once to open on touch, again to go) ---------- */
  $$('.door').forEach((d) => d.addEventListener('click', (e) => {
    if (!finePointer && !d.classList.contains('is-open')) {
      e.preventDefault();
      $$('.door.is-open').forEach((o) => o.classList.remove('is-open'));
      d.classList.add('is-open');
      const r = d.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 12);
      return;
    }
    applyFilter(d.dataset.goto);
  }));

  /* ---------- presents ---------- */
  $$('.present__btn').forEach((b) => b.addEventListener('click', (e) => {
    const li = b.closest('.present');
    li.classList.add('is-open');
    b.setAttribute('aria-expanded', 'true');
    burst(e.clientX || b.getBoundingClientRect().left + 80, e.clientY || b.getBoundingClientRect().top + 120, 18);
    const inner = $('.present__in', li); inner.tabIndex = -1; setTimeout(() => inner.focus({ preventScroll: true }), 400);
  }));

  /* ---------- layers ---------- */
  let lastFocus = null;
  const anyOpen = () => $$('.player:not([hidden]), .leave:not([hidden]), .search:not([hidden]), .mnav:not([hidden])').length;
  function openLayer(el, f) { lastFocus = document.activeElement; el.hidden = false; document.body.style.overflow = 'hidden'; (f || el.querySelector('button, a, input'))?.focus(); }
  function closeLayer(el) { el.hidden = true; if (!anyOpen()) document.body.style.overflow = ''; lastFocus?.focus?.(); }
  function trap(el) {
    el.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const f = $$('a[href], button:not([disabled]), input, video[controls]', el).filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
  }

  /* ---------- player ---------- */
  const player = $('#player'), plVideo = $('#plVideo');
  trap(player);
  function openPlayer(id) {
    const t = TUTORIALS.find((x) => x.id === id); if (!t) return;
    plVideo.innerHTML = `<source src="assets/video/${t.id}.mp4" type="video/mp4"><track kind="captions" srclang="en" label="English" src="assets/captions/${t.id}.vtt" default>`;
    plVideo.poster = `assets/img/poster-${t.id}.jpg`;
    plVideo.load();
    $('#plTitle').textContent = t.title;
    $('#plDesc').textContent = t.desc;
    $('#plMeta').textContent = `▶ ${t.time} · ${t.level}`;
    $('#plNeed').innerHTML = t.need.map((n) => `<li>${n}</li>`).join('') + `<li><b>Kit:</b> ${t.kit}</li>`;
    openLayer(player, $('.player__close', player));
    plVideo.play().catch(() => {});
    pauseHero();
  }
  function closePlayer() { plVideo.pause(); plVideo.innerHTML = ''; plVideo.removeAttribute('src'); closeLayer(player); }
  grid.addEventListener('click', (e) => { const c = e.target.closest('.tcard[data-id]'); if (!c) return; burst(e.clientX, e.clientY); openPlayer(c.dataset.id); });
  $('.player__close').addEventListener('click', closePlayer);
  player.addEventListener('click', (e) => { if (e.target === player) closePlayer(); });

  /* ---------- amazon interstitial ---------- */
  const leave = $('#leave'), lvGo = $('#lvGo');
  trap(leave);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-amazon]'); if (!a) return;
    e.preventDefault(); lvGo.href = a.href; openLayer(leave, $('[data-stay]', leave));
  });
  $('[data-stay]').addEventListener('click', () => closeLayer(leave));
  lvGo.addEventListener('click', () => setTimeout(() => closeLayer(leave), 50));
  leave.addEventListener('click', (e) => { if (e.target === leave) closeLayer(leave); });

  /* ---------- menu ---------- */
  const mnav = $('#mnav'), burger = $('.burger');
  trap(mnav);
  burger.addEventListener('click', () => { burger.setAttribute('aria-expanded', 'true'); openLayer(mnav, $('.mnav__close')); });
  const closeMenu = () => { burger.setAttribute('aria-expanded', 'false'); closeLayer(mnav); };
  $('.mnav__close').addEventListener('click', closeMenu);
  mnav.addEventListener('click', (e) => { if (e.target === mnav || e.target.closest('nav a')) closeMenu(); });

  /* ---------- search ---------- */
  const search = $('#search'), sIn = $('#searchInput'), sRes = $('#searchRes');
  trap(search);
  $$('[data-open-search]').forEach((b) => b.addEventListener('click', () => { if (!mnav.hidden) closeMenu(); openLayer(search, sIn); render(''); }));
  $('[data-close-search]').addEventListener('click', () => closeLayer(search));
  search.addEventListener('click', (e) => { if (e.target === search) closeLayer(search); });
  $$('[data-q]').forEach((b) => b.addEventListener('click', () => { sIn.value = b.dataset.q; render(b.dataset.q); sIn.focus(); }));
  sIn.addEventListener('input', () => render(sIn.value));
  function render(q) {
    q = q.trim().toLowerCase();
    const tuts = TUTORIALS.filter((t) => !q || `${t.title} ${t.desc} ${t.tags.join(' ')}`.toLowerCase().includes(q));
    const projs = PROJECTS.filter(([n, f]) => q && `${n} ${f}`.toLowerCase().includes(q));
    const gifts = GIFTS.filter(([n]) => q && n.toLowerCase().includes(q));
    if (!tuts.length && !projs.length && !gifts.length) { sRes.innerHTML = '<li class="search__empty">No matches yet — try “squishy” or “snowman”.</li>'; return; }
    sRes.innerHTML =
      tuts.map((t) => `<li><button type="button" data-play="${t.id}"><img src="assets/img/poster-${t.id}.jpg" alt=""><span>${t.title}<small>Tutorial · ${t.time} · ${t.level}</small></span></button></li>`).join('') +
      gifts.map(([n, i]) => `<li><a href="#gift-ideas" data-gift="${i}"><img src="assets/img/char-blob.webp" alt=""><span>${n}<small>Gift idea · placeholder</small></span></a></li>`).join('') +
      projs.map(([n, f]) => `<li><a href="#tutorials" data-proj="${f}"><img src="assets/img/char-group.webp" alt=""><span>${n}<small>Project type</small></span></a></li>`).join('');
  }
  sRes.addEventListener('click', (e) => {
    const p = e.target.closest('[data-play]'), pr = e.target.closest('[data-proj]'), g = e.target.closest('[data-gift]');
    if (p) { closeLayer(search); openPlayer(p.dataset.play); }
    if (pr) { applyFilter(pr.dataset.proj); closeLayer(search); }
    if (g) { closeLayer(search); }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!leave.hidden) closeLayer(leave); else if (!player.hidden) closePlayer();
    else if (!search.hidden) closeLayer(search); else if (!mnav.hidden) closeMenu();
  });

  /* ---------- hero snow globe ---------- */
  const globe = $('#globe'), heroVid = $('#heroVid'), heroPlay = $('#heroPlay');
  function pauseHero() { if (!heroVid.paused) { heroVid.pause(); setHeroBtn(false); } }
  function setHeroBtn(playing) {
    heroPlay.innerHTML = playing ? '<svg viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>' : '<svg><use href="#i-play"/></svg>';
    heroPlay.setAttribute('aria-label', playing ? 'Pause the Nano Art winter video' : 'Play the Nano Art winter video');
  }
  heroPlay.addEventListener('click', () => {
    if (!heroVid.src) { heroVid.src = 'assets/video/hero.mp4'; globe.classList.add('is-playing'); }
    if (heroVid.paused) { heroVid.play().then(() => setHeroBtn(true)).catch(() => {}); burstEl(heroPlay); }
    else { heroVid.pause(); setHeroBtn(false); }
  });

  // snow inside the globe
  const gc = $('#globeSnow'), gx = gc.getContext('2d');
  let gFlakes = [], gBoost = 0;
  function sizeGlobe() { const r = gc.getBoundingClientRect(); gc.width = r.width * devicePixelRatio; gc.height = r.height * devicePixelRatio; }
  function seedGlobe() { gFlakes = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.6, s: .0006 + Math.random() * .0016, w: Math.random() * 6 })); }
  sizeGlobe(); seedGlobe(); addEventListener('resize', sizeGlobe);
  function drawGlobe() {
    const W = gc.width, H = gc.height; gx.clearRect(0, 0, W, H);
    gx.fillStyle = 'rgba(255,255,255,.92)';
    gFlakes.forEach((f) => {
      if (!reduce) {
        f.y += f.s * (1 + gBoost * 6); f.w += .02;
        f.x += Math.sin(f.w) * .0008 + (gBoost ? (Math.random() - .5) * .01 * gBoost : 0);
        if (f.y > 1.02) { f.y = -0.02; f.x = Math.random(); }
      }
      gx.beginPath(); gx.arc(f.x * W, f.y * H, f.r * devicePixelRatio, 0, 7); gx.fill();
    });
    gBoost = Math.max(0, gBoost - .01);
  }
  $('#shake').addEventListener('click', (e) => {
    gBoost = 1; gFlakes.forEach((f) => { f.y = Math.random() * .9; });
    globe.classList.remove('is-shaking'); void globe.offsetWidth; globe.classList.add('is-shaking');
    burst(e.clientX, e.clientY, 10);
    if (reduce) drawGlobe();
  });

  /* ---------- page snowfall ---------- */
  const sc = $('#snow'), sx = sc.getContext('2d');
  let flakes = [];
  function sizeSnow() {
    sc.width = innerWidth * devicePixelRatio; sc.height = innerHeight * devicePixelRatio;
    const n = innerWidth < 640 ? 34 : 70;
    flakes = Array.from({ length: n }, () => ({ x: Math.random() * sc.width, y: Math.random() * sc.height, r: (1.2 + Math.random() * 2.8) * devicePixelRatio, s: (.25 + Math.random() * .7) * devicePixelRatio, w: Math.random() * 6 }));
  }
  function drawSnow() {
    sx.clearRect(0, 0, sc.width, sc.height);
    flakes.forEach((f) => {
      f.y += f.s; f.w += .012; f.x += Math.sin(f.w) * .4 * devicePixelRatio;
      if (f.y > sc.height + 6) { f.y = -6; f.x = Math.random() * sc.width; }
      sx.beginPath(); sx.arc(f.x, f.y, f.r, 0, 7);
      sx.fillStyle = 'rgba(255,255,255,.95)'; sx.fill();
      sx.lineWidth = 1; sx.strokeStyle = 'rgba(120,165,225,.45)'; sx.stroke();
    });
  }
  let running = true;
  document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) loop(); });
  function loop() {
    if (!running) return;
    drawGlobe();
    if (!reduce) drawSnow();
    requestAnimationFrame(loop);
  }
  if (!reduce) { sizeSnow(); addEventListener('resize', sizeSnow); loop(); } else drawGlobe();

  /* ---------- gallery ---------- */
  const track = $('#galTrack');
  $$('.snap img', track).forEach((img) => { if (+img.getAttribute('width') > +img.getAttribute('height')) img.parentElement.style.setProperty('--ar', '4/3'); });
  if (!reduce) $$('.snap', track).forEach((li) => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); $('img', c).alt = ''; track.appendChild(c); });

  /* ---------- reveal ---------- */
  $$('.orn, .sec-head, .advent, .present, .ptag, .tips__card, .postcard').forEach((el) => el.classList.add('rv'));
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el); });
  } else $$('.rv').forEach((el) => el.classList.add('in'));

  /* ---------- header / sticky / nav ---------- */
  const sticky = $('.stickybuy'), prods = $('#products');
  const onScroll = () => { const r = prods.getBoundingClientRect(); sticky.classList.toggle('is-hidden', scrollY < 300 || (r.top < innerHeight && r.bottom > 0)); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const navLinks = $$('.hdr__nav a');
  const navIO = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['tutorials', 'projects', 'tips', 'products', 'gallery', 'about'].forEach((id) => navIO.observe(document.getElementById(id)));

  /* ---------- signup ---------- */
  $('#crewForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#crewEmail'), age = $('#crewAge'), msg = $('#crewMsg');
    msg.className = 'crew__msg';
    if (!email.value || !email.checkValidity()) { msg.textContent = 'Please enter a valid email address.'; msg.classList.add('err'); email.focus(); return; }
    if (!age.checked) { msg.textContent = 'Please confirm you are a parent, guardian or adult 18+.'; msg.classList.add('err'); age.focus(); return; }
    msg.textContent = '❄ Welcome to the Crew! Check your inbox to confirm.'; msg.classList.add('ok');
    if (e.submitter) burstEl(e.submitter, 22);
    e.target.reset();
  });

  /* ---------- sparkle ---------- */
  function burst(x, y, n = 14) {
    if (reduce || !x) return;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'burst';
      const a = (Math.PI * 2 * i) / n, d = 40 + Math.random() * 50;
      s.style.cssText = `left:${x}px;top:${y}px;--c:${COLORS[i % COLORS.length]};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px`;
      s.innerHTML = `<svg><use href="#${i % 2 ? 'i-flake' : 'i-spark'}"/></svg>`;
      document.body.appendChild(s);
      s.addEventListener('animationend', () => s.remove());
    }
  }
  function burstEl(el, n) { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, n); }
  $$('.squish, .fchip, .orn').forEach((el) => el.addEventListener('click', (e) => burst(e.clientX, e.clientY, 10)));
  $$('.door, .orn, .tcard').forEach((el) => el.addEventListener('mouseenter', () => finePointer && burstEl(el, 6)));

  if (finePointer && !reduce) {
    let last = 0;
    addEventListener('pointermove', (e) => {
      const now = performance.now(); if (now - last < 50) return; last = now;
      const s = document.createElement('span');
      s.className = 'trail';
      s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--c:${Math.random() > .5 ? '#9cc6f5' : COLORS[(Math.random() * COLORS.length) | 0]};--dx:${(Math.random() - .5) * 30}px;--dy:${10 + Math.random() * 20}px`;
      s.innerHTML = `<svg><use href="#${Math.random() > .5 ? 'i-flake' : 'i-spark'}"/></svg>`;
      document.body.appendChild(s);
      s.addEventListener('animationend', () => s.remove());
    }, { passive: true });
  }
})();
