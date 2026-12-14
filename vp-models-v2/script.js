/* VPmodels — homepage concept · Version 2 */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const U = (id, w, h, extra = '') => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=72${extra}`;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = () => innerWidth <= 900;

  /* ---------------- Data ---------------- */
  const MODELS = [
    { id: 'gaby',     name: 'Gaby',     img: '1488426862026-3ee34a7d66df', tags: 'women photo',        h: '1.68', city: 'San Salvador', ig: '18.4K', type: 'Photo · Commercial',      badge: 'live' },
    { id: 'diego',    name: 'Diego',    img: '1506794778202-cad84cf45f1d', tags: 'men photo',          h: '1.83', city: 'San Salvador', ig: '7.2K',  type: 'Commercial · Editorial',  badge: 'live' },
    { id: 'ana',      name: 'Ana',      img: '1494790108377-be9c29b29330', tags: 'women live',         h: '1.65', city: 'La Libertad',  ig: '42.1K', type: 'Livestream · Commercial', badge: 'hot' },
    { id: 'lizeth',   name: 'Lizeth',   img: '1495385794356-15371f348c31', tags: 'women events photo', h: '1.74', city: 'Santa Ana',    ig: '9.7K',  type: 'Catalog · Events' },
    { id: 'andrea',   name: 'Andrea',   img: '1524504388940-b1c1722653e1', tags: 'women photo',        h: '1.72', city: 'San Salvador', ig: '12.9K', type: 'Editorial · Photo',       badge: 'live' },
    { id: 'monica',   name: 'Monica',   img: '1503185912284-5271ff81b9a8', tags: 'women events',       h: '1.66', city: 'Sonsonate',    ig: '15.3K', type: 'Events · Catalog' },
    { id: 'mateo',    name: 'Mateo',    img: '1520975954732-35dd22299614', tags: 'men events live',    h: '1.81', city: 'La Libertad',  ig: '11.8K', type: 'Events · Livestream' },
    { id: 'ashley',   name: 'Ashley',   img: '1496440737103-cd596325d314', tags: 'women live events',  h: '1.70', city: 'San Miguel',   ig: '31.6K', type: 'Livestream · Events',     badge: 'hot' },
    { id: 'michelle', name: 'Michelle', img: '1557296387-5358ad7997bb',    tags: 'women photo live',   h: '1.69', city: 'San Salvador', ig: '24.5K', type: 'Beauty · Livestream',     badge: 'live' },
    { id: 'ines',     name: 'Ines',     img: '1531746020798-e6953c6e8e04', tags: 'women photo',        h: '1.71', city: 'Santa Tecla',  ig: '8.9K',  type: 'Editorial · Beauty' },
    { id: 'carlos',   name: 'Carlos',   img: '1617137968427-85924c800a22', tags: 'men events photo',   h: '1.85', city: 'San Salvador', ig: '6.4K',  type: 'Commercial · Events' },
    { id: 'valeria',  name: 'Valeria',  img: '1581044777550-4cfa60707c03', tags: 'women photo events', h: '1.73', city: 'Antiguo Cuscatlán', ig: '19.2K', type: 'Fashion · Events', badge: 'live' }
  ];
  const byId = Object.fromEntries(MODELS.map(m => [m.id, m]));
  const PANELS = ['andrea', 'diego', 'ana', 'valeria', 'mateo', 'michelle', 'carlos', 'ashley', 'gaby'];

  const REVIEWS = [
    ['We booked six promo models for our expo stand. <b>Punctual, polished and great with customers.</b>', 'Daniela R.', 'Marketing Manager · Retail brand', '1508214751196-bcfd4ca60f91'],
    ['Talent looked exactly like their photos — <b>our shoot wrapped two hours early.</b>', 'Carlos M.', 'Creative Director · Agency', '1500648767791-00dcc994a43e', 1],
    ['Their livestream host <b>doubled our live-shopping sales</b> compared to the month before.', 'Sofía L.', 'E-commerce Lead · Beauty brand', '1534528741775-53994a69daeb'],
    ['Quote in less than a day and <b>one coordinator for everything.</b> Effortless.', 'Javier P.', 'Event Producer', '1507003211169-0a1dd7228f2d'],
    ['The models shared our launch with their followers — <b>18K extra views</b> on day one.', 'Andrea V.', 'Brand Manager · Beverages', '1544005313-94ddf0286df2', 1],
    ['Professional from casting to wrap. <b>We now book VPmodels for every campaign.</b>', 'Luis H.', 'Producer · Production house', '1539571696357-5a69c17a67c6'],
    ['Last-minute request on a Thursday, <b>three edecanes on site by Saturday.</b>', 'Gabriela T.', 'Events · Hotel group', '1531123897727-8f129e1688ce'],
    ['Clear pricing, no surprises. <b>Exactly what a brand needs.</b>', 'Roberto A.', 'Owner · Fashion label', '1502716119720-b23a93e5fe1b']
  ];

  const NOTES = {
    1: ['Hero — clarity + proof in 5 seconds', 'The headline says what VPmodels sells, the sub-line names the services and the social-reach benefit, and the two CTAs split buyers (Book) from browsers (Browse). Ratings, 24h quote and 14 departments sit right under the buttons to remove doubt. The fanned card deck puts nine real faces above the fold — a model agency sells faces. It moves on its own, can be swiped, and the bar under it gives the key facts (height, followers) with one-tap Comp card and Shortlist buttons.'],
    2: ['Bento proof grid', 'Instead of a long "about" paragraph, the numbers that matter to a buyer (150+ campaigns, 1.2M reach, 4.9 rating, 24h quote, nationwide, client logos) are scannable tiles. The behind-the-scenes video builds trust that this is a working agency.'],
    3: ['Talent carousel + filters', 'Brands come to see faces. A swipeable carousel works naturally on mobile, filters answer "do you have men / livestream hosts?", and the heart builds a shortlist (micro-commitment) that feeds the quote form. Quick view shows the comp card without leaving the page.'],
    4: ['Service switcher', 'The three services from the brief sit in one compact list: the open one shows what is included and a service-specific button that pre-fills the quote form — one less decision. The large photo and stat change with it, and the list moves on by itself until the visitor picks one.'],
    5: ['3 steps removes friction', 'Shows how easy booking is and sets expectations (free, 24h, coordinator) right before the form.'],
    6: ['Review wall', 'Moving testimonials with the key result highlighted give social proof at a glance. Hover pauses them for readers.'],
    7: ['About, short and visual', 'The client\'s own about copy, condensed into one statement, plus four reasons to choose them as icon cards.'],
    8: ['Únete — model recruitment', 'The sign-up form from the client brief (Solicitud de Ingreso) in Spanish, split into 2 short steps so it feels quick. Requirements are shown up front so applications are higher quality.'],
    9: ['3-step quote wizard', 'Big tap targets, one question at a time, and a progress bar. The first step is a single tap that auto-advances. Your shortlist appears beside the form so it feels personalised. WhatsApp is offered as a low-effort alternative — very common in El Salvador.'],
    10: ['FAQ split by audience', 'Brands and models have different questions, so tabs keep both short and answer objections before they become a reason to leave.'],
    11: ['Final CTA', 'One last, clear choice for each audience before the footer.']
  };

  /* ---------------- Shortlist state ---------------- */
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  let list = store.get('vp2_list').filter(id => byId[id]);
  let addons = store.get('vp2_addons');
  const has = id => list.includes(id);

  /* ---------------- Hero: fanned card deck ---------------- */
  const fan = $('#fan');
  fan.innerHTML = PANELS.map((id, i) => {
    const m = byId[id];
    return `<div class="fcard" data-id="${id}" data-i="${i}" role="button" tabindex="0" aria-label="Show ${m.name}">
      <img src="${U(m.img, 600, 800)}" alt="${m.name} — ${m.type}" ${i > 4 ? 'loading="lazy"' : ''} draggable="false">
      <span class="fcard__tag">Available</span><span class="fcard__h">♥</span><span class="fcard__nm">${m.name}</span></div>`;
  }).join('');
  const fcards = $$('.fcard', fan), N = fcards.length;
  let fIdx = 0, fTimer, fHover = false, spread = false, fDrag = null;
  const wrapD = d => { if (d > N / 2) d -= N; if (d < -N / 2) d += N; return d; };
  const layout = () => {
    const cw = fcards[0].offsetWidth, mob = innerWidth <= 640;
    const gap = cw * (mob ? .62 : .74);
    fcards.forEach((c, i) => {
      const d = wrapD(i - fIdx), a = Math.abs(d);
      c.classList.toggle('is-on', d === 0);
      if (!spread) { c.style.opacity = 0; return; }
      const x = d * gap * (1 - Math.min(a, 4) * .05), y = a * a * (mob ? 6 : 5) + a * (mob ? 10 : 12);
      const sc = d === 0 ? 1.06 : 1 - Math.min(a, 4) * .07;
      c.style.transform = `translate(${x}px, ${y}px) rotate(${d * (mob ? 7 : 5)}deg) scale(${sc})`;
      c.style.zIndex = 20 - a;
      c.style.opacity = a > (mob ? 2 : 3) ? 0 : 1;
      c.style.filter = d === 0 ? 'none' : `saturate(${1 - a * .12}) brightness(${1 - a * .05})`;
      c.style.pointerEvents = a > (mob ? 2 : 3) ? 'none' : '';
    });
  };
  const fill = () => {
    const m = byId[PANELS[fIdx]];
    $('#fNum').textContent = String(fIdx + 1).padStart(2, '0') + ' / ' + String(N).padStart(2, '0');
    $('#fName').textContent = m.name;
    $('#fType').textContent = m.type + ' · ' + m.city;
    $('#fStats').innerHTML = `<li><b>${m.h} m</b>height</li><li><b>${m.ig}</b>followers</li><li><b>${m.badge === 'hot' ? '★ Top' : '24h'}</b>${m.badge === 'hot' ? 'most booked' : 'reply'}</li>`;
    $('#fAdd').dataset.add = m.id;
    $('#fView').dataset.view = m.id;
    $('#fAdd').textContent = has(m.id) ? '♥ Shortlisted' : '♥ Shortlist';
    $('#fGlow').style.backgroundImage = `url(${U(m.img, 300, 400)})`;
    $$('.fanbar__who > div, #fStats').forEach(el => { el.classList.remove('is-swap'); void el.offsetWidth; el.classList.add('is-swap'); });
  };
  const setFan = i => { fIdx = (i + N) % N; layout(); fill(); };
  const restartFan = () => { clearInterval(fTimer); if (!reduce) fTimer = setInterval(() => { if (!fHover && !document.hidden && !document.querySelector('#modal.is-on')) setFan(fIdx + 1); }, 3800); };
  fcards.forEach((c, i) => {
    c.addEventListener('click', () => { if (fDrag && fDrag.moved) return; i === fIdx ? openModal(PANELS[i]) : setFan(i); restartFan(); });
    c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } });
  });
  $('#fPrev').addEventListener('click', () => { setFan(fIdx - 1); restartFan(); });
  $('#fNext').addEventListener('click', () => { setFan(fIdx + 1); restartFan(); });
  fan.addEventListener('mouseenter', () => fHover = true);
  fan.addEventListener('mouseleave', () => fHover = false);
  fan.addEventListener('pointerdown', e => { fDrag = { x: e.clientX, moved: false }; });
  addEventListener('pointermove', e => { if (fDrag && Math.abs(e.clientX - fDrag.x) > 8) { fDrag.moved = true; fan.classList.add('is-drag'); } });
  addEventListener('pointerup', e => {
    if (!fDrag) return;
    const dx = e.clientX - fDrag.x;
    if (fDrag.moved && Math.abs(dx) > 40) { setFan(fIdx + (dx < 0 ? 1 : -1)); restartFan(); }
    fan.classList.remove('is-drag');
    setTimeout(() => { fDrag = null; }, 0);
  });
  addEventListener('resize', layout);

  /* ---------------- Talent track ---------------- */
  const track = $('#track');
  const heartSvg = '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.6-4.6-9.4-9.2C1.3 8 3.4 4.7 6.8 4.7c2 0 3.4 1.1 4.2 2.4.8-1.3 2.2-2.4 4.2-2.4 3.4 0 5.5 3.3 4.2 6.6-1.8 4.6-7.4 9.2-7.4 9.2z"/></svg>';
  const renderTrack = f => {
    const items = MODELS.filter(m => f === 'all' || m.tags.split(' ').includes(f));
    track.innerHTML = items.map(m => `<article class="card${has(m.id) ? ' is-listed' : ''}" data-id="${m.id}">
      <div class="card__img">
        <img src="${U(m.img, 640, 860)}" alt="${m.name} — ${m.type}" loading="lazy" draggable="false">
        ${m.badge === 'live' ? '<span class="card__badge card__badge--live">Available now</span>' : m.badge === 'hot' ? '<span class="card__badge card__badge--hot">★ Most booked</span>' : ''}
        <button class="heart" data-add="${m.id}" aria-label="Add ${m.name} to shortlist">${heartSvg}</button>
        <button class="card__qv" data-view="${m.id}">Quick view</button>
      </div>
      <div class="card__meta"><h3>${m.name}</h3><p>${m.h} m · ${m.ig}</p></div>
      <p class="card__sub">${m.type} · ${m.city}</p>
    </article>`).join('');
    $('#talentCount').textContent = items.length;
    track.scrollLeft = 0;
    const cards = $$('.card', track);
    requestAnimationFrame(() => cards.forEach((c, i) => setTimeout(() => c.classList.add('is-in'), Math.min(i, 6) * 70)));
    updateProg();
  };
  const updateProg = () => {
    const max = track.scrollWidth - track.clientWidth;
    const vis = Math.min(1, track.clientWidth / track.scrollWidth);
    const bar = $('#tProg');
    bar.style.width = (vis * 100) + '%';
    bar.style.transform = `translateX(${max > 0 ? (track.scrollLeft / max) * ((1 - vis) / vis) * 100 : 0}%)`;
  };
  track.addEventListener('scroll', updateProg, { passive: true });
  addEventListener('resize', updateProg);
  const step = () => { const c = $('.card', track); return c ? (c.offsetWidth + 16) * (isMobile() ? 1 : 2) : 300; };
  $('#tPrev').addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  $('#tNext').addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  // mouse drag
  let drag = null;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.target.closest('button')) return;
    drag = { x: e.clientX, s: track.scrollLeft, moved: false };
  });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 5) { drag.moved = true; track.classList.add('is-drag'); }
    if (drag.moved) track.scrollLeft = drag.s - dx;
  });
  addEventListener('pointerup', () => { if (drag) { track.classList.remove('is-drag'); drag = null; } });

  /* segmented controls with sliding pill */
  const segPill = (seg) => {
    const on = $('button.is-on', seg), pill = $('.seg__pill', seg);
    if (!on || !pill) return;
    pill.style.left = on.offsetLeft + 'px';
    pill.style.width = on.offsetWidth + 'px';
  };
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', e.currentTarget).forEach(x => x.classList.toggle('is-on', x === b));
    segPill(e.currentTarget);
    renderTrack(b.dataset.f);
  });
  $('#faqTabs').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', e.currentTarget).forEach(x => x.classList.toggle('is-on', x === b));
    segPill(e.currentTarget);
    $$('.acc').forEach(a => a.classList.toggle('is-on', a.dataset.panel === b.dataset.tab));
  });
  const allPills = () => $$('.seg').forEach(segPill);
  addEventListener('resize', allPills);
  document.fonts && document.fonts.ready.then(allPills);

  /* ---------------- Reviews wall ---------------- */
  const rcard = r => `<figure class="rcard${r[4] ? ' rcard--dark' : ''}"><div class="stars">★★★★★</div><blockquote>“${r[0]}”</blockquote>
    <figcaption><img src="${U(r[3], 80, 80)}" alt="" loading="lazy"><span><strong>${r[1]}</strong>${r[2]}</span></figcaption></figure>`;
  const half = (a) => a.map(rcard).join('');
  const A = REVIEWS.slice(0, 4), B = REVIEWS.slice(4);
  $('#wallA').innerHTML = half(A) + half(A) + half(A) + half(A);
  $('#wallB').innerHTML = half(B) + half(B) + half(B) + half(B);

  /* ---------------- About words reveal ---------------- */
  const big = $('.about__big');
  (function splitWords(node) {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) frag.appendChild(document.createTextNode(t));
          else { const s = document.createElement('span'); s.className = 'wd'; s.textContent = t; frag.appendChild(s); }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName === 'EM') { n.classList.add('wd'); }
      else if (n.nodeType === 1 && n.classList.contains('ipill')) { n.classList.add('wd'); }
    });
  })(big);
  const words = $$('.wd', big);

  /* ---------------- Toast ---------------- */
  const toastEl = $('#toast');
  let tT;
  const toast = (html) => {
    toastEl.innerHTML = html;
    toastEl.classList.add('is-on');
    clearTimeout(tT); tT = setTimeout(() => toastEl.classList.remove('is-on'), 3200);
  };
  toastEl.addEventListener('click', e => { if (e.target.closest('button')) { toastEl.classList.remove('is-on'); openDrawer(); } });

  /* ---------------- Shortlist + drawer ---------------- */
  const drawer = $('#drawer'), scrim = $('#scrim');
  let lenis;
  const openDrawer = () => { drawer.classList.add('is-on'); scrim.classList.add('is-on'); drawer.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); };
  const closeDrawer = () => { drawer.classList.remove('is-on'); scrim.classList.remove('is-on'); drawer.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); };
  $('#openList').addEventListener('click', openDrawer);
  $('#closeList').addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);

  const toggle = (id) => {
    const m = byId[id]; if (!m) return;
    const adding = !has(id);
    list = adding ? [...list, id] : list.filter(x => x !== id);
    store.set('vp2_list', list);
    sync();
    const btn = $('#openList'); btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
    if (adding) {
      if (list.length === 1 && !drawer.classList.contains('is-on')) setTimeout(openDrawer, 250);
      else toast(`<img src="${U(m.img, 80, 80)}" alt=""><span>${m.name} added · ${list.length} in shortlist</span><button>View</button>`);
    }
  };

  const sync = () => {
    const n = list.length;
    $('#listCount').textContent = n;
    $('#drawerCount').textContent = n;
    $$('[data-id]').forEach(el => el.classList.toggle('is-listed', has(el.dataset.id)));
    $$('.pb-add').forEach(b => { b.textContent = has(b.dataset.add) ? '♥ Shortlisted' : '♥ Shortlist'; b.classList.toggle('is-listed', has(b.dataset.add)); });
    // drawer list
    const dl = $('#drawerList');
    dl.innerHTML = list.map(id => { const m = byId[id]; return `<li><img src="${U(m.img, 120, 150)}" alt=""><div><b>${m.name}</b><small>${m.type} · ${m.h} m</small></div><button data-rm="${id}" aria-label="Remove ${m.name}">✕</button></li>`; }).join('')
      + addons.map(a => `<li><span class="ai">✓</span><div><b>${a}</b><small>Add-on service</small></div><button data-rmaddon="${a}" aria-label="Remove ${a}">✕</button></li>`).join('');
    $('#drawerEmpty').hidden = n > 0;
    // goal
    const goal = 3;
    $('#goalTxt').innerHTML = n >= goal ? '<b>Unlocked:</b> free on-site coordinator 🎉' : `Add <b>${goal - n} more</b> model${goal - n > 1 ? 's' : ''} for a <b>free on-site coordinator</b>`;
    $('#goalBar').style.width = Math.min(100, n / goal * 100) + '%';
    // suggestions
    const last = byId[list[list.length - 1]];
    const tagset = last ? last.tags.split(' ') : ['photo'];
    const sugg = MODELS.filter(m => !has(m.id)).sort((a, b) => (b.tags.split(' ').filter(t => tagset.includes(t)).length) - (a.tags.split(' ').filter(t => tagset.includes(t)).length) || (b.badge ? 1 : 0) - (a.badge ? 1 : 0)).slice(0, 3);
    $('#suggestTitle').textContent = last ? `Often booked with ${last.name}` : 'Most booked this month';
    $('#miniModels').innerHTML = sugg.map(m => `<button data-add="${m.id}" aria-label="Add ${m.name}"><img src="${U(m.img, 240, 320)}" alt="" loading="lazy"><i>+</i><span>${m.name}</span></button>`).join('');
    $('#suggestWrap').hidden = sugg.length === 0;
    // addons
    $$('#addons li').forEach(li => { const on = addons.includes(li.dataset.addon); li.classList.toggle('is-on', on); $('button', li).textContent = on ? 'Added ✓' : 'Add'; });
    // whatsapp
    const names = list.map(id => byId[id].name).join(', ');
    const txt = `Hola VPmodels, quisiera cotizar${names ? ' con: ' + names : ''}${addons.length ? '. Extras: ' + addons.join(', ') : ''}`;
    $('#drawerWa').href = 'https://wa.me/?text=' + encodeURIComponent(txt);
    // summary in book section
    $('#summaryList').innerHTML = n ? list.map(id => { const m = byId[id]; return `<span><img src="${U(m.img, 60, 60)}" alt="">${m.name}</span>`; }).join('') + addons.map(a => `<span>＋ ${a}</span>`).join('')
      : '<span class="summary__empty">No models yet — <a href="#talent">browse talent</a> or let us choose for you.</span>';
    // modal button
    if (modalId) $('#mAdd').textContent = has(modalId) ? '♥ In your shortlist' : '♥ Add to shortlist';
  };

  $('#addons').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const a = b.closest('li').dataset.addon;
    addons = addons.includes(a) ? addons.filter(x => x !== a) : [...addons, a];
    store.set('vp2_addons', addons); sync();
  });
  $('#drawerList').addEventListener('click', e => {
    const r = e.target.closest('[data-rm]'), ra = e.target.closest('[data-rmaddon]');
    if (r) toggle(r.dataset.rm);
    if (ra) { addons = addons.filter(x => x !== ra.dataset.rmaddon); store.set('vp2_addons', addons); sync(); }
  });
  $('#requestBtn').addEventListener('click', () => { closeDrawer(); goTo('#book'); });

  /* ---------------- Comp card modal ---------------- */
  const modal = $('#modal');
  let modalId = null;
  const openModal = id => {
    const m = byId[id]; if (!m) return;
    modalId = id;
    $('#mImgs').innerHTML = `<img src="${U(m.img, 800, 1100)}" alt="${m.name}"><img src="${U(m.img, 500, 500, '&crop=faces')}" alt=""><img src="${U(m.img, 500, 500, '&crop=bottom')}" alt="">`;
    $('#mType').textContent = m.type;
    $('#mName').textContent = m.name;
    $('#mDl').innerHTML = `<div><dt>Height</dt><dd>${m.h} m</dd></div><div><dt>Based in</dt><dd>${m.city}</dd></div><div><dt>Instagram</dt><dd>${m.ig}</dd></div>`;
    $('#mBio').textContent = `${m.name} is available for ${m.type.toLowerCase().replace(' · ', ' and ')} bookings. Full comp card, rates and availability are sent with your shortlist within 24 hours.`;
    sync();
    modal.classList.add('is-on'); modal.setAttribute('aria-hidden', 'false');
    lenis && lenis.stop();
    setTimeout(() => $('.modal__x').focus(), 50);
  };
  const closeModal = () => { modal.classList.remove('is-on'); modal.setAttribute('aria-hidden', 'true'); modalId = null; if (!drawer.classList.contains('is-on')) lenis && lenis.start(); };
  modal.addEventListener('click', e => { if (e.target.closest('[data-mclose]')) closeModal(); });
  $('#mAdd').addEventListener('click', () => modalId && toggle(modalId));
  $('#mBook').addEventListener('click', () => { if (modalId && !has(modalId)) { list.push(modalId); store.set('vp2_list', list); sync(); } closeModal(); goTo('#book'); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeDrawer(); closeMenu(); } });

  /* global delegation for add / view */
  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]'), view = e.target.closest('[data-view]');
    if (add) { e.preventDefault(); toggle(add.dataset.add); }
    else if (view) { e.preventDefault(); openModal(view.dataset.view); }
  });

  /* ---------------- Apply form (Únete) ---------------- */
  const af = $('#applyForm');
  const markErr = (el, bad) => { const f = el.closest('.fld'); f && f.classList.toggle('is-err', bad); return bad; };
  const validate = (els) => { let ok = true, first; els.forEach(el => { const bad = !el.checkValidity() || (el.required && !el.value.trim()); if (markErr(el, bad)) { ok = false; first = first || el; } }); first && first.focus(); return ok; };
  const showApply = n => {
    $$('.apply__pane', af).forEach(p => p.classList.toggle('is-on', +p.dataset.pane === n));
    $('#applyStep').textContent = `Paso ${n} de 2`; $('#applyBar').style.width = n * 50 + '%';
  };
  $('#applyNext').addEventListener('click', () => { if (validate($$('[data-pane="1"] input', af))) showApply(2); });
  $('#applyBack').addEventListener('click', () => showApply(1));
  $('#photos').addEventListener('change', e => { const n = e.target.files.length; $('#photoInfo').textContent = n ? `${n} foto${n > 1 ? 's' : ''} seleccionada${n > 1 ? 's' : ''}${n < 3 ? ' · mínimo 3' : ' ✓'}` : 'Mínimo 3 · JPG, PNG o WEBP'; });
  af.addEventListener('submit', e => {
    e.preventDefault();
    const sel = $('[name="depto"]', af);
    let ok = validate([sel]);
    const ticks = $$('[name="tipo"]', af), fs = ticks[0].closest('.fld');
    const tickOk = ticks.some(t => t.checked); fs.classList.toggle('is-err', !tickOk);
    $$('.ticks b', af).forEach(b => b.style.borderColor = tickOk ? '' : 'var(--red)');
    if (!ok || !tickOk) return;
    $$('.apply__pane', af).forEach(p => p.classList.remove('is-on'));
    $('.apply__top', af).style.display = 'none'; $('h3', af).style.display = 'none'; $('.apply__sub', af).style.display = 'none';
    $('#applyDone').hidden = false;
  });
  af.addEventListener('input', e => { const f = e.target.closest('.fld'); f && f.classList.remove('is-err'); if (e.target.name === 'tipo') $$('.ticks b', af).forEach(b => b.style.borderColor = ''); });
  af.addEventListener('change', e => { const f = e.target.closest('.fld'); f && f.classList.remove('is-err'); if (e.target.name === 'tipo') $$('.ticks b', af).forEach(b => b.style.borderColor = ''); });

  /* ---------------- Quote wizard ---------------- */
  const wiz = $('#wiz');
  let wStep = 1;
  const showWiz = n => {
    wStep = n;
    $$('.wiz__pane', wiz).forEach(p => p.classList.toggle('is-on', +p.dataset.p === n));
    $$('.wiz__steps span', wiz).forEach(s => { const k = +s.dataset.s; s.classList.toggle('is-on', k === n); s.classList.toggle('is-done', k < n); });
    $('#wizBar').style.width = (n / 3 * 100) + '%';
  };
  $('#svcOpts').addEventListener('change', () => { $('#svcOpts').classList.remove('is-err'); setTimeout(() => showWiz(2), 280); });
  $('#svcOpts').addEventListener('click', e => { const l = e.target.closest('label'); if (l && $('input', l).checked && wStep === 1) setTimeout(() => showWiz(2), 280); });
  $$('[data-back]', wiz).forEach(b => b.addEventListener('click', () => showWiz(wStep - 1)));
  $('[data-next="3"]', wiz).addEventListener('click', () => { if (validate([$('[name="date"]', wiz)])) showWiz(3); });
  $$('.wiz__steps span', wiz).forEach(s => s.addEventListener('click', () => { const k = +s.dataset.s; if (k < wStep) showWiz(k); }));
  wiz.addEventListener('input', e => { const f = e.target.closest('.fld'); f && f.classList.remove('is-err'); });
  wiz.addEventListener('submit', e => {
    e.preventDefault();
    if (wStep !== 3) return;
    if (!validate([$('[name="name"]', wiz), $('[name="email"]', wiz)])) return;
    wiz.classList.add('is-done'); $('#wizDone').hidden = false;
  });
  const dateIn = $('[name="date"]', wiz); dateIn.min = new Date().toISOString().slice(0, 10);

  // service CTAs pre-select
  $$('.svc-cta').forEach(b => b.addEventListener('click', () => {
    const r = $(`#svcOpts input[value="${b.dataset.service}"]`);
    if (r) r.checked = true;
    showWiz(2);
    goTo('#book');
  }));

  /* ---------------- Services switcher ---------------- */
  const svcEl = $('#svc'), svcItems = $$('.svc__item'), svcSlides = $$('.svc__slide');
  let sIdx = 0, sTimer, svcIn = false;
  const SVC_T = 7000;
  svcEl.style.setProperty('--svc-t', SVC_T + 'ms');
  const setSvc = i => {
    if (i === sIdx) return;
    svcSlides.forEach(sl => sl.classList.remove('was'));
    svcSlides[sIdx].classList.add('was');
    sIdx = i;
    svcItems.forEach((it, j) => { it.classList.toggle('is-on', j === i); $('.svc__head', it).setAttribute('aria-expanded', String(j === i)); });
    svcSlides.forEach((sl, j) => sl.classList.toggle('is-on', j === i));
    $('#svcNum').textContent = '0' + (i + 1);
  };
  new IntersectionObserver(([en]) => { svcIn = en.isIntersecting; }, { threshold: .35 }).observe(svcEl);
  if (!reduce) sTimer = setInterval(() => { if (!svcEl.classList.contains('is-paused') && svcIn) setSvc((sIdx + 1) % svcItems.length); }, SVC_T);
  svcItems.forEach((it, i) => $('.svc__head', it).addEventListener('click', () => {
    setSvc(i);
    // the visitor chose: stop auto-advance
    svcEl.dataset.stopped = '1'; svcEl.classList.add('is-paused'); clearInterval(sTimer);
    $$('.svc__prog').forEach(p => { p.style.animation = 'none'; });
  }));
  svcEl.addEventListener('mouseenter', () => svcEl.classList.add('is-paused'));
  svcEl.addEventListener('mouseleave', () => { if (!svcEl.dataset.stopped) svcEl.classList.remove('is-paused'); });

  /* ---------------- Counters ---------------- */
  const count = el => {
    const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), t0 = performance.now(), dur = 1600;
    const tick = t => { const p = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - p, 4)); el.textContent = v.toFixed(dec); if (p < 1) requestAnimationFrame(tick); };
    reduce ? (el.textContent = end.toFixed(dec)) : requestAnimationFrame(tick);
  };

  /* ---------------- Reveal (IntersectionObserver) ---------------- */
  const rvTargets = ['.head', '.tile', '.steps li', '.feat', '.join', '.book__copy', '.wiz', '.acc', '.final__box', '.ftr__grid > div', '.talent__foot', '.wall'];
  rvTargets.forEach(sel => $$(sel).forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = (sel === '.tile' || sel === '.feat' || sel === '.steps li' ? (i % 4) * 0.08 : 0) + 's'; }));
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    el.classList.add('is-in');
    $$('[data-count]', el).forEach(count);
    io.unobserve(el);
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.rv, #steps').forEach(el => io.observe(el));
  // reach tile bars rely on .tile--reach.is-in (it is an .rv)
  // clear inline delays after reveal so hover transitions feel instant
  document.addEventListener('transitionend', e => { if (e.target.classList && e.target.classList.contains('rv') && e.propertyName === 'transform') e.target.style.transitionDelay = ''; });

  /* ---------------- Header, nav pill, mobile menu ---------------- */
  const hdr = $('#hdr'), nav = $('.nav'), pill = $('#navPill');
  const navLinks = $$('a', nav);
  const movePill = a => { if (!a) { pill.style.opacity = 0; return; } pill.style.opacity = 1; pill.style.left = a.offsetLeft + 'px'; pill.style.width = a.offsetWidth + 'px'; };
  navLinks.forEach(a => a.addEventListener('mouseenter', () => movePill(a)));
  nav.addEventListener('mouseleave', () => movePill($('a.is-active', nav)));
  const sections = navLinks.map(a => $(a.getAttribute('href')));

  const mBtn = $('#menuBtn'), mm = $('#mmenu');
  const closeMenu = () => { mm.classList.remove('is-on'); mBtn.setAttribute('aria-expanded', 'false'); };
  mBtn.addEventListener('click', () => { const on = !mm.classList.contains('is-on'); mm.classList.toggle('is-on', on); mBtn.setAttribute('aria-expanded', String(on)); });
  $$('a', mm).forEach(a => a.addEventListener('click', closeMenu));

  /* ---------------- Smooth scroll + anchors ---------------- */
  const goTo = (sel) => {
    const el = typeof sel === 'string' ? $(sel) : sel; if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -90, duration: 1.4 });
    else scrollTo({ top: el.getBoundingClientRect().top + scrollY - 90, behavior: reduce ? 'auto' : 'smooth' });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const h = a.getAttribute('href'); if (h.length < 2) return;
    const t = $(h); if (!t) return;
    e.preventDefault(); closeMenu(); goTo(t);
  });

  /* ---------------- Scroll loop ---------------- */
  const mbar = $('#mbar');
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY, vh = innerHeight;
    // header hide on scroll down
    hdr.classList.toggle('is-hidden', y > 500 && y > lastY + 2 && !mm.classList.contains('is-on'));
    if (y < lastY - 2 || y < 500) hdr.classList.remove('is-hidden');
    lastY = y;
    // active nav
    let act = null;
    sections.forEach((s, i) => { if (s) { const r = s.getBoundingClientRect(); if (r.top < vh * 0.4 && r.bottom > vh * 0.4) act = navLinks[i]; } });
    navLinks.forEach(a => a.classList.toggle('is-active', a === act));
    if (!nav.matches(':hover')) movePill(act);
    // mobile bar
    const bookR = $('#book').getBoundingClientRect();
    mbar.classList.toggle('is-on', y > vh * 0.7 && !(bookR.top < vh && bookR.bottom > 0));
    // about words
    const br = big.getBoundingClientRect();
    const prog = Math.max(0, Math.min(1, (vh * 0.85 - br.top) / (br.height + vh * 0.35)));
    const lit = Math.round(prog * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < lit));
  };

  /* ---------------- Design notes (?notes=1) ---------------- */
  const notesBtn = $('#notesToggle');
  $$('[data-note]').forEach(sec => {
    const d = NOTES[sec.dataset.note]; if (!d) return;
    const box = document.createElement('aside');
    box.className = 'cro';
    box.innerHTML = `<b><i>${sec.dataset.note}</i>${d[0]}</b><p>${d[1]}</p><button aria-label="Minimise note">–</button>`;
    box.querySelector('button').addEventListener('click', () => box.classList.toggle('is-min'));
    sec.prepend(box);
  });
  const setNotes = on => { document.body.classList.toggle('notes-on', on); notesBtn.setAttribute('aria-pressed', String(on)); $('em', notesBtn).textContent = on ? 'Hide notes' : 'Why this layout'; };
  notesBtn.addEventListener('click', () => setNotes(!document.body.classList.contains('notes-on')));
  if (/[?&]notes=1/.test(location.search)) setNotes(true);

  /* ---------------- Init ---------------- */
  renderTrack('all');
  layout(); fill();
  sync();
  allPills();
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);

  let started = false;
  const start = () => {
    if (started) return; started = true;
    if (window.Lenis && !reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(() => {
      document.body.classList.add('is-ready');
      setTimeout(() => { spread = true; fcards.forEach((c, i) => { c.style.transitionDelay = (Math.abs(wrapD(i)) * .07) + 's'; }); layout(); setTimeout(() => fcards.forEach(c => { c.style.transitionDelay = ''; }), 1600); restartFan(); }, 350);
      const t = $('.hero__title');
      $$('.w', t).forEach((w, i) => w.style.transitionDelay = (i * 0.07) + 's');
      t.classList.add('is-in');
    });
  };
  if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
  // safety: never leave the hero hidden
  setTimeout(() => { if (!document.body.classList.contains('is-ready')) start(); }, 2500);
})();
