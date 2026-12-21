(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const params = new URLSearchParams(location.search);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('sp_' + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('sp_' + k, JSON.stringify(v)); } catch {} }
  };

  /* ---------- Toast ---------- */
  const toastEl = $('.toast'); let toastT;
  const toast = (msg) => { toastEl.textContent = msg; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 2600); };

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
  }
  const headerH = () => $('.header').offsetHeight + 8;
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const t = $(id); if (!t) return;
    e.preventDefault(); closeAll(); closeMenu();
    if (lenis) lenis.scrollTo(t, { offset: -headerH() + 8 });
    else window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - headerH() + 8, behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* ---------- Header + mobile bar ---------- */
  const header = $('.header'), mbar = $('.mbar'), hero = $('.hero');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', scrollY > 10);
    mbar.classList.toggle('is-on', scrollY > hero.offsetHeight * 0.6);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Mobile menu ---------- */
  const burger = $('.burger'), mnav = $('.mnav');
  function closeMenu() { burger.setAttribute('aria-expanded', 'false'); mnav.classList.remove('is-open'); mnav.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open); mnav.classList.toggle('is-open', open); mnav.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  /* ---------- Content data ---------- */
  const IMG = 'images/';
  const CATALOG = {
    'when-dies':   { t: 'What to Do When Someone Dies', s: 'Guide + first-days checklist', img: IMG + 'guides.jpg' },
    'funeral':     { t: 'Funeral Arrangements & Final Disposition', s: 'Guide + comparison checklist', img: IMG + 'venues.jpg' },
    'estate':      { t: 'How to Settle an Estate', s: 'Guide + paperwork checklist', img: IMG + 'learn.jpg' },
    'celebration': { t: 'Planning a Celebration of Life', s: 'Guide + event checklist', img: IMG + 'flowers.jpg' },
    'grief':       { t: 'How to Cope With Grief', s: 'Guide + self-care plan', img: IMG + 'library.jpg' },
    'ebook':       { t: '7 Ways to Create an Amazing Celebration of Life', s: 'Free ebook (PDF)', img: IMG + 'peony-hands.jpg' },
    'eulogy':      { t: 'Poems & Readings for a Eulogy', s: 'Healing Library collection', img: IMG + 'magazine.jpg' },
    'directives':  { t: 'Advance Directives, Explained', s: 'Learn article + form links', img: IMG + 'hero.jpg' }
  };
  const PAIRS = {
    'when-dies': ['funeral', 'estate', 'grief'], 'funeral': ['celebration', 'when-dies', 'eulogy'],
    'estate': ['when-dies', 'directives', 'grief'], 'celebration': ['ebook', 'eulogy', 'funeral'],
    'grief': ['eulogy', 'celebration', 'ebook'], 'ebook': ['celebration', 'eulogy', 'funeral'],
    'eulogy': ['celebration', 'ebook', 'grief'], 'directives': ['estate', 'funeral', 'grief']
  };

  /* ---------- Intent router ---------- */
  const PATHS = {
    died:      { steps: ['Get a legal pronouncement of death', 'Tell close family, and ask one person to help', 'Choose a funeral home or cremation provider'], cta: 'See the first steps checklist', href: '#urgent' },
    celebrate: { steps: ['Download our free celebration of life ebook', 'Follow the step-by-step planning guide', 'Find a celebrant, venue or musician near you'], cta: 'Get the free ebook', href: '#ebook' },
    grief:     { steps: ['Read: How to cope with grief after a loss', 'Find a grief support group or retreat', 'Browse books, music and poetry for comfort'], cta: 'Find grief support events', href: '#events' },
    ahead:     { steps: ['Learn about advance directives and wills', 'Write down your wishes for your service', 'Talk to your family. We show you how'], cta: 'Start planning ahead', href: '#guides', tab: 2 },
    ill:       { steps: ['Understand hospice and palliative care', 'Learn what to expect in the final weeks', 'Find caregiver support and resources'], cta: 'Explore end-of-life topics', href: '#pillars' }
  };
  const steps = $('.router__steps'), rcta = $('.router__cta');
  const setPath = (key, anim) => {
    const p = PATHS[key];
    steps.innerHTML = p.steps.map(s => `<li>${s}</li>`).join('');
    rcta.innerHTML = `${p.cta} <span aria-hidden="true">→</span>`;
    rcta.setAttribute('href', p.href);
    rcta.dataset.tab = p.tab ?? '';
    if (anim) { steps.classList.remove('swap'); void steps.offsetWidth; steps.classList.add('swap'); }
  };
  $$('.chip').forEach(c => c.addEventListener('click', () => {
    $$('.chip').forEach(x => x.classList.toggle('is-active', x === c));
    setPath(c.dataset.path, true);
  }));
  setPath('died');
  rcta.addEventListener('click', () => { if (rcta.dataset.tab) selectGuide(+rcta.dataset.tab); });

  /* ---------- Urgent checklist ---------- */
  const boxes = $$('.checklist input'), bar = $('.ring__bar'), cnt = $('[data-urgent-count]');
  const saved = store.get('urgent', []);
  boxes.forEach((b, i) => { b.checked = !!saved[i]; b.addEventListener('change', updUrgent); });
  function updUrgent() {
    const done = boxes.filter(b => b.checked).length;
    cnt.textContent = `${done}/${boxes.length}`;
    bar.style.strokeDashoffset = 119.4 * (1 - done / boxes.length);
    store.set('urgent', boxes.map(b => b.checked));
  }
  updUrgent();

  /* ---------- Planning guides ---------- */
  const GUIDES = [
    { id: 'when-dies', tab: 'What to Do When Someone Dies', sub: 'The first hours, days and weeks', time: '10 min read', n: 8,
      desc: 'A calm, practical walk-through of the first days after a death, from the legal steps to telling people and caring for yourself.',
      list: ['Pronouncement of death', 'Notify family & friends', 'Find the will & wishes', 'Choose a funeral provider', 'Order death certificates', 'Notify employer & agencies', 'Secure home & accounts', 'Ask for help, and rest'],
      href: 'https://sevenponds.com/planning-guides/when-someone-dies' },
    { id: 'funeral', tab: 'Funeral Arrangements & Disposition', sub: 'Burial, cremation & green options', time: '12 min read', n: 8,
      desc: 'Compare burial, cremation, green burial and newer options side by side, with questions to ask and how to keep costs fair.',
      list: ['Know your options', 'Check pre-arrangements', 'Compare providers & prices', 'Choose burial or cremation', 'Plan the service', 'Select casket, urn or shroud', 'Write the obituary', 'Arrange the reception'],
      href: 'https://sevenponds.com/planning-guides/funeral-arrangements-disposition' },
    { id: 'estate', tab: 'How to Settle an Estate', sub: 'Probate, paperwork & accounts', time: '15 min read', n: 8,
      desc: 'Settling an estate can feel huge. This guide splits it into clear steps, from finding documents to closing accounts.',
      list: ['Locate the will', 'Understand probate', 'Inventory assets & debts', 'Notify banks & creditors', 'Close or transfer accounts', 'File final taxes', 'Handle digital assets', 'Distribute the estate'],
      href: 'https://sevenponds.com/planning-guides/settling-an-estate' },
    { id: 'celebration', tab: 'Planning a Celebration of Life', sub: 'Ideas, venues & a full checklist', time: '11 min read', n: 8,
      desc: 'Create a gathering that truly reflects the person you love, with ideas for venues, music, readings, rituals and keepsakes.',
      list: ['Set the tone & theme', 'Pick a date & venue', 'Invite guests', 'Choose music & readings', 'Add a meaningful ritual', 'Write the eulogy', 'Plan food & flowers', 'Keepsakes for guests'],
      href: 'https://sevenponds.com/planning-guides/celebration-of-life-remembrance-event' },
    { id: 'grief', tab: 'How to Cope With Grief', sub: 'Gentle support after a loss', time: '9 min read', n: 6,
      desc: 'There is no right way to grieve. Learn what to expect, how to care for yourself, and where to find support when you need it.',
      list: ['Know grief is not linear', 'Care for your body', 'Lean on your people', 'Find a support group', 'Honor anniversaries', 'Know when to get help'],
      href: 'https://sevenponds.com/planning-guides/grieving-process' }
  ];
  const tabsEl = $('.guides__tabs'), panel = $('.guides__panel');
  tabsEl.innerHTML = GUIDES.map((g, i) => `<button class="gtab" role="tab" id="gt${i}" aria-selected="${i === 0}" data-i="${i}"><span class="gtab__n">0${i + 1}</span><span><b>${g.tab}</b><small>${g.sub}</small></span></button>`).join('');
  function selectGuide(i, anim = true) {
    const g = GUIDES[i];
    $$('.gtab').forEach((t, j) => t.setAttribute('aria-selected', i === j));
    panel.setAttribute('aria-labelledby', 'gt' + i);
    $('.gp__time', panel).textContent = g.time;
    $('.gp__steps', panel).textContent = g.n + ' clear steps';
    $('.gp__title', panel).textContent = g.tab;
    $('.gp__desc', panel).textContent = g.desc;
    $('.gp__list', panel).innerHTML = g.list.map(s => `<li>${s}</li>`).join('');
    $('.gp__open', panel).href = g.href;
    const add = $('.gp__add', panel); add.dataset.add = g.id; syncAddBtn(add);
    if (anim) { panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap'); }
  }
  tabsEl.addEventListener('click', e => { const t = e.target.closest('.gtab'); if (t) selectGuide(+t.dataset.i); });
  tabsEl.addEventListener('keydown', e => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const cur = $$('.gtab').findIndex(t => t.getAttribute('aria-selected') === 'true');
    const n = (cur + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1) + GUIDES.length) % GUIDES.length;
    selectGuide(n); $$('.gtab')[n].focus();
  });

  /* ---------- Planning kit (side drawer) ---------- */
  let kit = store.get('kit', []).filter(id => CATALOG[id]);
  const drawer = $('.drawer'), scrim = $('.scrim');
  const kitList = $('[data-kit-list]'), kitEmpty = $('[data-kit-empty]'), upRow = $('[data-upsell]');
  function syncAddBtn(btn) {
    const on = kit.includes(btn.dataset.add);
    btn.textContent = on ? '✓ Saved to my kit' : (btn.classList.contains('gp__add') ? '+ Add checklist to my kit' : '+ Save to my kit');
  }
  function renderKit() {
    store.set('kit', kit);
    $$('[data-kit-count]').forEach(b => { b.textContent = kit.length; b.classList.toggle('has', kit.length > 0); });
    kitList.innerHTML = kit.map(id => { const c = CATALOG[id]; return `<li class="kit-item"><img src="${c.img}" alt=""><div><b>${c.t}</b><small>${c.s}</small></div><button data-remove="${id}" aria-label="Remove ${c.t}">Remove</button></li>`; }).join('');
    kitEmpty.hidden = kit.length > 0;
    const n = Math.min(kit.length, 5);
    $('[data-kit-n]').textContent = n;
    $('[data-kit-bar]').style.width = (n / 5 * 100) + '%';
    $('[data-kit-msg]').textContent = n >= 5 ? 'Complete! Your family share link is ready.' : n >= 3 ? `Binder cover unlocked. Save ${5 - n} more for a family share link.` : `Save ${3 - n} more to unlock the printable binder cover.`;
    // upsells: pairs of the last saved item first, then anything not saved
    const seed = kit[kit.length - 1] || 'when-dies';
    const pool = [...(PAIRS[seed] || []), ...Object.keys(CATALOG)].filter((id, i, a) => !kit.includes(id) && a.indexOf(id) === i).slice(0, 3);
    upRow.innerHTML = pool.map(id => { const c = CATALOG[id]; return `<div class="up"><img src="${c.img}" alt=""><div><b>${c.t}</b><small>${c.s}</small><button data-add="${id}">+ Add to kit</button></div></div>`; }).join('');
    $('.upsell').hidden = pool.length === 0;
    $$('button[data-add]').forEach(b => { if (!b.closest('.upsell')) syncAddBtn(b); });
  }
  function addToKit(id, openDrawer = true) {
    if (!CATALOG[id]) return;
    if (!kit.includes(id)) {
      kit.push(id); renderKit();
      $$('[data-kit-count]').forEach(b => { b.classList.add('bump'); setTimeout(() => b.classList.remove('bump'), 300); });
      toast('Saved to your Planning Kit');
    }
    if (openDrawer) openDrawerFn();
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]'); if (a) { e.preventDefault(); addToKit(a.dataset.add, true); }
    const r = e.target.closest('[data-remove]'); if (r) { kit = kit.filter(x => x !== r.dataset.remove); renderKit(); }
  });

  let lastFocus = null;
  const lockScroll = (on) => { document.documentElement.style.overflow = on ? 'hidden' : ''; if (lenis) on ? lenis.stop() : lenis.start(); };
  function openDrawerFn() {
    lastFocus = document.activeElement;
    drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); scrim.classList.add('is-on'); lockScroll(true);
    setTimeout(() => $('.icon-btn', drawer).focus(), 50);
  }
  const modal = $('.modal'), search = $('.search');
  function openModal(kind) {
    lastFocus = document.activeElement;
    $('.eyebrow', modal).textContent = kind === 'exit' ? 'Before you go' : 'Free ebook';
    $('#modal-t').textContent = kind === 'exit' ? 'Take our free guide with you.' : 'Get your free celebration of life guide.';
    modal.classList.add('is-on'); modal.setAttribute('aria-hidden', 'false'); lockScroll(true);
    setTimeout(() => $('input', modal).focus(), 80);
    sessionStorage.setItem('sp_modal', '1');
  }
  function closeAll() {
    const wasOpen = drawer.classList.contains('is-open') || modal.classList.contains('is-on') || search.classList.contains('is-on');
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); scrim.classList.remove('is-on');
    modal.classList.remove('is-on'); modal.setAttribute('aria-hidden', 'true');
    search.classList.remove('is-on'); search.setAttribute('aria-hidden', 'true');
    lockScroll(false);
    if (wasOpen && lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $$('[data-open]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.open; closeMenu();
    if (k === 'kit') openDrawerFn();
    if (k === 'ebook') openModal('ebook');
    if (k === 'search') { lastFocus = b; search.classList.add('is-on'); search.setAttribute('aria-hidden', 'false'); setTimeout(() => $('input', search).focus(), 80); }
  }));
  $$('[data-close]').forEach(b => b.addEventListener('click', closeAll));
  modal.addEventListener('click', e => { if (e.target === modal) closeAll(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); closeMenu(); closeNotes(); } });
  // keep keyboard focus inside the open drawer / modal
  document.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const box = drawer.classList.contains('is-open') ? drawer : modal.classList.contains('is-on') ? $('.modal__card') : null;
    if (!box) return;
    const f = $$('a[href],button:not([disabled]),input', box).filter(x => x.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  renderKit();
  selectGuide(0, false);

  /* ---------- Exit intent (desktop) ---------- */
  const canExit = () => !sessionStorage.getItem('sp_modal') && !store.get('subscribed', false);
  setTimeout(() => {
    document.addEventListener('mouseout', e => {
      if (!e.relatedTarget && e.clientY < 8 && canExit() && innerWidth > 900 && !drawer.classList.contains('is-open')) openModal('exit');
    });
  }, 8000);
  if (params.get('popup') === '1') setTimeout(() => openModal('exit'), 600);

  /* ---------- Forms ---------- */
  $$('form[data-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const inp = $('input[type=email]', f);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inp.value.trim())) { inp.classList.add('err'); inp.focus(); toast('Please enter a valid email address'); return; }
    inp.classList.remove('err');
    f.classList.add('is-done'); $('.capture__ok', f).hidden = false;
    store.set('subscribed', true);
    if (f.dataset.form === 'ebook' || f.dataset.form === 'modal') addToKit('ebook', false);
    if (f.dataset.form === 'modal') setTimeout(closeAll, 1800);
  }));
  $$('form[data-form] input').forEach(i => i.addEventListener('input', () => i.classList.remove('err')));

  /* ---------- Directory search (demo) ---------- */
  $('.finder').addEventListener('submit', () => {
    const what = $('#f-what').value, where = $('#f-where').value.trim();
    toast(`Showing ${what.toLowerCase()}${where ? ' near ' + where : ''} (demo)`);
  });
  $$('.cats a, .sections a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); toast('This links to the live category page'); }));
  $$('.pro-card a, .ev a').forEach(a => a.addEventListener('click', e => { if (a.getAttribute('href') === '#') { e.preventDefault(); toast('Opens the full listing on the live site'); } }));

  /* ---------- Events filter ---------- */
  $$('.seg').forEach(s => s.addEventListener('click', () => {
    $$('.seg').forEach(x => x.classList.toggle('is-active', x === s));
    $$('.ev').forEach(ev => ev.classList.toggle('is-hidden', s.dataset.ev !== 'all' && ev.dataset.type !== s.dataset.ev));
  }));

  /* ---------- Quotes ---------- */
  const qs = $$('.q'), dots = $$('.q-dots button'); let qi = 0, qt;
  const showQ = i => { qi = i; qs.forEach((q, j) => q.classList.toggle('is-on', j === i)); dots.forEach((d, j) => d.classList.toggle('is-on', j === i)); };
  const cycle = () => { clearInterval(qt); if (!reduce) qt = setInterval(() => showQ((qi + 1) % qs.length), 6500); };
  dots.forEach((d, i) => d.addEventListener('click', () => { showQ(i); cycle(); }));
  cycle();

  /* ---------- Animations ---------- */
  if (window.gsap && window.ScrollTrigger && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.hero__title .line', { yPercent: 105, duration: 1.2, ease: 'power4.out', stagger: .12, delay: .1 });
    gsap.from('.hero .eyebrow, .hero__lede, .router', { y: 24, opacity: 0, duration: 1, ease: 'power3.out', stagger: .1, delay: .35 });
    gsap.from('.arch', { clipPath: 'inset(100% 0 0 0 round 999px 999px 28px 28px)', duration: 1.4, ease: 'power4.inOut', delay: .2 });
    gsap.from('.float-card', { y: 30, opacity: 0, duration: 1, ease: 'power3.out', stagger: .15, delay: 1 });
    gsap.to('.arch img', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__ponds', { rotate: 40, scale: 1.1, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    const groups = ['.sec-head', '.urgent__intro', '.checklist li', '.tile', '.guides__ui', '.book-wrap', '.ebook__copy', '.finder', '.pro-card', '.ev', '.mag__lead', '.mag__side > *', '.library__quote', '.lib li', '.story', '.partners__img', '.partners__copy', '.acc details', '.final__in > *'];
    groups.forEach(sel => {
      $$(sel).forEach(el => el.classList.add('rv'));
      ScrollTrigger.batch(sel, {
        start: 'top 88%', once: true,
        onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .08, overwrite: true })
      });
    });
    addEventListener('load', () => ScrollTrigger.refresh());
  }

  /* ---------- Design notes (?notes=1) ---------- */
  const NOTES = [
    ['Announcement bar: free ebook', 'The site\'s best lead magnet is promoted on every page view. Visitors who are not ready to act today still leave as an email subscriber we can nurture.'],
    ['Hero + "What brings you here today?"', 'Visitors arrive in very different moments (a death today vs. planning ahead). One question routes each person to their exact next step in one click, so nobody has to dig through a 60-link menu. A warm, hopeful image and the brand line keep it human.'],
    ['"Someone just died?" checklist', 'The most urgent, highest-intent visitors get help right away, not after scrolling. The tick-off checklist remembers progress, builds trust, and leads to the full guide and the Planning Kit. The phone number is visible for anyone who needs a person.'],
    ['Everything in one place (6 pillars)', 'Explains the whole offer in one glance using the client\'s own photos. The big tile gives Learn the most weight because it feeds SEO traffic into every other section.'],
    ['Interactive planning guides', 'Guides are the core value. Tabs show the steps up front (proof of usefulness) before asking for a click. "Add checklist to my kit" is a soft, no-pressure micro-conversion.'],
    ['Ebook lead capture', 'A 3D book and three clear benefits make the free download feel valuable. One field only, and the reassurance line removes the fear of spam. Placed after visitors have seen value.'],
    ['Venues & Services finder', 'The directory is how partners get value (and how SevenPonds earns). A search bar with category chips and featured listings makes it easy to use, and the strip below recruits new providers.'],
    ['Upcoming events', 'Shows the site is active and that people are not alone. Online / in-person filter, clear price and one button per event. "List it free" brings in more event hosts.'],
    ['Magazine highlights', 'Real articles show depth and authority. The newsletter box sits right next to the content people enjoy, which is where sign-up rates are highest.'],
    ['Healing Library', 'An emotional pause in the page. Rotating quotes give comfort, then six simple doors into books, films, music and poetry.'],
    ['Reader stories', 'Social proof from people in the same situation reduces doubt. These are sample quotes for layout, to be replaced with real ones from the client.'],
    ['Partner Network', 'Speaks directly to professionals (the B2B audience) with clear benefits and one button. Kept low on the page so it never distracts grieving families.'],
    ['FAQ', 'Answers the last questions before someone commits (is it free? is it vetted?) and supports SEO with question-style content.'],
    ['Final call to action', 'Ends with the client\'s own line, "We care. And we know you do too.", and one last easy way to stay connected.']
  ];
  const notesEl = $('.notes'), notesBtn = $('.notes-btn');
  function closeNotes() { notesEl.classList.remove('is-open'); notesEl.setAttribute('aria-hidden', 'true'); }
  if (params.get('notes') === '1') {
    notesBtn.hidden = false;
    $('.notes__list').innerHTML = NOTES.map((n, i) => `<li id="note-${i + 1}"><b><i>${i + 1}</i>${n[0]}</b>${n[1]}</li>`).join('') +
      `<li><b><i>+</i>Planning Kit side drawer</b>The "My Kit" button opens a side drawer where visitors save guides and checklists. A progress bar (3 = binder cover, 5 = family share link) and "Families often add these too" suggestions encourage people to save more, then one email field sends the whole kit, turning readers into subscribers.</li>` +
      `<li><b><i>+</i>Other conversion helpers</b>Exit-intent ebook popup on desktop (try ?popup=1), sticky mobile bar with the two key actions, sticky header with "Someone just died?" button, site search, and gentle motion that respects reduced-motion settings.</li>`;
    $$('[data-note]').forEach(sec => {
      const pin = document.createElement('button'); pin.className = 'note-pin'; pin.textContent = sec.dataset.note;
      pin.setAttribute('aria-label', 'Design note ' + sec.dataset.note);
      pin.addEventListener('click', () => {
        notesEl.classList.add('is-open'); notesEl.setAttribute('aria-hidden', 'false');
        const li = $('#note-' + sec.dataset.note); li.scrollIntoView({ block: 'center' }); li.classList.add('flash'); setTimeout(() => li.classList.remove('flash'), 1600);
      });
      sec.appendChild(pin);
    });
    notesBtn.addEventListener('click', () => { notesEl.classList.toggle('is-open'); notesEl.setAttribute('aria-hidden', !notesEl.classList.contains('is-open')); });
    $('[data-notes-close]').addEventListener('click', closeNotes);
  }
})();
