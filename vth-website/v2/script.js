/* Vocational Training Hub · website V2 (design preview)
   One script for the V2 main site and the V2 sector hub template. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = () => matchMedia('(hover: hover)').matches;
  const SECTORS = window.VTH_SECTORS || [];
  const isSector = document.body.classList.contains('pg-sector');
  const img = isSector ? '../../img/' : '../img/';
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

  /* ---------- header ---------- */
  const hdr = $('#hdr');
  const onScroll = () => hdr && hdr.classList.toggle('scrolled', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const closeMegas = except => $$('.has-mega.open').forEach(o => { if (o !== except) { o.classList.remove('open'); $('.nav-link', o).setAttribute('aria-expanded', 'false'); } });
  $$('.has-mega').forEach(item => {
    const btn = $('.nav-link', item);
    let t;
    const open = v => { closeMegas(item); item.classList.toggle('open', v); btn.setAttribute('aria-expanded', v); };
    item.addEventListener('mouseenter', () => { if (canHover()) { clearTimeout(t); open(true); } });
    item.addEventListener('mouseleave', () => { t = setTimeout(() => open(false), 160); });
    btn.addEventListener('click', () => open(canHover() ? true : !item.classList.contains('open')));
    item.addEventListener('click', e => { if (e.target.closest('a')) open(false); });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.has-mega')) closeMegas(); });

  const burger = $('#burger'), drawer = $('#drawer');
  const setDrawer = v => {
    burger.setAttribute('aria-expanded', v); burger.setAttribute('aria-label', v ? 'Close menu' : 'Open menu');
    if (v) { drawer.hidden = false; requestAnimationFrame(() => drawer.classList.add('show')); }
    else { drawer.classList.remove('show'); setTimeout(() => { if (!drawer.classList.contains('show')) drawer.hidden = true; }, 300); }
    document.body.style.overflow = v ? 'hidden' : '';
  };
  burger && burger.addEventListener('click', () => setDrawer(burger.getAttribute('aria-expanded') !== 'true'));
  drawer && drawer.addEventListener('click', e => { if (e.target.closest('a')) setDrawer(false); });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    closeMegas();
    if (burger && burger.getAttribute('aria-expanded') === 'true') setDrawer(false);
    closeModal();
    const hp = $('#hubPick'); if (hp) { hp.classList.remove('open'); $('#hubBtn').setAttribute('aria-expanded', 'false'); }
  });

  /* ---------- shared sector lists ---------- */
  function sectorLinks(exclude) {
    const list = SECTORS.filter(s => s.slug !== exclude);
    const mega = $('#megaSectorList');
    if (mega) mega.innerHTML = list.map(s => `<a href="${hubHref(s.slug)}" style="--c:${s.c1}"><img src="${img}logos/${s.slug}.svg" alt="" width="40" height="40" /><span><b>${esc(s.name)}</b><small>${esc(s.courses)} courses</small></span></a>`).join('');
    const dr = $('#drawerSectors');
    if (dr) dr.innerHTML = list.map(s => `<a href="${hubHref(s.slug)}"><img src="${img}logos/${s.slug}.svg" alt="" width="32" height="32" />${esc(s.name)}</a>`).join('');
    const ft = $('#ftrSectors');
    if (ft) ft.innerHTML = list.map(s => `<a href="${hubHref(s.slug)}">${esc(s.name)}</a>`).join('');
  }

  /* ---------- reveal + counters ---------- */
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  const watchReveal = () => $$('.rv:not(.in)').forEach((r, i) => { r.style.setProperty('--d', (i % 4) * 80 + 'ms'); rio.observe(r); });
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const b = e.target, end = +b.dataset.count, t0 = performance.now();
    const step = n => { const k = Math.min(1, (n - t0) / 1600), v = Math.round(end * (1 - Math.pow(1 - k, 3))); b.textContent = v.toLocaleString('en-GB'); if (k < 1) requestAnimationFrame(step); };
    reduced ? (b.textContent = end.toLocaleString('en-GB')) : requestAnimationFrame(step);
    cio.unobserve(b);
  }), { threshold: .5 });
  $$('[data-count]').forEach(b => cio.observe(b));

  /* ---------- video modal ---------- */
  const vm = $('#videoModal');
  function closeModal() { if (vm && !vm.hidden) { vm.hidden = true; document.body.style.overflow = ''; } }
  $('#playBtn') && $('#playBtn').addEventListener('click', () => { vm.hidden = false; document.body.style.overflow = 'hidden'; $('.x', vm).focus(); });
  vm && $$('[data-close]', vm).forEach(b => b.addEventListener('click', closeModal));

  /* =========================================================
     MAIN SITE
     ========================================================= */
  if (!isSector) {
    sectorLinks();

    // hero finder: logo + tint follow the chosen sector
    const sel = $('#finderSel'), fic = $('#finderIc'), flogo = $('#finderLogo');
    sel.innerHTML = SECTORS.map(s => `<option value="${s.slug}">${esc(s.name)}</option>`).join('');
    const sync = anim => {
      const s = SECTORS.find(x => x.slug === sel.value);
      flogo.src = `${img}logos/${s.slug}.svg`;
      fic.style.background = `color-mix(in srgb, ${s.c1} 10%, #fff)`;
      if (anim) { fic.classList.remove('pop'); void fic.offsetWidth; fic.classList.add('pop'); }
    };
    sel.addEventListener('change', () => sync(true)); sync();
    $('#finder').addEventListener('submit', e => { e.preventDefault(); location.href = hubHref(sel.value); });

    // expanding sector panels
    const acc = $('#acc');
    acc.innerHTML = SECTORS.map((s, i) => `<div class="pan${i === 0 ? ' on' : ''}" role="tab" tabindex="${i === 0 ? 0 : -1}" aria-selected="${i === 0}" aria-label="${esc(s.name)}" data-i="${i}" style="--c:${s.c1};--c2:${s.c2}">
      <div class="pan-img"><img src="${img}sectors/${s.slug}.jpg" alt="" width="720" height="480" loading="lazy" /></div>
      <span class="pan-logo"><img src="${img}logos/${s.slug}.svg" alt="" width="34" height="34" /></span>
      <span class="pan-v">${esc(s.name)}<small>${esc(s.courses)}</small></span>
      <span class="pan-num">0${i + 1} / 09</span>
      <div class="pan-body">
        <p class="pan-k"><i class="ph-fill ph-globe-simple" aria-hidden="true"></i>${esc(s.domain)}</p>
        <h3>${esc(s.name)}</h3>
        <p class="pan-words">${s.words.map(esc).join(' ')}</p>
        <p class="pan-d">${esc(s.who)} ${esc(s.topicsLead.replace(/^Training for [^—]*— ?/, ''))}</p>
        <div class="pan-tags">${s.topics.slice(0, 5).map(t => `<span>${esc(t)}</span>`).join('')}</div>
        <div class="pan-foot"><a class="btn btn-w" href="${hubHref(s.slug)}"><span>Visit the hub</span><i class="ph-bold ph-arrow-right" aria-hidden="true"></i></a><span class="pan-cnt"><b>${esc(s.courses)}</b>specialist courses</span></div>
      </div>
    </div>`).join('');
    const pans = $$('.pan', acc);
    let cur = 0, hoverT;
    const show = (i, focus) => {
      if (i === cur) return; cur = i;
      pans.forEach((p, k) => { const on = k === i; p.classList.toggle('on', on); p.setAttribute('aria-selected', on); p.tabIndex = on ? 0 : -1; });
      if (focus) pans[i].focus();
    };
    const wide = () => matchMedia('(min-width: 821px)').matches;
    acc.addEventListener('click', e => { const p = e.target.closest('.pan'); if (p && wide() && !e.target.closest('a')) show(+p.dataset.i); });
    acc.addEventListener('mouseover', e => { const p = e.target.closest('.pan'); if (!p || !wide() || !canHover()) return; clearTimeout(hoverT); hoverT = setTimeout(() => show(+p.dataset.i), 90); });
    acc.addEventListener('mouseleave', () => clearTimeout(hoverT));
    acc.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.classList.contains('pan')) { location.href = hubHref(SECTORS[+e.target.dataset.i].slug); return; }
      if (!/Arrow(Left|Right)/.test(e.key)) return;
      e.preventDefault(); show((cur + (e.key === 'ArrowLeft' ? -1 : 1) + SECTORS.length) % SECTORS.length, true);
    });

    // delivery tabs with sliding glider
    const seg = $('.seg-tabs'), glider = $('.seg-glider', seg), segBtns = $$('button', seg), ways = $$('.way');
    const place = b => { glider.style.width = b.offsetWidth + 'px'; glider.style.transform = `translateX(${b.offsetLeft}px)`; };
    const setWay = i => {
      segBtns.forEach(b => b.setAttribute('aria-selected', +b.dataset.w === i));
      ways.forEach(w => w.classList.toggle('on', +w.dataset.w === i));
      place(segBtns[i]);
    };
    segBtns.forEach(b => b.addEventListener('click', () => setWay(+b.dataset.w)));
    seg.addEventListener('keydown', e => {
      if (!/Arrow(Left|Right)/.test(e.key)) return;
      const i = segBtns.findIndex(b => b.getAttribute('aria-selected') === 'true');
      const n = (i + (e.key === 'ArrowLeft' ? -1 : 1) + 3) % 3; setWay(n); segBtns[n].focus();
    });
    const replace = () => place(segBtns.find(b => b.getAttribute('aria-selected') === 'true'));
    addEventListener('resize', replace); document.fonts && document.fonts.ready.then(replace); replace();

    // sector logos orbiting the CTA
    $('#orbit').innerHTML = SECTORS.map((s, i) => `<span style="--a:${i * 40}deg"><img src="${img}logos/${s.slug}.svg" alt="" width="42" height="42" /></span>`).join('');

    // verify certificate (demo)
    $('#verifyForm').addEventListener('submit', e => {
      e.preventDefault();
      const v = $('#certIn').value.trim().toUpperCase(), r = $('#tvRes');
      r.hidden = false;
      if (/^VTH-?\d{6}$/.test(v)) { r.className = 'tv-res ok'; r.innerHTML = '<i class="ph-fill ph-seal-check"></i>Valid &middot; Safeguarding Adults L2 &middot; issued 14 Nov 2026'; }
      else { r.className = 'tv-res bad'; r.innerHTML = '<i class="ph-fill ph-warning-circle"></i>Not found. Try the format VTH-123456.'; }
    });
  }

  /* =========================================================
     SECTOR HUB TEMPLATE
     ========================================================= */
  if (isSector) {
    const FORMATS = ['Online', 'Online', 'Virtual', 'Online', 'At venue', 'Online', 'Virtual', 'Online'];
    const LEVELS = ['Level 2', 'Level 3', 'Introduction', 'Level 2', 'Practical', 'Level 3', 'Advanced', 'Refresher'];
    const MINS = ['1.5 hrs', '2 hrs', '3 hr live', '1 hr', 'Half day', '2.5 hrs', '3 hr live', '45 mins'];
    const FIC = { Online: 'laptop', Virtual: 'video-camera', 'At venue': 'users-three' };
    let S = null, fmt = 'all';

    function apply(slug, push) {
      S = SECTORS.find(s => s.slug === slug) || SECTORS[0];
      const d = document.documentElement;
      d.style.setProperty('--s', S.c1); d.style.setProperty('--s2', S.c2);
      document.title = `${S.hub} · Part of Vocational Training Hub`;
      $('#themeColor').setAttribute('content', S.c1);
      $('#favicon').href = `${img}logos/${S.slug}.svg`;
      $$('[data-logo]').forEach(n => (n.src = `${img}logos/${S.slug}.svg`));
      const pic = $('#sImg'); pic.style.opacity = 0;
      setTimeout(() => { pic.onload = () => (pic.style.opacity = 1); pic.src = `${img}sectors/${S.slug}.jpg`; }, 160);
      const short = S.hub.replace(/^The /, '').replace(/ Training Hub$/, '');
      const map = {
        hub: S.hub, short, name: S.name, head: S.head, desc: S.desc, courses: S.courses, who: S.who, topicsLead: S.topicsLead, why0: S.why0,
        quote: S.quote, qby: S.qby, qrole: S.qrole, qinit: S.qby.split(' ').map(w => w[0]).join('').slice(0, 2), cta: S.cta, domain: S.domain
      };
      $$('[data-s]').forEach(n => { const v = map[n.dataset.s]; if (v != null) n.textContent = v; });
      $('#sWords').innerHTML = S.words.map(w => `<span>${esc(w)}</span>`).join('');
      $('#ctaWords').innerHTML = S.words.map(w => `<span>${esc(w)}</span>`).join('');
      $('#shStats').innerHTML = S.st.map(([n, l]) => `<div><b>${esc(n)}</b>${esc(l)}</div>`).join('');
      $('#qStats').innerHTML = S.st.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('') + `<div><b>${esc(S.courses)}</b><span>Courses</span></div>`;
      $('#tpList').innerHTML = S.topics.map(t => `<li class="rv"><i class="ph-fill ph-${iconFor(t)}" aria-hidden="true"></i><b>${esc(t)}</b><span>View courses<i class="ph-bold ph-arrow-up-right" aria-hidden="true"></i></span></li>`).join('');
      renderCourses();
      sectorLinks(S.slug);
      $('#hubMenu').innerHTML = SECTORS.map(s => `<a href="index.html?s=${s.slug}" style="--c:${s.c1}"${s.slug === S.slug ? ' aria-current="page"' : ''}><img src="${img}logos/${s.slug}.svg" alt="" width="30" height="30" />${esc(s.name)}</a>`).join('');
      $('#psDots').innerHTML = SECTORS.map(s => `<a href="index.html?s=${s.slug}" data-slug="${s.slug}" title="${esc(s.name)}" aria-label="${esc(s.name)}"${s.slug === S.slug ? ' aria-current="page"' : ''}><img src="${img}logos/${s.slug}.svg" alt="" width="22" height="22" /></a>`).join('');
      $$('[data-base]').forEach(a => (a.href = a.dataset.base + '?s=' + S.slug));
      if (push) history.replaceState(null, '', '?s=' + S.slug);
      watchReveal();
    }

    function renderCourses() {
      const q = ($('#cq').value || '').trim().toLowerCase();
      const all = S.topics.map((t, i) => ({ t: (i % 3 === 2 ? 'Understanding ' : '') + t, f: FORMATS[i], lv: LEVELS[i], m: MINS[i], free: i === 0 || i === 3, i: iconFor(t) }));
      const list = all.filter(c => (fmt === 'all' || c.f === fmt) && (!q || c.t.toLowerCase().includes(q))).slice(0, 6);
      $('#crows').innerHTML = list.map((c, k) => `<a class="crow" href="#join" style="animation-delay:${k * 50}ms">
        <span class="crow-ic"><i class="ph-fill ph-${c.i}" aria-hidden="true"></i></span>
        <span class="crow-t"><b>${esc(c.t)}</b><small data-meta=" · ${c.f} · ${c.m}">${c.free ? 'Free with an account' : c.f === 'At venue' ? 'Request a price' : 'From 1 credit'}</small></span>
        <span class="crow-f"><i class="ph-fill ph-${FIC[c.f]}" aria-hidden="true"></i>${c.f}</span>
        <span class="crow-m"><i class="ph-bold ph-clock" aria-hidden="true"></i>${c.m} &middot; ${c.lv}</span>
        <span class="crow-cpd">CPD accredited</span>
        <span class="crow-go"><i class="ph-bold ph-arrow-right" aria-hidden="true"></i></span>
      </a>`).join('');
      $('#cempty').hidden = list.length > 0;
    }
    $('#cq').addEventListener('input', renderCourses);
    $$('.cfilter button').forEach(b => b.addEventListener('click', () => { fmt = b.dataset.f; $$('.cfilter button').forEach(x => x.setAttribute('aria-pressed', x === b)); renderCourses(); }));

    // hub picker in the top bar
    const hubPick = $('#hubPick'), hubBtn = $('#hubBtn');
    hubBtn.addEventListener('click', e => { e.stopPropagation(); const o = hubPick.classList.toggle('open'); hubBtn.setAttribute('aria-expanded', o); });
    document.addEventListener('click', e => { if (!e.target.closest('#hubPick')) { hubPick.classList.remove('open'); hubBtn.setAttribute('aria-expanded', 'false'); } });

    // preview dock: switch hub without reloading
    $('#psDots').addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); apply(a.dataset.slug, true); scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); });

    // sign-up form
    const jf = $('#joinForm');
    $$('input[name="who"]', jf).forEach(r => r.addEventListener('change', () => { const l = $('input[name="who"]:checked', jf).value === 'learner'; $('#orgFld').hidden = l; $('#orgIn').required = !l; }));
    jf.addEventListener('submit', e => {
      e.preventDefault();
      let first = null;
      $$('[required]', jf).forEach(i => {
        const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value));
        i.closest('.fld').classList.toggle('err', bad);
        if (bad && !first) first = i;
      });
      if (first) return first.focus();
      $('#joinOk').hidden = false;
    });
    $$('[required]', jf).forEach(i => i.addEventListener('input', () => i.closest('.fld').classList.remove('err')));

    // friendly sign-up nudge after scrolling
    const nudge = $('#nudge');
    let nudged = sessionStorage.getItem('vthNudge2') === 'x';
    addEventListener('scroll', () => {
      if (nudged) return;
      const p = scrollY / (document.documentElement.scrollHeight - innerHeight);
      if (p > .35) { nudged = true; nudge.classList.add('show'); }
    }, { passive: true });
    new IntersectionObserver(([e]) => nudge.classList.toggle('away', e.isIntersecting), { threshold: .1 }).observe($('#join'));
    const hideNudge = () => { nudge.classList.remove('show'); sessionStorage.setItem('vthNudge2', 'x'); };
    $('#nudgeX').addEventListener('click', hideNudge);
    $('a', nudge).addEventListener('click', hideNudge);

    apply(new URLSearchParams(location.search).get('s') || 'adult-care');
  }

  watchReveal();
})();
