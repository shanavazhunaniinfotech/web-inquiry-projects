/* Nano Art — homepage interactions */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- tutorial data ---------- */
  const TUTORIALS = [
    { id: 'strawberry', title: 'Squishy Strawberry', desc: 'Draw it, cut it, fill it — then squish your juiciest strawberry ever.', time: '0:33', level: 'Easy', tags: ['easy', 'squishies', 'mini'], color: '#ff5f8f', dark: '#be185d', r: -3,
      need: ['Nano tape', 'Red marker', 'Scissors', 'Clay or slime filling'], kit: 'Fill & Squish Friends' },
    { id: 'icecream', title: 'Sprinkle Ice Cream Cone', desc: 'Puff up a sprinkle-packed scoop and pop it on a waffle cone.', time: '0:47', level: 'Medium', tags: ['inflate', 'mini'], color: '#ffb020', dark: '#b45309', r: 2,
      need: ['Clear nano tape', 'Waffle-cone printout', 'Sprinkle mix-ins', 'Scissors'], kit: 'Make & Inflate Carry Case' },
    { id: 'bunny', title: 'Bunny Bubble', desc: 'Inflate a bubble, add floppy ears and a cute face. Hop, hop, squish!', time: '0:44', level: 'Easy', tags: ['easy', 'characters', 'inflate'], color: '#8b5cf6', dark: '#6d28d9', r: -2,
      need: ['Clear nano tape', 'Inflation tool', 'Ear & face stickers', 'Glitter mix-ins'], kit: 'Make & Inflate Nano Buddies' },
    { id: 'peapods', title: 'Pea Pod Pals', desc: 'Roll tiny happy peas and tuck them into a squishy green pod.', time: '0:49', level: 'Medium', tags: ['squishies', 'characters'], color: '#22b07d', dark: '#047857', r: 3,
      need: ['Nano tape', 'Green paint or marker', 'Clay for peas', 'Scissors'], kit: "Mix N' Play Creation Kit" },
    { id: 'dice', title: 'Squishy Dice', desc: 'Stretch, fill and dot a soft dice you can roll and squeeze.', time: '0:30', level: 'Easy', tags: ['easy', 'squishies', 'mini'], color: '#0ea5e9', dark: '#0369a1', r: -2,
      need: ['Nano tape', 'White clay filling', 'Pink tool or marker for dots'], kit: 'Keychain Squishy Kit' }
  ];
  const PROJECTS = [
    ['Squishies', 'squishies'], ['Keychains', 'mini'], ['Characters', 'characters'], ['Jewelry', 'mini'], ['Mini Creations', 'mini'], ['Advanced', 'inflate']
  ];

  /* ---------- build tutorial cards ---------- */
  const grid = $('#tgrid');
  const playIcon = '<svg aria-hidden="true"><use href="#i-play"/></svg>';
  TUTORIALS.forEach((t) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tcard rv';
    b.dataset.id = t.id;
    b.dataset.tags = t.tags.join(' ');
    b.style.setProperty('--c', t.color);
    b.style.setProperty('--cd', t.dark);
    b.style.setProperty('--r', t.r + 'deg');
    b.setAttribute('aria-label', `Watch ${t.title} tutorial, ${t.time} long`);
    b.innerHTML = `
      <span class="tcard__sticker">
        <span class="tcard__media">
          <img src="assets/img/poster-${t.id}.jpg" alt="" loading="lazy" width="404" height="720">
          <span class="tcard__lvl">${t.level === 'Easy' ? '⭐ ' : '⭐⭐ '}${t.level}</span>
          <span class="tcard__time">▶ ${t.time}</span>
          <span class="tcard__play">${playIcon}</span>
        </span>
        <span class="tcard__body">
          <span class="tcard__title">${t.title}</span>
          <span class="tcard__desc">${t.desc}</span>
          <span class="tcard__cta">${playIcon}Watch &amp; make</span>
        </span>
      </span>`;
    grid.appendChild(b);
  });
  // "more" card
  const more = document.createElement('a');
  more.className = 'tcard tcard--more rv';
  more.href = 'https://www.youtube.com/@BornToPlayBrands/videos';
  more.target = '_blank';
  more.rel = 'noopener';
  more.dataset.tags = 'easy squishies characters inflate mini';
  more.style.setProperty('--c', '#db2777');
  more.style.setProperty('--r', '2deg');
  more.innerHTML = `
    <span class="tcard__sticker">
      <span class="tcard__media">
        <span><svg aria-hidden="true"><use href="#i-yt"/></svg><b>More videos on YouTube!</b><img src="assets/img/char-pig.webp" alt="" loading="lazy" width="200" height="177"></span>
      </span>
      <span class="tcard__body">
        <span class="tcard__title">New every week</span>
        <span class="tcard__desc">Shorts, how-tos and challenges on the Born to Play channel.</span>
        <span class="tcard__cta" style="--cd:#be185d">Open YouTube <svg aria-hidden="true"><use href="#i-ext"/></svg></span>
      </span>
    </span>
    <span class="sr">(opens in a new tab)</span>`;
  grid.appendChild(more);

  /* hover preview (desktop only) */
  if (finePointer && !reduce) {
    $$('.tcard[data-id]').forEach((card) => {
      let v, timer;
      card.addEventListener('mouseenter', () => {
        timer = setTimeout(() => {
          if (!v) {
            v = document.createElement('video');
            v.src = `assets/video/${card.dataset.id}.mp4`;
            v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto';
            v.setAttribute('aria-hidden', 'true');
            $('.tcard__media', card).insertBefore(v, $('.tcard__lvl', card));
          }
          v.currentTime = 4;
          v.play().then(() => card.classList.add('is-preview')).catch(() => {});
        }, 250);
      });
      card.addEventListener('mouseleave', () => {
        clearTimeout(timer);
        card.classList.remove('is-preview');
        if (v) v.pause();
      });
    });
  }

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
  $$('[data-goto]').forEach((a) => a.addEventListener('click', () => applyFilter(a.dataset.goto)));

  /* ---------- modal helpers ---------- */
  let lastFocus = null;
  function openLayer(el, focusEl) {
    lastFocus = document.activeElement;
    el.hidden = false;
    document.body.style.overflow = 'hidden';
    (focusEl || el.querySelector('button, a, input'))?.focus();
  }
  function closeLayer(el) {
    el.hidden = true;
    if (!$$('.player:not([hidden]), .leave:not([hidden]), .search:not([hidden]), .mnav:not([hidden])').length) document.body.style.overflow = '';
    lastFocus?.focus?.();
  }
  function trapFocus(el) {
    el.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const f = $$('a[href], button:not([disabled]), input, video[controls]', el).filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---------- player ---------- */
  const player = $('#player'), plVideo = $('#plVideo');
  trapFocus(player);
  function openPlayer(id) {
    const t = TUTORIALS.find((x) => x.id === id);
    if (!t) return;
    plVideo.innerHTML = `<source src="assets/video/${t.id}.mp4" type="video/mp4"><track kind="captions" srclang="en" label="English" src="assets/captions/${t.id}.vtt" default>`;
    plVideo.poster = `assets/img/poster-${t.id}.jpg`;
    plVideo.load();
    $('#plTitle').textContent = t.title;
    $('#plDesc').textContent = t.desc;
    $('#plMeta').textContent = `▶ ${t.time} · ${t.level}`;
    $('#plNeed').innerHTML = t.need.map((n) => `<li>${n}</li>`).join('') + `<li><b>Kit:</b> ${t.kit}</li>`;
    openLayer(player, $('.player__close', player));
    plVideo.play().catch(() => {});
    if (heroVid && !heroVid.paused) heroVid.pause();
  }
  function closePlayer() {
    plVideo.pause();
    plVideo.removeAttribute('src');
    plVideo.innerHTML = '';
    closeLayer(player);
    if (heroVid && !heroPausedByUser && !reduce) heroVid.play().catch(() => {});
  }
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.tcard[data-id]');
    if (!card) return;
    burst(e.clientX, e.clientY);
    openPlayer(card.dataset.id);
  });
  $('.player__close').addEventListener('click', closePlayer);
  player.addEventListener('click', (e) => { if (e.target === player) closePlayer(); });

  /* ---------- amazon interstitial ---------- */
  const leave = $('#leave'), lvGo = $('#lvGo');
  trapFocus(leave);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-amazon]');
    if (!a) return;
    e.preventDefault();
    lvGo.href = a.href;
    openLayer(leave, $('[data-stay]', leave));
  });
  $('[data-stay]', leave).addEventListener('click', () => closeLayer(leave));
  lvGo.addEventListener('click', () => setTimeout(() => closeLayer(leave), 50));
  leave.addEventListener('click', (e) => { if (e.target === leave) closeLayer(leave); });

  /* ---------- mobile menu ---------- */
  const mnav = $('#mnav'), burger = $('.burger');
  trapFocus(mnav);
  burger.addEventListener('click', () => { burger.setAttribute('aria-expanded', 'true'); openLayer(mnav, $('.mnav__close')); });
  const closeMenu = () => { burger.setAttribute('aria-expanded', 'false'); closeLayer(mnav); };
  $('.mnav__close').addEventListener('click', closeMenu);
  mnav.addEventListener('click', (e) => { if (e.target === mnav || e.target.closest('nav a')) closeMenu(); });

  /* ---------- search ---------- */
  const search = $('#search'), sInput = $('#searchInput'), sRes = $('#searchRes');
  trapFocus(search);
  $$('[data-open-search]').forEach((b) => b.addEventListener('click', () => {
    if (!mnav.hidden) closeMenu();
    openLayer(search, sInput); renderSearch('');
  }));
  $('[data-close-search]').addEventListener('click', () => closeLayer(search));
  search.addEventListener('click', (e) => { if (e.target === search) closeLayer(search); });
  $$('[data-q]').forEach((b) => b.addEventListener('click', () => { sInput.value = b.dataset.q; renderSearch(b.dataset.q); sInput.focus(); }));
  sInput.addEventListener('input', () => renderSearch(sInput.value));
  function renderSearch(q) {
    q = q.trim().toLowerCase();
    const tuts = TUTORIALS.filter((t) => !q || (t.title + ' ' + t.desc + ' ' + t.tags.join(' ')).toLowerCase().includes(q));
    const projs = PROJECTS.filter(([n, f]) => q && (n + ' ' + f).toLowerCase().includes(q));
    if (!tuts.length && !projs.length) { sRes.innerHTML = `<li class="search__empty">No matches yet — try “squishy” or “bunny”.</li>`; return; }
    sRes.innerHTML =
      tuts.map((t) => `<li><button type="button" data-play="${t.id}"><img src="assets/img/poster-${t.id}.jpg" alt=""><span>${t.title}<small>Tutorial · ${t.time} · ${t.level}</small></span></button></li>`).join('') +
      projs.map(([n, f]) => `<li><a href="#tutorials" data-proj="${f}"><img src="assets/img/char-group.webp" alt=""><span>${n}<small>Project type</small></span></a></li>`).join('');
  }
  sRes.addEventListener('click', (e) => {
    const p = e.target.closest('[data-play]'), pr = e.target.closest('[data-proj]');
    if (p) { closeLayer(search); openPlayer(p.dataset.play); }
    if (pr) { applyFilter(pr.dataset.proj); closeLayer(search); }
  });

  /* ---------- esc ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!leave.hidden) closeLayer(leave);
    else if (!player.hidden) closePlayer();
    else if (!search.hidden) closeLayer(search);
    else if (!mnav.hidden) closeMenu();
  });

  /* ---------- hero video toggle ---------- */
  const heroVid = $('#heroVid'), vt = $('.vidtoggle');
  let heroPausedByUser = false;
  if (reduce) { heroVid.removeAttribute('autoplay'); heroVid.pause(); vt.setAttribute('aria-pressed', 'true'); vt.setAttribute('aria-label', 'Play background video'); heroPausedByUser = true; }
  vt.addEventListener('click', () => {
    if (heroVid.paused) { heroVid.play(); heroPausedByUser = false; vt.setAttribute('aria-pressed', 'false'); vt.setAttribute('aria-label', 'Pause background video'); }
    else { heroVid.pause(); heroPausedByUser = true; vt.setAttribute('aria-pressed', 'true'); vt.setAttribute('aria-label', 'Play background video'); }
  });
  // pause hero when off-screen (saves battery)
  new IntersectionObserver(([en]) => {
    if (heroPausedByUser || !player.hidden) return;
    en.isIntersecting ? heroVid.play().catch(() => {}) : heroVid.pause();
  }).observe(heroVid);

  /* ---------- gallery marquee (duplicate for loop) ---------- */
  const track = $('#galTrack');
  $$('.snap img', track).forEach((img) => { if (+img.getAttribute('width') > +img.getAttribute('height')) img.parentElement.style.setProperty('--ar', '4/3'); });
  if (!reduce) $$('.snap', track).forEach((li) => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); $('img', c).alt = ''; track.appendChild(c); });

  /* ---------- reveal on scroll ---------- */
  $$('.perk, .bln, .pcard, .sec-head, .tips__in, .crew__card').forEach((el) => el.classList.add('rv'));
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });
  } else $$('.rv').forEach((el) => el.classList.add('in'));

  /* ---------- header shadow, active nav, sticky buy ---------- */
  const hdr = $('.hdr'), sticky = $('.stickybuy'), prods = $('#products');
  const onScroll = () => {
    hdr.classList.toggle('is-scrolled', scrollY > 10);
    const r = prods.getBoundingClientRect();
    sticky.classList.toggle('is-hidden', scrollY < 300 || (r.top < innerHeight && r.bottom > 0));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const navLinks = $$('.hdr__nav a');
  const navIO = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['tutorials', 'projects', 'tips', 'products', 'gallery', 'about'].forEach((id) => { const el = document.getElementById(id); el && navIO.observe(el); });

  /* ---------- signup ---------- */
  $('#crewForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#crewEmail'), age = $('#crewAge'), msg = $('#crewMsg');
    msg.className = 'crew__msg';
    if (!email.value || !email.checkValidity()) { msg.textContent = 'Please enter a valid email address.'; msg.classList.add('err'); email.focus(); return; }
    if (!age.checked) { msg.textContent = 'Please confirm you are a parent, guardian or adult 18+.'; msg.classList.add('err'); age.focus(); return; }
    msg.textContent = '🎉 Welcome to the Crew! Check your inbox to confirm.'; msg.classList.add('ok');
    const r = e.submitter?.getBoundingClientRect?.(); if (r) burst(r.left + r.width / 2, r.top + r.height / 2, 22);
    e.target.reset();
  });

  /* ---------- sparkle burst & trail ---------- */
  const COLORS = ['#ff6fb5', '#ffb347', '#ffd23f', '#4fd1c5', '#38bdf8', '#8b5cf6'];
  function burst(x, y, n = 14) {
    if (reduce || !x) return;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'burst';
      const a = (Math.PI * 2 * i) / n, d = 40 + Math.random() * 50;
      s.style.cssText = `left:${x}px;top:${y}px;--c:${COLORS[i % COLORS.length]};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px`;
      document.body.appendChild(s);
      s.addEventListener('animationend', () => s.remove());
    }
  }
  $$('.squish, .bln, .fchip').forEach((el) => el.addEventListener('click', (e) => burst(e.clientX, e.clientY, 10)));

  if (finePointer && !reduce) {
    let last = 0;
    addEventListener('pointermove', (e) => {
      const now = performance.now();
      if (now - last < 45) return;
      last = now;
      const s = document.createElement('span');
      s.className = 'trail';
      s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--c:${COLORS[(Math.random() * COLORS.length) | 0]};--dx:${(Math.random() - .5) * 30}px;--dy:${10 + Math.random() * 20}px`;
      s.innerHTML = '<svg><use href="#i-spark"/></svg>';
      document.body.appendChild(s);
      s.addEventListener('animationend', () => s.remove());
    }, { passive: true });
  }
})();
