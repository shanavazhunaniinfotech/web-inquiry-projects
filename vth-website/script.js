/* Vocational Training Hub · website redesign (design preview)
   One script for the main site and the sector hub template. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SECTORS = window.VTH_SECTORS || [];
  const isSector = document.body.classList.contains('pg-sector');
  const root = isSector ? '../' : '';
  const hubHref = slug => (isSector ? 'index.html' : 'sector/index.html') + '?s=' + slug;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* topic → icon */
  const ICONS = [
    [/first aid|life support|medical/i, 'first-aid-kit'], [/medication/i, 'pill'], [/dementia|mental health|self-harm/i, 'brain'],
    [/infection/i, 'hand-soap'], [/mental capacity|legal|court/i, 'scales'], [/health & safety/i, 'hard-hat'], [/end of life/i, 'flower-lotus'],
    [/moving/i, 'person-simple-walk'], [/eyfs/i, 'baby'], [/development/i, 'plant'], [/food/i, 'bowl-food'], [/send|autism/i, 'puzzle-piece'],
    [/behaviour/i, 'smiley'], [/trauma|attachment/i, 'heart-half'], [/exploitation|county lines/i, 'warning-octagon'], [/domestic/i, 'house-line'],
    [/assessment|risk/i, 'clipboard-text'], [/early help|therapeutic|family/i, 'hand-heart'], [/record|recording/i, 'note-pencil'],
    [/de-escalation/i, 'hand-palm'], [/regulations|working together/i, 'book-open-text'], [/online safety/i, 'shield-warning'], [/prevent/i, 'eye'],
    [/safer caring|placement|housing|homes/i, 'house'], [/pathway/i, 'path'], [/independent/i, 'key'], [/financial/i, 'wallet'],
    [/education & employment/i, 'briefcase'], [/reflective/i, 'chat-circle-text'], [/safeguard/i, 'shield-check']
  ];
  const iconFor = t => (ICONS.find(([re]) => re.test(t)) || [0, 'book-open'])[1];

  /* ---------- header / nav ---------- */
  const hdr = $('#hdr');
  const onScroll = () => hdr && hdr.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  $$('.has-mega').forEach(item => {
    const btn = $('.nav-link', item);
    let t;
    const open = v => { $$('.has-mega.open').forEach(o => { if (o !== item) { o.classList.remove('open'); $('.nav-link', o).setAttribute('aria-expanded', 'false'); } }); item.classList.toggle('open', v); btn.setAttribute('aria-expanded', v); };
    item.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover)').matches) { clearTimeout(t); open(true); } });
    item.addEventListener('mouseleave', () => { t = setTimeout(() => open(false), 140); });
    btn.addEventListener('click', () => open(matchMedia('(hover: hover)').matches ? true : !item.classList.contains('open')));
    $$('a', item).forEach(a => a.addEventListener('click', () => open(false)));
  });
  document.addEventListener('click', e => { if (!e.target.closest('.has-mega')) $$('.has-mega.open').forEach(o => { o.classList.remove('open'); $('.nav-link', o).setAttribute('aria-expanded', 'false'); }); });

  const burger = $('#burger'), drawer = $('#drawer');
  const setDrawer = v => { burger.setAttribute('aria-expanded', v); burger.setAttribute('aria-label', v ? 'Close menu' : 'Open menu'); drawer.hidden = !v; document.body.style.overflow = v ? 'hidden' : ''; };
  burger && burger.addEventListener('click', () => setDrawer(drawer.hidden));
  drawer && drawer.addEventListener('click', e => { if (e.target.closest('a')) setDrawer(false); });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    $$('.has-mega.open').forEach(o => o.classList.remove('open'));
    if (drawer && !drawer.hidden) setDrawer(false);
    closeModal();
    const hm = $('#hubMenu'); if (hm && !hm.hidden) { hm.hidden = true; $('#hubBtn').setAttribute('aria-expanded', 'false'); }
  });

  /* ---------- shared sector lists ---------- */
  function sectorLinks(exclude) {
    const list = SECTORS.filter(s => s.slug !== exclude);
    const mega = $('#megaSectorList');
    if (mega) mega.innerHTML = list.map(s => `<a href="${hubHref(s.slug)}" style="--c:${s.c1}"><img src="${root}img/logos/${s.slug}.svg" alt="" width="38" height="38" /><span><b>${esc(s.name)}</b><span>${esc(s.courses)} courses</span></span></a>`).join('');
    const dr = $('#drawerSectors');
    if (dr) dr.innerHTML = list.map(s => `<a href="${hubHref(s.slug)}"><img src="${root}img/logos/${s.slug}.svg" alt="" width="28" height="28" />${esc(s.name)}</a>`).join('');
    const ft = $('#ftrSectors');
    if (ft) ft.innerHTML = list.map(s => `<a href="${hubHref(s.slug)}"><i class="sd" style="--c:${s.c2}"></i>${esc(s.name)}</a>`).join('');
  }

  /* ---------- reveal + counters ---------- */
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  const watchReveal = () => $$('.rv:not(.in)').forEach((r, i) => { r.style.transitionDelay = (i % 4) * 70 + 'ms'; rio.observe(r); });
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const b = e.target, end = +b.dataset.count, t0 = performance.now();
    const step = n => { const k = Math.min(1, (n - t0) / 1500), v = Math.round(end * (1 - Math.pow(1 - k, 3))); b.textContent = v.toLocaleString('en-GB'); if (k < 1) requestAnimationFrame(step); };
    reduced ? (b.textContent = end.toLocaleString('en-GB')) : requestAnimationFrame(step);
    cio.unobserve(b);
  }), { threshold: .5 });
  $$('[data-count]').forEach(b => cio.observe(b));

  /* ---------- modal ---------- */
  const vm = $('#videoModal');
  function closeModal() { if (vm && !vm.hidden) { vm.hidden = true; document.body.style.overflow = ''; } }
  $('#playBtn') && $('#playBtn').addEventListener('click', () => { vm.hidden = false; document.body.style.overflow = 'hidden'; $('.x', vm).focus(); });
  vm && $$('[data-close]', vm).forEach(b => b.addEventListener('click', closeModal));

  /* =========================================================
     MAIN SITE
     ========================================================= */
  if (!isSector) {
    sectorLinks();

    // hero finder
    const sel = $('#finderSel'), dot = $('#finderDot');
    sel.innerHTML = SECTORS.map(s => `<option value="${s.slug}">${esc(s.name)}</option>`).join('');
    const syncDot = () => { const s = SECTORS.find(x => x.slug === sel.value); dot.style.setProperty('--fd', s.c2); };
    sel.addEventListener('change', syncDot); syncDot();
    $('#finder').addEventListener('submit', e => { e.preventDefault(); location.href = hubHref(sel.value); });

    // sector explorer
    const list = $('#sxList'), card = $('#sxCard');
    list.innerHTML = SECTORS.map((s, i) => `<button class="sx-btn" role="tab" type="button" aria-selected="${i === 0}" data-i="${i}" style="--c:${s.c1}"><img src="img/logos/${s.slug}.svg" alt="" width="40" height="40" /><span><b>${esc(s.name)}</b><span>${esc(s.who)}</span></span><i class="ph-bold ph-arrow-right" aria-hidden="true"></i></button>`).join('');
    let cur = -1;
    function showSector(i, instant) {
      if (i === cur) return; cur = i;
      const s = SECTORS[i];
      $$('.sx-btn', list).forEach(b => b.setAttribute('aria-selected', +b.dataset.i === i));
      const apply = () => {
        card.style.setProperty('--cc', s.c1);
        card.style.setProperty('--s2', s.c2);
        $('#sxImg').src = `img/sectors/${s.slug}.jpg`;
        $('#sxImg').alt = '';
        $('#sxWords').innerHTML = s.words.map(w => `<span>${esc(w)}</span>`).join('');
        $('#sxLogo').src = `img/logos/${s.slug}.svg`;
        $('#sxK').textContent = s.hub;
        $('#sxT').textContent = s.name + ' training';
        $('#sxCount').textContent = s.courses + ' courses';
        $('#sxD').textContent = s.desc;
        $('#sxTopics').innerHTML = s.topics.slice(0, 5).map(t => `<li><i class="ph-fill ph-${iconFor(t)}" aria-hidden="true"></i>${esc(t)}</li>`).join('');
        $('#sxGo').href = hubHref(s.slug);
        $('#sxGo span').textContent = `Visit the ${s.name} hub`;
        card.classList.remove('swap');
      };
      if (instant) return apply();
      card.classList.add('swap'); setTimeout(apply, 220);
    }
    list.addEventListener('click', e => { const b = e.target.closest('.sx-btn'); b && showSector(+b.dataset.i); });
    list.addEventListener('mouseover', e => { const b = e.target.closest('.sx-btn'); if (b && matchMedia('(hover: hover) and (min-width: 961px)').matches) showSector(+b.dataset.i); });
    list.addEventListener('keydown', e => {
      if (!/Arrow(Up|Down|Left|Right)/.test(e.key)) return;
      e.preventDefault();
      const n = (cur + (/Up|Left/.test(e.key) ? -1 : 1) + SECTORS.length) % SECTORS.length;
      showSector(n); $(`.sx-btn[data-i="${n}"]`, list).focus();
    });
    showSector(0, true);

    // pillars autoplay
    const pl = $('.pl'), tabs = $$('.pl-tab'), panels = $$('.pl-panel');
    let pi = 0;
    function showPillar(i) {
      pi = i;
      tabs.forEach(t => t.setAttribute('aria-selected', +t.dataset.p === i));
      panels.forEach(p => p.classList.toggle('on', +p.dataset.p === i));
    }
    tabs.forEach(t => {
      t.addEventListener('click', () => showPillar(+t.dataset.p));
      $('.pl-bar i', t).addEventListener('animationend', () => { if (t.getAttribute('aria-selected') === 'true') showPillar((pi + 1) % tabs.length); });
    });
    pl.addEventListener('mouseenter', () => pl.classList.add('paused'));
    pl.addEventListener('mouseleave', () => pl.classList.remove('paused'));
    if (reduced) pl.classList.add('paused');

    // verify certificate (demo)
    $('#verifyForm').addEventListener('submit', e => {
      e.preventDefault();
      const v = $('#certIn').value.trim().toUpperCase(), r = $('#tvRes');
      r.hidden = false;
      if (/^VTH-?\d{6}$/.test(v)) { r.className = 'tv-res'; r.innerHTML = '<i class="ph-fill ph-seal-check"></i>Valid certificate &middot; Safeguarding Adults L2 &middot; issued 14 Nov 2026'; }
      else { r.className = 'tv-res no'; r.innerHTML = '<i class="ph-fill ph-warning-circle"></i>We couldn&rsquo;t find that one. Try the format VTH-123456.'; }
    });
  }

  /* =========================================================
     SECTOR HUB TEMPLATE
     ========================================================= */
  if (isSector) {
    const FORMATS = ['Online', 'Online', 'Virtual', 'Online', 'At venue', 'Online', 'Virtual', 'Online'];
    const LEVELS = ['Level 2', 'Level 3', 'Introduction', 'Level 2', 'Practical', 'Level 3', 'Advanced', 'Refresher'];
    const MINS = ['1.5 hrs', '2 hrs', '3 hr live', '1 hr', 'Half day', '2.5 hrs', '3 hr live', '45 mins'];
    const CPH = ['slide3', 'interactive', 'slide2', 'accessibility', 'mission3', 'experts'];
    let S = null, fmt = 'all';

    function apply(slug, push) {
      S = SECTORS.find(s => s.slug === slug) || SECTORS[0];
      const d = document.documentElement;
      d.style.setProperty('--s', S.c1); d.style.setProperty('--s2', S.c2);
      document.title = `${S.hub} · Part of Vocational Training Hub`;
      $('#themeColor').setAttribute('content', S.c1);
      $('#favicon').href = `../img/logos/${S.slug}.svg`;
      ['#hubLogo', '#pillLogo', '#ringLogo', '#ftrLogo'].forEach(id => ($(id).src = `../img/logos/${S.slug}.svg`));
      const img = $('#sImg'); img.style.opacity = 0; setTimeout(() => { img.src = `../img/sectors/${S.slug}.jpg`; img.onload = () => (img.style.opacity = 1); }, 180);
      $$('[data-hub]').forEach(n => (n.src = `../img/hub/${S.slug}/${n.dataset.hub}.jpg`));
      const short = S.hub.replace(/^The /, '').replace(/ Training Hub$/, '');
      const map = {
        hub: S.hub, short, who: S.who, head: S.head, desc: S.desc, courses: S.courses, topicsLead: S.topicsLead, why0: S.why0,
        quote: S.quote, qby: S.qby, qrole: S.qrole, qinit: S.qby.split(' ').map(w => w[0]).join('').slice(0, 2), cta: S.cta, topic0: S.topics[0]
      };
      $$('[data-s]').forEach(n => { const v = map[n.dataset.s]; if (v != null) n.textContent = v; });
      $('#sWords').innerHTML = S.words.map(w => `<span>${esc(w)}</span>`).join('');
      $('#ctaWords').innerHTML = [...S.words, ...S.words].slice(0, 4).map(w => `<span>${esc(w)}</span>`).join('');
      $('#qStats').innerHTML = S.st.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('');
      $('#tgrid').innerHTML = S.topics.map(t => `<a class="topic rv" href="#courses"><span class="t-ic"><i class="ph-fill ph-${iconFor(t)}" aria-hidden="true"></i></span><h3>${esc(t)}</h3><span class="link">View courses <i class="ph-bold ph-arrow-right" aria-hidden="true"></i></span></a>`).join('');
      renderCourses();
      sectorLinks(S.slug);
      $('#hubMenu').innerHTML = SECTORS.map(s => `<a href="index.html?s=${s.slug}"${s.slug === S.slug ? ' aria-current="page"' : ''}><img src="../img/logos/${s.slug}.svg" alt="" width="28" height="28" />${esc(s.name)}</a>`).join('');
      $('#psDots').innerHTML = SECTORS.map(s => `<button type="button" role="radio" aria-checked="${s.slug === S.slug}" aria-label="${esc(s.name)}" title="${esc(s.name)}" data-slug="${s.slug}" style="--c:${s.c2}"></button>`).join('');
      const v2 = $('#toV2'); if (v2) v2.href = '../v2/sector/index.html?s=' + S.slug;
      if (push) history.replaceState(null, '', '?s=' + S.slug);
      watchReveal();
    }

    function renderCourses() {
      const q = ($('#cq').value || '').trim().toLowerCase();
      const all = S.topics.map((t, i) => ({ t: (i % 3 === 2 ? 'Understanding ' : '') + t, f: FORMATS[i], lv: LEVELS[i], m: MINS[i], free: i === 0 || i === 3, i: iconFor(t) }));
      const list = all.filter(c => (fmt === 'all' || c.f === fmt) && (!q || c.t.toLowerCase().includes(q))).slice(0, 6);
      $('#cgrid').innerHTML = list.map((c, k) => `<article class="course" style="animation-delay:${k * 60}ms">
        <div class="c-top"><img class="c-ph" src="../img/hub/${S.slug}/${CPH[k % CPH.length]}.jpg" alt="" loading="lazy" /><span class="c-badge"><i class="ph-fill ph-${c.f === 'Online' ? 'laptop' : c.f === 'Virtual' ? 'video-camera' : 'users-three'}" aria-hidden="true"></i>${c.f}</span>${c.free ? '<span class="c-free">Free</span>' : ''}<i class="ph-fill ph-${c.i}" aria-hidden="true"></i></div>
        <div class="c-body"><h3>${esc(c.t)}</h3><p class="c-meta"><span><i class="ph-bold ph-clock" aria-hidden="true"></i>${c.m}</span><span><i class="ph-bold ph-chart-bar" aria-hidden="true"></i>${c.lv}</span><span><i class="ph-bold ph-medal" aria-hidden="true"></i>CPD</span></p>
        <div class="c-foot"><b>${c.free ? 'Free with an account' : c.f === 'At venue' ? 'Request a price' : 'From 1 credit'}</b><span class="c-go"><i class="ph-bold ph-arrow-right" aria-hidden="true"></i></span></div></div>
      </article>`).join('');
      $('#cempty').hidden = list.length > 0;
    }
    $('#cq').addEventListener('input', renderCourses);
    $$('.cf button').forEach(b => b.addEventListener('click', () => { fmt = b.dataset.f; $$('.cf button').forEach(x => x.setAttribute('aria-selected', x === b)); renderCourses(); }));

    // hub switcher + preview dots
    const hubBtn = $('#hubBtn'), hubMenu = $('#hubMenu');
    hubBtn.addEventListener('click', e => { e.stopPropagation(); hubMenu.hidden = !hubMenu.hidden; hubBtn.setAttribute('aria-expanded', !hubMenu.hidden); });
    document.addEventListener('click', e => { if (!e.target.closest('.hub-switch')) { hubMenu.hidden = true; hubBtn.setAttribute('aria-expanded', 'false'); } });
    $('#psDots').addEventListener('click', e => { const b = e.target.closest('button'); if (b) apply(b.dataset.slug, true); });

    // sign-up form
    const jf = $('#joinForm');
    $$('input[name="who"]', jf).forEach(r => r.addEventListener('change', () => jf.classList.toggle('learner', r.value === 'learner' && r.checked)));
    jf.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      $$('input[required]', jf).forEach(i => { const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.classList.toggle('bad', bad); if (bad && ok) { i.focus(); ok = false; } });
      if (ok) { $('#joinOk').hidden = false; $('button[type="submit"]', jf).hidden = true; }
    });

    // friendly sign-up nudge, shown after scrolling (instead of an instant pop-up)
    const nudge = $('#nudge');
    let nudged = sessionStorage.getItem('vthNudge') === 'x';
    addEventListener('scroll', () => {
      if (nudged) return;
      const p = scrollY / (document.documentElement.scrollHeight - innerHeight);
      if (p > .35) { nudged = true; nudge.hidden = false; }
    }, { passive: true });
    new IntersectionObserver(([e]) => nudge.classList.toggle('away', e.isIntersecting), { threshold: .1 }).observe($('#join'));
    $('#nudgeX').addEventListener('click', () => { nudge.hidden = true; sessionStorage.setItem('vthNudge', 'x'); });
    $('a', nudge).addEventListener('click', () => { nudge.hidden = true; sessionStorage.setItem('vthNudge', 'x'); });

    apply(new URLSearchParams(location.search).get('s') || 'adult-care');
  }

  watchReveal();
})();
