(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const U = (id, w = 600, h = 800, q = 72) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=${q}`;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------------- Data (placeholders until the client sends real talent) ---------------- */
  const MODELS = [
    { id: 'gaby',     name: 'Gaby',     img: '1488426862026-3ee34a7d66df', tags: 'women photo',        h: '1.68', city: 'San Salvador', ig: '18.4K', type: 'Photo · Commercial',   badge: 'live' },
    { id: 'diego',    name: 'Diego',    img: '1506794778202-cad84cf45f1d', tags: 'men photo',          h: '1.83', city: 'San Salvador', ig: '7.2K',  type: 'Commercial · Editorial', badge: 'live' },
    { id: 'ana',      name: 'Ana',      img: '1494790108377-be9c29b29330', tags: 'women live',         h: '1.65', city: 'La Libertad',  ig: '42.1K', type: 'Livestream · Commercial', badge: 'hot' },
    { id: 'lizeth',   name: 'Lizeth',   img: '1495385794356-15371f348c31', tags: 'women events photo', h: '1.74', city: 'Santa Ana',    ig: '9.7K',  type: 'Catalog · Events' },
    { id: 'andrea',   name: 'Andrea',   img: '1524504388940-b1c1722653e1', tags: 'women photo',        h: '1.72', city: 'San Salvador', ig: '12.9K', type: 'Editorial · Photo',     badge: 'live' },
    { id: 'monica',   name: 'Monica',   img: '1503185912284-5271ff81b9a8', tags: 'women events',       h: '1.66', city: 'Sonsonate',    ig: '15.3K', type: 'Events · Catalog' },
    { id: 'mateo',    name: 'Mateo',    img: '1520975954732-35dd22299614', tags: 'men events live',    h: '1.81', city: 'La Libertad',  ig: '11.8K', type: 'Events · Livestream' },
    { id: 'ashley',   name: 'Ashley',   img: '1496440737103-cd596325d314', tags: 'women live events',  h: '1.70', city: 'San Miguel',   ig: '31.6K', type: 'Livestream · Events',    badge: 'hot' },
    { id: 'michelle', name: 'Michelle', img: '1557296387-5358ad7997bb',    tags: 'women photo live',   h: '1.69', city: 'San Salvador', ig: '24.5K', type: 'Beauty · Livestream',   badge: 'live' },
    { id: 'ines',     name: 'Ines',     img: '1531746020798-e6953c6e8e04', tags: 'women photo',        h: '1.71', city: 'Santa Tecla',  ig: '8.9K',  type: 'Editorial · Beauty' },
    { id: 'carlos',   name: 'Carlos',   img: '1617137968427-85924c800a22', tags: 'men events photo',   h: '1.85', city: 'San Salvador', ig: '6.4K',  type: 'Commercial · Events' },
    { id: 'valeria',  name: 'Valeria',  img: '1581044777550-4cfa60707c03', tags: 'women photo events', h: '1.73', city: 'Antiguo Cuscatlán', ig: '19.2K', type: 'Fashion · Events',  badge: 'live' }
  ];
  const byId = Object.fromEntries(MODELS.map(m => [m.id, m]));
  const HERO = [
    ['1485462537746-965f33f7f6a7', '1529626455594-4ff0802cfb7e', '1506794778202-cad84cf45f1d', '1524504388940-b1c1722653e1'],
    ['1515886657613-9f3515b0c78f', '1488426862026-3ee34a7d66df', '1617137968427-85924c800a22', '1531123897727-8f129e1688ce'],
    ['1509631179647-0177331693ae', '1534528741775-53994a69daeb', '1520975954732-35dd22299614', '1502716119720-b23a93e5fe1b'],
    ['1544005313-94ddf0286df2', '1539109136881-3be0616acf4b', '1539571696357-5a69c17a67c6', '1475180098004-ca77a66827be'],
    ['1496440737103-cd596325d314', '1581044777550-4cfa60707c03', '1557296387-5358ad7997bb', '1617922001439-4a2e6562f328']
  ];

  /* ---------------- Hero columns ---------------- */
  const cols = $('#heroCols');
  cols.innerHTML = HERO.map((col, ci) => {
    const imgs = col.map((id, i) => `<img src="${U(id, 460, 630, 68)}" alt="" ${ci < 3 && i < 2 ? 'fetchpriority="high"' : 'loading="lazy"'}>`).join('');
    return `<div class="hcol"><div class="hcol__t">${imgs}${imgs}</div></div>`;
  }).join('');

  /* ---------------- Preloader ---------------- */
  const body = document.body;
  const seen = sessionStorage.getItem('vp_seen');
  const minTime = seen || reduce ? 150 : 1300;
  const t0 = performance.now();
  const num = $('#loadNum'), bar = $('.loader__bar i');
  let shown = 0, done = false;
  const firstImgs = $$('#heroCols img').slice(0, 8);
  let loaded = 0;
  firstImgs.forEach(im => { if (im.complete) loaded++; else im.addEventListener('load', () => loaded++, { once: true }), im.addEventListener('error', () => loaded++, { once: true }); });
  function tickLoader(now) {
    const timeP = clamp((now - t0) / minTime);
    const imgP = loaded / firstImgs.length;
    const target = Math.min(timeP, Math.max(imgP, timeP * 0.85)) * 100;
    shown += (target - shown) * 0.18;
    if (now - t0 > 3500) shown = 100; // never block more than 3.5s
    num.textContent = Math.round(shown);
    bar.style.transform = `scaleX(${shown / 100})`;
    if (shown > 99.4 || (timeP >= 1 && imgP >= 1 && shown > 97)) return finishLoader();
    requestAnimationFrame(tickLoader);
  }
  function finishLoader() {
    if (done) return; done = true;
    num.textContent = 100; bar.style.transform = 'scaleX(1)';
    sessionStorage.setItem('vp_seen', '1');
    body.classList.add('is-loaded');
    body.classList.remove('is-loading');
    setTimeout(() => body.classList.add('is-ready'), seen ? 150 : 450);
  }
  requestAnimationFrame(tickLoader);

  /* ---------------- Smooth scroll ---------------- */
  let lenis = null;
  const hdr = $('#hdr');
  const scrollToEl = (el) => {
    if (!el) return;
    const off = el.id === 'book' || el.id === 'join' ? 70 : 60;
    if (lenis) lenis.scrollTo(el, { offset: -off, duration: 1.6 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - off, behavior: reduce ? 'auto' : 'smooth' });
  };
  window.addEventListener('load', () => {
    if (!reduce && window.Lenis) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 1 });
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
    layout();
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const el = $(id); if (!el) return;
    e.preventDefault();
    closeMenu(); closeDrawer();
    scrollToEl(el);
  });

  /* ---------------- Header + menu ---------------- */
  const menuBtn = $('#menuBtn'), fmenu = $('#fmenu'), mbar = $('#mbar');
  function closeMenu() { fmenu.classList.remove('is-on'); fmenu.setAttribute('aria-hidden', 'true'); menuBtn.setAttribute('aria-expanded', 'false'); lenis && !drawer.classList.contains('is-on') && lenis.start(); }
  menuBtn.addEventListener('click', () => {
    const on = !fmenu.classList.contains('is-on');
    if (!on) return closeMenu();
    fmenu.classList.add('is-on'); fmenu.setAttribute('aria-hidden', 'false'); menuBtn.setAttribute('aria-expanded', 'true'); lenis && lenis.stop();
  });
  const navLinks = $$('.nav a');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  navLinks.forEach(a => { const s = $(a.getAttribute('href')); s && spy.observe(s); });

  /* ---------------- Cursor + magnetic ---------------- */
  const cursor = $('#cursor'), cLabel = $('#cursorLabel');
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
  if (fine && !reduce) {
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursor.classList.add('is-on'); }, { passive: true });
    document.addEventListener('mouseleave', () => cursor.classList.remove('is-on'));
    document.addEventListener('mouseover', e => {
      const big = e.target.closest('[data-cursor]');
      const link = e.target.closest('a,button,summary,label');
      cursor.classList.toggle('is-big', !!big);
      cursor.classList.toggle('is-hover', !big && !!link);
      cLabel.textContent = big ? big.dataset.cursor : '';
    });
    $$('.magnetic').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
      el.style.transition = 'transform .5s cubic-bezier(.22,.8,.18,1), background-position .8s, box-shadow .4s, color .4s';
    });
  }

  /* ---------------- Manifesto: split into words ---------------- */
  const mani = $('#maniText');
  (function split(node) {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s); }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !n.classList.contains('pic')) split(n);
    });
  })(mani);
  const words = $$('.w', mani);

  /* ---------------- Counters ---------------- */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), s = performance.now();
    const step = t => { const p = clamp((t - s) / 1800), v = end * (1 - Math.pow(1 - p, 4)); el.textContent = v.toFixed(dec); if (p < 1) requestAnimationFrame(step); };
    reduce ? (el.textContent = end.toFixed(dec)) : requestAnimationFrame(step);
    cio.unobserve(el);
  }), { threshold: .5 });
  $$('[data-count]').forEach(c => cio.observe(c));

  /* ---------------- The Board ---------------- */
  let list = [], addons = [], filter = 'all', view = 'grid';
  try { list = JSON.parse(localStorage.getItem('vp_list') || '[]').filter(id => byId[id]); addons = JSON.parse(localStorage.getItem('vp_addons') || '[]'); } catch (e) {}
  const save = () => { try { localStorage.setItem('vp_list', JSON.stringify(list)); localStorage.setItem('vp_addons', JSON.stringify(addons)); } catch (e) {} };
  const heartSVG = '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.6-4.6-9.4-9.2C1.3 8 3.4 4.7 6.8 4.7c2 0 3.4 1.1 4.2 2.4.8-1.3 2.2-2.4 4.2-2.4 3.4 0 5.5 3.3 4.2 6.6-1.8 4.6-7.4 9.2-7.4 9.2z"/></svg>';
  const grid = $('#grid'), index = $('#index');
  const visible = () => MODELS.filter(m => filter === 'all' || m.tags.split(' ').includes(filter));

  function renderBoard() {
    const ms = visible();
    $('#boardCount').textContent = String(ms.length).padStart(2, '0');
    grid.innerHTML = ms.map((m, i) => `
      <article class="m rv" data-id="${m.id}">
        <div class="m__img" data-cursor="Add">
          <img loading="lazy" src="${U(m.img, 640, 860)}" alt="${m.name}, VPmodels talent">
          ${m.badge ? `<span class="m__badge m__badge--${m.badge}">${m.badge === 'hot' ? 'Most booked' : 'Available'}</span>` : ''}
          <button class="heart" aria-label="Add ${m.name} to shortlist">${heartSVG}</button>
          <div class="m__stats"><div><span>Height</span><b>${m.h} m</b></div><div><span>Based</span><b>${m.city.split(' ')[0]}</b></div><div><span>Instagram</span><b>${m.ig}</b></div></div>
        </div>
        <div class="m__meta">
          <h3 class="m__name"><i>${String(i + 1).padStart(2, '0')}</i>${m.name}</h3>
          <p class="m__tags">${m.type}</p>
        </div>
      </article>`).join('');
    index.innerHTML = ms.map((m, i) => `
      <li class="ix" data-id="${m.id}" data-img="${m.img}">
        <span class="ix__n">${String(i + 1).padStart(2, '0')}</span>
        <span class="ix__name">${m.name}</span>
        <span class="ix__c">${m.type}</span>
        <span class="ix__c ix__c--h"><b>${m.h} m</b>Height</span>
        <span class="ix__c"><b>${m.city}</b>Based in</span>
        <span class="ix__c ix__c--f"><b>${m.ig}</b>Followers</span>
        <button class="ix__btn">+ Shortlist</button>
      </li>`).join('');
    syncListed();
    observeReveal($$('.m', grid));
  }
  function syncListed() {
    $$('[data-id]', grid).concat($$('[data-id]', index)).forEach(el => {
      const on = list.includes(el.dataset.id);
      el.classList.toggle('is-listed', on);
      const h = $('.heart', el); h && h.setAttribute('aria-label', `${on ? 'Remove' : 'Add'} ${byId[el.dataset.id].name} ${on ? 'from' : 'to'} shortlist`);
      const im = $('.m__img', el); im && (im.dataset.cursor = on ? 'Saved' : 'Add');
      const b = $('.ix__btn', el); b && (b.textContent = on ? '✓ Shortlisted' : '+ Shortlist');
    });
  }
  grid.addEventListener('click', e => { const c = e.target.closest('.m__img'); if (c) toggle(c.closest('.m').dataset.id); });
  index.addEventListener('click', e => { const r = e.target.closest('.ix'); if (r) toggle(r.dataset.id); });
  $$('.chip').forEach(ch => ch.addEventListener('click', () => {
    $$('.chip').forEach(c => c.classList.toggle('is-on', c === ch));
    filter = ch.dataset.f; renderBoard(); layout();
  }));
  $$('.view').forEach(v => v.addEventListener('click', () => {
    view = v.dataset.view;
    $$('.view').forEach(x => x.classList.toggle('is-on', x === v));
    grid.hidden = view !== 'grid'; index.hidden = view !== 'index';
    layout();
  }));
  // floating image for index view
  const fImg = $('#floatImg'), fImgEl = $('img', fImg);
  let fx = 0, fy = 0, ftx = 0, fty = 0;
  if (fine) {
    index.addEventListener('mousemove', e => {
      ftx = e.clientX; fty = e.clientY;
      const r = e.target.closest('.ix');
      if (r && fImg.dataset.img !== r.dataset.img) { fImg.dataset.img = r.dataset.img; fImgEl.src = U(r.dataset.img, 520, 700); }
      fImg.classList.toggle('is-on', !!r);
    });
    index.addEventListener('mouseleave', () => fImg.classList.remove('is-on'));
  }

  /* ---------------- Shortlist drawer ---------------- */
  const drawer = $('#drawer'), scrim = $('#scrim');
  function openDrawer() { drawer.classList.add('is-on'); scrim.classList.add('is-on'); drawer.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); setTimeout(() => $('#closeList').focus({ preventScroll: true }), 400); }
  function closeDrawer() { if (!drawer.classList.contains('is-on')) return; drawer.classList.remove('is-on'); scrim.classList.remove('is-on'); drawer.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); }
  $('#openList').addEventListener('click', openDrawer);
  $('#closeList').addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrawer(); closeMenu(); } });

  const GOAL = 3;
  function renderList() {
    $('#listCount').textContent = list.length;
    $('#drawerCount').textContent = list.length;
    $('#drawerList').innerHTML =
      list.map(id => { const m = byId[id]; return `<li><img src="${U(m.img, 120, 156)}" alt=""><div><b>${m.name}</b><small>${m.h} m · ${m.city} · ${m.ig} followers</small></div><button data-remove="${id}">Remove</button></li>`; }).join('') +
      addons.map(a => { const li = $$('#addons li').find(l => l.dataset.addon === a); const src = li ? $('img', li).src : ''; return `<li class="is-addon"><img src="${src}" alt=""><div><b>${a}</b><small>Add-on service</small></div><button data-remove-addon="${a}">Remove</button></li>`; }).join('');
    $('#drawerEmpty').hidden = list.length + addons.length > 0;
    const left = GOAL - list.length;
    $('#goalTxt').innerHTML = left > 0
      ? `Add <b>${left} more model${left > 1 ? 's' : ''}</b> to unlock a <b>free on-site coordinator</b>`
      : `✦ Unlocked: a <b>free on-site coordinator</b> for this booking`;
    $('#goalBar').style.width = clamp(list.length / GOAL) * 100 + '%';
    const lastTags = list.length ? byId[list[list.length - 1]].tags.split(' ') : ['live', 'events'];
    const score = m => m.tags.split(' ').filter(t => lastTags.includes(t)).length + (m.badge ? .5 : 0);
    const pool = MODELS.filter(m => !list.includes(m.id)).sort((a, b) => score(b) - score(a)).slice(0, 3);
    $('#suggestWrap').hidden = !pool.length;
    $('#suggestWrap h4').textContent = list.length ? 'Often booked together' : 'Popular right now';
    $('#miniModels').innerHTML = pool.map(m => `<button data-add="${m.id}" aria-label="Add ${m.name}"><img src="${U(m.img, 240, 320)}" alt=""><i>+</i><span>${m.name}</span></button>`).join('');
    $$('#addons li').forEach(li => { const on = addons.includes(li.dataset.addon); li.classList.toggle('is-on', on); $('button', li).textContent = on ? 'Added ✓' : 'Add'; });
    const names = list.map(id => byId[id].name).join(', ');
    const txt = `Hola VPmodels! Me gustaría cotizar${names ? ': ' + names : ' modelos'}${addons.length ? ' + ' + addons.join(', ') : ''}.`;
    $('#drawerWa').href = 'https://wa.me/?text=' + encodeURIComponent(txt);
    $('#quoteChosen').hidden = !list.length && !addons.length;
    $('#quotePills').innerHTML = list.map(id => `<span><img src="${U(byId[id].img, 60, 60)}" alt="">${byId[id].name}</span>`).join('') + addons.map(a => `<span style="padding-left:10px">+ ${a}</span>`).join('');
    syncListed();
  }
  const toastEl = $('#toast'); let tt;
  function toast(html) { toastEl.innerHTML = html; toastEl.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('is-on'), 3400); }
  toastEl.addEventListener('click', e => { if (e.target.closest('button')) { toastEl.classList.remove('is-on'); openDrawer(); } });
  function toggle(id, quiet) {
    const i = list.indexOf(id);
    if (i > -1) list.splice(i, 1); else list.push(id);
    save(); renderList();
    const b = $('#openList'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
    if (i === -1 && !quiet) {
      if (list.length === 1) openDrawer();
      else toast(`<img src="${U(byId[id].img, 80, 80)}" alt="">${byId[id].name} added · ${list.length} in shortlist <button>View</button>`);
    }
  }
  drawer.addEventListener('click', e => {
    const r = e.target.closest('[data-remove]'); if (r) return toggle(r.dataset.remove, true);
    const ra = e.target.closest('[data-remove-addon]'); if (ra) { addons = addons.filter(a => a !== ra.dataset.removeAddon); save(); return renderList(); }
    const ad = e.target.closest('[data-add]'); if (ad) return toggle(ad.dataset.add, true);
    const ab = e.target.closest('#addons button');
    if (ab) { const a = ab.closest('li').dataset.addon; addons = addons.includes(a) ? addons.filter(x => x !== a) : [...addons, a]; save(); renderList(); }
  });
  $('#requestBtn').addEventListener('click', () => { closeDrawer(); setTimeout(() => scrollToEl($('#book')), 300); });

  /* ---------------- Services → preselect ---------------- */
  $$('.svc__cta').forEach(b => b.addEventListener('click', () => {
    const r = $$('#svcOpts input').find(i => i.value === b.dataset.service);
    if (r) { r.checked = true; $('#svcOpts').classList.remove('is-err'); }
    scrollToEl($('#book'));
  }));

  /* ---------------- Reviews ---------------- */
  const slides = $$('.rev__s'), dots = $$('#revDots i');
  let ri = 0, rt;
  const goRev = n => {
    ri = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-on', i === ri));
    dots.forEach((d, i) => { d.classList.remove('is-on'); if (i === ri) { void d.offsetWidth; d.classList.add('is-on'); } });
    clearTimeout(rt); rt = setTimeout(() => goRev(ri + 1), 6500);
  };
  $('#revPrev').addEventListener('click', () => goRev(ri - 1));
  $('#revNext').addEventListener('click', () => goRev(ri + 1));
  goRev(0);

  /* ---------------- Forms ---------------- */
  const dateIn = $('#quoteForm input[type=date]'); if (dateIn) dateIn.min = new Date().toISOString().split('T')[0];
  function check(fields) {
    let first = null;
    fields.forEach(f => { const bad = !f.checkValidity(); const w = f.closest('.fld'); w && w.classList.toggle('is-err', bad); if (bad && !first) first = f; });
    if (first) first.focus();
    return !first;
  }
  $$('input,select,textarea').forEach(i => i.addEventListener('input', () => { const w = i.closest('.fld'); w && w.classList.remove('is-err'); if (i.name === 'service') $('#svcOpts').classList.remove('is-err'); }));
  const apply = $('#applyForm'), panes = $$('.apply__pane', apply);
  const step = n => { panes.forEach(p => p.classList.toggle('is-on', +p.dataset.pane === n)); $('#applyStep').textContent = `Paso ${n} de 2`; $('#applyBar').style.width = n === 1 ? '50%' : '90%'; };
  $('#applyNext').addEventListener('click', () => { if (check($$('[data-pane="1"] [required]', apply))) step(2); });
  $('#applyBack').addEventListener('click', () => step(1));
  const photos = $('#photos');
  photos.addEventListener('change', () => { const n = photos.files.length; $('#photoInfo').textContent = n ? `${n} foto${n > 1 ? 's' : ''} seleccionada${n > 1 ? 's' : ''}${n < 3 ? ' · añade al menos 3' : ' ✓'}` : 'Mínimo 3 · JPG, PNG o WEBP'; });
  apply.addEventListener('submit', e => {
    e.preventDefault();
    if (!check($$('[data-pane="2"] [required]', apply))) return;
    if (!$$('input[name=tipo]:checked', apply).length) { toast('Selecciona al menos un tipo de modelaje'); return; }
    panes.forEach(p => p.classList.remove('is-on'));
    $('.apply__top', apply).style.visibility = 'hidden';
    $('#applyDone').hidden = false;
  });
  const quote = $('#quoteForm');
  quote.addEventListener('submit', e => {
    e.preventDefault();
    const svcOk = $$('input[name=service]', quote).some(r => r.checked);
    $('#svcOpts').classList.toggle('is-err', !svcOk);
    const ok = check($$('input[required]:not([type=radio])', quote));
    if (!svcOk || !ok) return;
    quote.classList.add('is-done'); $('#quoteDone').hidden = false;
  });

  /* ---------------- FAQ tabs ---------------- */
  $$('.tab').forEach(t => t.addEventListener('click', () => {
    $$('.tab').forEach(x => x.classList.toggle('is-on', x === t));
    $$('.acc').forEach(p => p.classList.toggle('is-on', p.dataset.panel === t.dataset.tab));
  }));

  /* ---------------- Reveal on scroll ---------------- */
  const rio = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('is-in'); rio.unobserve(e.target); }
  }), { rootMargin: '0px 0px -6% 0px' });
  function observeReveal(els) {
    els.forEach((el, i) => {
      el.classList.add('rv');
      el.style.transitionDelay = (i % 4) * 90 + 'ms';
      if (reduce) el.classList.add('is-in'); else rio.observe(el);
    });
  }
  observeReveal($$('.label, .display, .board__tools, .stats .stat, .logos, .proc__list li, .proc__left .pill, .about__copy > p, .why li, .join__lead, .join__req, .join__proof, .apply, .book__p, .perks, .book__alt, .quote, .acc, .tabs, .faq__more, .rev__s figcaption, .ftr__btns, .ftr__grid > div, .board__foot').filter(el => !el.closest('.hero') && !el.closest('.svc__intro') && !el.closest('.reel')));

  /* ---------------- Scroll-linked effects (one rAF loop) ---------------- */
  const reel = $('.reel'), frame = $('#reelFrame'), video = $('video', frame);
  const svc = $('.svc'), track = $('#svcTrack'), svcBar = $('#svcBar');
  const maniSec = $('.mani'), aboutImgs = $$('.about__img img'), aboutSec = $('.about');
  let vh = innerHeight, svcDist = 0, lastY = -1, lastDir = 0, lastHdrY = 0;
  const desktopFx = () => innerWidth > 900;
  function layout() {
    vh = innerHeight;
    if (desktopFx()) {
      svcDist = Math.max(0, track.scrollWidth - innerWidth);
      svc.style.height = (svcDist + vh + 150) + 'px';
    } else { svc.style.height = ''; svcDist = 0; }
    lastY = -1;
  }
  addEventListener('resize', layout);
  const secProg = (el, startOff = 0) => { const r = el.getBoundingClientRect(); return clamp((-r.top + startOff) / (r.height - vh)); };

  function frameLoop() {
    // cursor
    if (fine) {
      cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2;
      cursor.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      fx += (ftx - fx) * 0.14; fy += (fty - fy) * 0.14;
      fImg.style.transform = `translate3d(${fx - 130}px,${fy - 173}px,0) rotate(${(ftx - fx) * 0.04}deg)`;
    }
    const y = scrollY;
    if (y !== lastY) {
      // header
      hdr.classList.toggle('is-solid', y > 40);
      const dir = y > lastHdrY ? 1 : -1;
      if (Math.abs(y - lastHdrY) > 6) { hdr.classList.toggle('is-hidden', dir === 1 && y > vh * 0.9 && !fmenu.classList.contains('is-on')); lastHdrY = y; }
      mbar.classList.toggle('is-on', y > vh * 0.7);

      // manifesto words
      const mr = maniSec.getBoundingClientRect();
      const mp = clamp((vh * 0.85 - mr.top) / (mr.height * 0.55));
      const lit = Math.floor(mp * words.length);
      words.forEach((w, i) => w.classList.toggle('is-lit', i < lit));

      if (desktopFx() && !reduce) {
        // reel expand
        const rp = secProg(reel);
        const e = clamp(rp / 0.6);
        const ease = 1 - Math.pow(1 - e, 3);
        const iy = 22 * (1 - ease), ix = 30 * (1 - ease), rad = 24 * (1 - ease);
        frame.style.clipPath = `inset(${iy}% ${ix}% ${iy}% ${ix}% round ${rad}px)`;
        video.style.transform = `scale(${1.2 - 0.2 * ease})`;
        reel.classList.toggle('is-open', e > 0.85);
        // services horizontal
        const sp = secProg(svc);
        track.style.transform = `translate3d(${-sp * svcDist}px,0,0)`;
        svcBar.style.transform = `scaleX(${sp})`;
        // about parallax
        const ar = aboutSec.getBoundingClientRect();
        const ap = clamp((vh - ar.top) / (vh + ar.height));
        aboutImgs.forEach((im, i) => im.style.transform = `translate3d(0,${-(ap * 15) * (i ? 0.6 : 1)}%,0)`);
      }
      // notes visibility for pinned sections
      [reel, svc].forEach(s => { const r = s.getBoundingClientRect(); s.classList.toggle('in-view', r.top < vh * 0.5 && r.bottom > vh * 0.5); });
      lastY = y;
    }
    requestAnimationFrame(frameLoop);
  }

  // pause video offscreen
  const vio = new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? video.play().catch(() => {}) : video.pause(); }));
  vio.observe(frame);

  /* ---------------- Design notes ---------------- */
  const NOTES = {
    1: ['Hero · two clear paths', 'Real faces move behind the headline from the first second, because an agency sells its talent. Brands (who pay) get the gold "Book Talent" button. Models get the red Únete button in the header and a small "Apply in 2 min" link, so the two never compete. Under the buttons, three quick facts answer the first worries: 24h quote, nationwide, bilingual. The "12 models available this week" card adds urgency.'],
    2: ['Story + proof', 'The text lights up word by word as you scroll, telling the agency story in one sentence. Straight after it come big numbers, a rating and client logos, which answer "is this agency legit?" before anyone scrolls on. All figures and logos are placeholders until we get the real ones.'],
    3: ['The Board · shortlist like a cart', 'The roster comes early because brands want to see faces. Visitors can filter by job type and switch between a photo grid and a fashion-style name index. The heart adds a model to a shortlist (like an "add to cart"), so a brand can request several models in one inquiry. Follower counts are shown because the About page sells social reach.'],
    4: ['Showreel', 'A short behind-the-scenes clip grows to full screen as you scroll. It shows the agency in action and builds confidence, then ends with a "Plan my shoot" button.'],
    5: ['Services as a horizontal story', 'The three services scroll sideways, one at a time. Each has its own quote button that opens the form with that service already picked, so there are fewer decisions to make.'],
    6: ['How booking works', 'Three plain steps with "free", "within 24 hours" and "dedicated coordinator" on them. This takes away the fear of hiring models for the first time.'],
    7: ['Testimonials', 'Large quotes with the result in gold ("doubled our sales") and a 4.9 score, placed right before the conversion sections. These are placeholders until the client sends real reviews.'],
    8: ['About + reasons to choose', 'The client\'s own About text, shortened, plus four reasons to book an agency instead of a freelancer.'],
    9: ['Únete · 2-step application', 'Recruiting sits lower down so it doesn\'t pull brands away, but the red header button reaches it in one click. Step 1 asks only 4 easy fields; photos come in step 2. Splitting the form like this gets far more people to finish it. It is in Spanish to match the client\'s form.'],
    10: ['Quote form + WhatsApp', 'One tap for the service, then date and contact details. Shortlisted models and add-ons are attached automatically. WhatsApp sits next to the form for people who would rather chat. "24h / $0 / 1 coordinator" lowers the risk of sending it.'],
    11: ['FAQ answers objections', 'Separate tabs for brands and models. The brand questions cover the usual reasons people don\'t inquire: price, lead time and coverage.'],
    12: ['Final call to action', 'A last chance for both audiences, then a large wordmark. On mobile, a sticky Book Talent / Únete bar and the WhatsApp button stay in reach on every scroll.']
  };
  $$('[data-note]').forEach(sec => {
    const n = sec.dataset.note, d = NOTES[n]; if (!d) return;
    const box = document.createElement('aside');
    box.className = 'cro';
    box.innerHTML = `<button aria-label="Collapse note">–</button><b><i>${n}</i>${d[0]}</b><p>${d[1]}</p>`;
    box.querySelector('button').addEventListener('click', () => { box.classList.toggle('is-min'); box.querySelector('button').textContent = box.classList.contains('is-min') ? '+' : '–'; });
    sec.prepend(box);
  });
  const nt = $('#notesToggle');
  const setNotes = on => { body.classList.toggle('notes-on', on); nt.setAttribute('aria-pressed', on); $('em', nt).textContent = on ? 'Hide notes' : 'Why this layout'; };
  nt.addEventListener('click', () => setNotes(!body.classList.contains('notes-on')));
  if (/[?&]notes=1/.test(location.search)) setNotes(true);

  /* ---------------- Init ---------------- */
  renderBoard();
  renderList();
  layout();
  requestAnimationFrame(frameLoop);
})();
