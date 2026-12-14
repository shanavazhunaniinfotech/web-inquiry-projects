(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const img = (id, w = 200, h = 260) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=65`;
  document.documentElement.classList.add('js');

  /* ---------- Header / nav ---------- */
  const hdr = $('#hdr'), burger = $('#burger'), mnav = $('#mnav'), mbar = $('#mbar');
  const onScroll = () => {
    const y = window.scrollY;
    hdr.classList.toggle('is-scrolled', y > 20);
    mbar.classList.toggle('is-on', y > window.innerHeight * 0.6);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  burger.addEventListener('click', () => {
    const on = !mnav.classList.contains('is-on');
    mnav.classList.toggle('is-on', on);
    burger.setAttribute('aria-expanded', on);
  });
  $$('#mnav a').forEach(a => a.addEventListener('click', () => { mnav.classList.remove('is-on'); burger.setAttribute('aria-expanded', false); }));

  // active nav link
  const navLinks = $$('.nav a');
  const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollToEl = (el) => {
    if (!el) return;
    const off = hdr.offsetHeight + 10;
    if (lenis) lenis.scrollTo(el, { offset: -off, duration: 1.2 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - off, behavior: reduce ? 'auto' : 'smooth' });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const el = $(id);
    if (!el) return;
    e.preventDefault();
    if (a.hasAttribute('data-close')) closeDrawer();
    scrollToEl(el);
  });

  /* ---------- Model filters ---------- */
  $$('.chip').forEach(ch => ch.addEventListener('click', () => {
    $$('.chip').forEach(c => c.classList.toggle('is-on', c === ch));
    const f = ch.dataset.filter;
    $$('.card').forEach(card => {
      const show = f === 'all' || card.dataset.tags.split(' ').includes(f);
      card.classList.toggle('is-hidden', !show);
    });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }));

  /* ---------- Shortlist (side drawer) ---------- */
  const cards = $$('.card');
  const models = Object.fromEntries(cards.map(c => [c.dataset.id, { id: c.dataset.id, name: c.dataset.name, img: c.dataset.img, meta: c.dataset.meta, tags: c.dataset.tags }]));
  let list = [], addons = [];
  try { list = JSON.parse(localStorage.getItem('vp_list') || '[]').filter(id => models[id]); addons = JSON.parse(localStorage.getItem('vp_addons') || '[]'); } catch (e) {}
  const save = () => { try { localStorage.setItem('vp_list', JSON.stringify(list)); localStorage.setItem('vp_addons', JSON.stringify(addons)); } catch (e) {} };

  const drawer = $('#drawer'), scrim = $('#scrim');
  const openDrawer = () => { drawer.classList.add('is-on'); scrim.classList.add('is-on'); drawer.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); setTimeout(() => $('#closeList').focus(), 300); };
  function closeDrawer() { drawer.classList.remove('is-on'); scrim.classList.remove('is-on'); drawer.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); }
  $('#openList').addEventListener('click', openDrawer);
  $('#closeList').addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

  const GOAL = 3;
  function render() {
    // counts
    $('#listCount').textContent = list.length;
    $('#drawerCount').textContent = `(${list.length})`;
    cards.forEach(c => {
      const on = list.includes(c.dataset.id);
      c.classList.toggle('is-listed', on);
      $('.heart', c).setAttribute('aria-label', `${on ? 'Remove' : 'Add'} ${c.dataset.name} ${on ? 'from' : 'to'} shortlist`);
      $('.card__add', c).textContent = on ? '✓ In your shortlist' : '+ Add to shortlist';
    });
    // list
    const ul = $('#drawerList');
    ul.innerHTML = list.map(id => { const m = models[id]; return `<li><img src="${img(m.img, 120, 150)}" alt=""><div><b>${m.name}</b><small>${m.meta}</small></div><button data-remove="${id}">Remove</button></li>`; }).join('')
      + addons.map(a => `<li class="is-addon"><span class="ai">${addonIcon(a)}</span><div><b style="text-transform:none;letter-spacing:0">${a}</b><small>Add-on service</small></div><button data-remove-addon="${a}">Remove</button></li>`).join('');
    $('#drawerEmpty').hidden = list.length > 0 || addons.length > 0;
    // goal
    const left = GOAL - list.length;
    $('#goalTxt').innerHTML = left > 0
      ? `Add <b>${left} more model${left > 1 ? 's' : ''}</b> to unlock a <b>free on-site coordinator</b>`
      : `🎉 You've unlocked a <b>free on-site coordinator</b> for this booking`;
    $('#goalBar').style.width = Math.min(100, list.length / GOAL * 100) + '%';
    // suggestions: same-category models not yet added
    const lastTags = list.length ? models[list[list.length - 1]].tags.split(' ') : ['live'];
    const pool = Object.values(models).filter(m => !list.includes(m.id))
      .sort((a, b) => score(b) - score(a)).slice(0, 3);
    function score(m) { return m.tags.split(' ').filter(t => lastTags.includes(t)).length; }
    $('#suggestModels').hidden = pool.length === 0;
    $('#miniModels').innerHTML = pool.map(m => `<button data-add="${m.id}" aria-label="Add ${m.name} to shortlist"><img src="${img(m.img)}" alt=""><i>+</i><span>${m.name}</span></button>`).join('');
    $$('#addons li').forEach(li => li.classList.toggle('is-on', addons.includes(li.dataset.addon)));
    $$('#addons li button').forEach(b => b.textContent = addons.includes(b.closest('li').dataset.addon) ? 'Added' : 'Add');
    // request + WA
    $('#requestBtn').disabled = false;
    const names = list.map(id => models[id].name).join(', ');
    const txt = `Hola VPmodels! Me gustaría cotizar${names ? ' a: ' + names : ' modelos'}${addons.length ? ' + ' + addons.join(', ') : ''}.`;
    $('#drawerWa').href = 'https://wa.me/?text=' + encodeURIComponent(txt);
    // quote pills
    $('#quoteChosen').hidden = list.length === 0;
    $('#quotePills').innerHTML = list.map(id => `<span><img src="${img(models[id].img, 60, 60)}" alt="">${models[id].name}</span>`).join('') + addons.map(a => `<span style="padding-left:10px">${a}</span>`).join('');
  }
  function addonIcon(a) { const li = $$('#addons li').find(l => l.dataset.addon === a); return li ? $('.ai', li).textContent : '✦'; }

  const toastEl = $('#toast'); let tt;
  function toast(html) {
    toastEl.innerHTML = html; toastEl.classList.add('is-on');
    clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('is-on'), 3200);
  }
  toastEl.addEventListener('click', e => { if (e.target.matches('button')) { toastEl.classList.remove('is-on'); openDrawer(); } });

  function toggle(id, fromDrawer) {
    const i = list.indexOf(id);
    if (i > -1) list.splice(i, 1); else list.push(id);
    save(); render();
    const btn = $('#openList'); btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
    if (i === -1 && !fromDrawer) {
      if (list.length === 1) openDrawer();
      else toast(`❤ ${models[id].name} added to your shortlist <button>View (${list.length})</button>`);
    }
  }
  cards.forEach(c => {
    $('.card__img', c).addEventListener('click', e => { toggle(c.dataset.id); });
  });
  drawer.addEventListener('click', e => {
    const r = e.target.closest('[data-remove]'); if (r) toggle(r.dataset.remove, true);
    const ra = e.target.closest('[data-remove-addon]'); if (ra) { addons = addons.filter(a => a !== ra.dataset.removeAddon); save(); render(); }
    const ad = e.target.closest('[data-add]'); if (ad) toggle(ad.dataset.add, true);
    const ab = e.target.closest('#addons button');
    if (ab) { const a = ab.closest('li').dataset.addon; addons = addons.includes(a) ? addons.filter(x => x !== a) : [...addons, a]; save(); render(); }
  });
  $('#requestBtn').addEventListener('click', () => {
    closeDrawer();
    setTimeout(() => { scrollToEl($('#book')); }, 250);
  });
  render();

  /* ---------- Services → preselect quote ---------- */
  $$('.svc__cta').forEach(b => b.addEventListener('click', () => {
    const r = $$('#svcOpts input').find(i => i.value === b.dataset.service);
    if (r) r.checked = true;
    scrollToEl($('#book'));
  }));

  /* ---------- Forms ---------- */
  const today = new Date().toISOString().split('T')[0];
  const dateIn = $('input[type="date"]'); if (dateIn) dateIn.min = today;

  function check(fields) {
    let ok = true, first = null;
    fields.forEach(f => {
      const wrap = f.closest('.fld') || f.closest('.opts');
      const bad = !f.checkValidity();
      wrap && wrap.classList.toggle('is-err', bad);
      if (bad) { ok = false; first = first || f; }
    });
    if (first) first.focus();
    return ok;
  }
  // Apply (Únete)
  const apply = $('#applyForm'), panes = $$('.apply__pane', apply);
  const go = n => {
    panes.forEach(p => p.classList.toggle('is-on', p.dataset.pane == n));
    $('#applyStep').textContent = `Paso ${n} de 2`;
    $('#applyBar').style.width = n === 1 ? '50%' : '92%';
  };
  $('#applyNext').addEventListener('click', () => { if (check($$('[data-pane="1"] [required]', apply))) go(2); });
  $('#applyBack').addEventListener('click', () => go(1));
  const photos = $('#photos');
  photos.addEventListener('change', () => {
    const n = photos.files.length;
    $('#photoInfo').textContent = n ? `${n} foto${n > 1 ? 's' : ''} seleccionada${n > 1 ? 's' : ''}${n < 3 ? ' · añade al menos 3' : ' ✓'}` : 'Mínimo 3 · JPG, PNG o WEBP';
  });
  apply.addEventListener('submit', e => {
    e.preventDefault();
    if (!check($$('[data-pane="2"] [required]', apply))) return;
    if (!$$('input[name="tipo"]:checked', apply).length) { toast('Selecciona al menos un tipo de modelaje'); return; }
    panes.forEach(p => p.classList.remove('is-on'));
    $('.apply__done', apply).hidden = false;
    $('.apply__top', apply).style.visibility = 'hidden';
    $('#applyBar').style.width = '100%';
  });
  // Quote
  const quote = $('#quoteForm');
  quote.addEventListener('submit', e => {
    e.preventDefault();
    const radios = $$('input[name="service"]', quote);
    const svcOk = radios.some(r => r.checked);
    $('#svcOpts').classList.toggle('is-err', !svcOk);
    const ok = check($$('input[required]:not([type=radio])', quote));
    if (!svcOk || !ok) return;
    quote.classList.add('is-done');
    $('.quote__done', quote).hidden = false;
  });
  $$('input,select', quote).forEach(i => i.addEventListener('input', () => { const w = i.closest('.fld'); w && w.classList.remove('is-err'); if (i.name === 'service') $('#svcOpts').classList.remove('is-err'); }));
  $$('input,select', apply).forEach(i => i.addEventListener('input', () => { const w = i.closest('.fld'); w && w.classList.remove('is-err'); }));

  /* ---------- FAQ tabs ---------- */
  $$('.tab').forEach(t => t.addEventListener('click', () => {
    $$('.tab').forEach(x => x.classList.toggle('is-on', x === t));
    $$('.acc').forEach(p => p.classList.toggle('is-on', p.dataset.panel === t.dataset.tab));
  }));

  /* ---------- Design notes (explains each section's CRO purpose) ---------- */
  const NOTES = {
    1: ['Hero · two clear paths', 'Your site has two audiences. Brands (who pay) get the gold primary button; aspiring models get a quieter link plus the red Únete button in the header, so they never compete. The headline is your own tagline. The ticks under the buttons (24h quote, nationwide, bilingual) remove doubt before anyone clicks. Real faces sit on the right because an agency sells its talent.'],
    2: ['Proof straight after the hero', 'The first thing a brand asks is "is this agency legit?". Numbers and logos answer that in 3 seconds, before they scroll on. The figures and logos are placeholders; we will swap in your real numbers and clients.'],
    3: ['Models moved up to 3rd', 'Brands come to see faces, so the roster comes before the services text (your reference had it later). They can filter by job type, not only gender. The heart works like an "add to cart": brands build a shortlist and send one request for all of them. Follower counts are shown because your About page sells social reach.'],
    4: ['Every service has its own quote button', 'Clicking "Get a quote for an event" opens the form with Event already picked. Fewer choices to make means more forms finished. The copy is your own text, tidied up.'],
    5: ['How it works', 'Many brands have never hired models before. Three simple steps, with "free" and "within 24 hours" written on them, take away the fear of the unknown right before we ask for the inquiry.'],
    6: ['Testimonials before the ask', 'Social proof just before the conversion sections increases trust. The middle card is highlighted to draw the eye. These quotes are placeholders until we have real ones from your clients.'],
    7: ['About with reasons to choose you', 'Your About text, shortened, plus four reasons to book an agency instead of a freelancer: social reach, vetted and punctual talent, nationwide coverage and one point of contact.'],
    8: ['Únete · 2-step application', 'Recruiting sits lower down so it doesn\'t pull brands away, but the red header button reaches it in one click. Step 1 asks only name, age, height and WhatsApp (easy to say yes to); photos come in step 2. Splitting a long form like this usually gets far more people to finish it. It is in Spanish to match your form.'],
    9: ['Quote form + WhatsApp', 'A short form: one tap for the service, then date and contact details. Any shortlisted models are attached on their own. WhatsApp is offered next to it because many Salvadoran clients prefer to chat. "24h / $0 / 1 coordinator" sits beside the form to lower the risk of sending it.'],
    10: ['FAQ answers objections', 'Separate tabs for brands and models. The brand questions answer the usual reasons people don\'t inquire: price, lead time and coverage.'],
    11: ['Last call to action', 'One more chance for both audiences at the end. On mobile, a sticky Book Talent / Únete bar and the WhatsApp button stay in reach on every scroll.']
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
  const setNotes = on => { document.body.classList.toggle('notes-on', on); nt.setAttribute('aria-pressed', on); nt.lastChild.textContent = on ? ' Hide notes' : ' Why this layout'; };
  nt.addEventListener('click', () => setNotes(!document.body.classList.contains('notes-on')));
  if (/[?&]notes=1/.test(location.search)) setNotes(true);

  /* ---------- Counters ---------- */
  const counters = $$('[data-count]');
  const runCount = el => {
    const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), t0 = performance.now(), dur = 1600;
    const step = t => { const p = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - p, 3)); el.textContent = v.toFixed(dec); if (p < 1) requestAnimationFrame(step); };
    reduce ? (el.textContent = end.toFixed(dec)) : requestAnimationFrame(step);
  };
  const cio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { runCount(e.target); cio.unobserve(e.target); } }), { threshold: .6 });
  counters.forEach(c => cio.observe(c));

  /* ---------- Scroll reveal (IntersectionObserver, no dependency) ---------- */
  const groups = [['.sec-head',0],['.grid',1],['.svc',1],['.steps__list',1],['.reviews__grid',1],['.about__img',0],['.about__copy',0],['.join__copy',0],['.apply',0],['.book__copy',0],['.quote',0],['.faq__grid',1],['.final__in',0],['.stats',1]];
  const revealEls = [];
  groups.forEach(([sel, kids]) => $$(sel).forEach(g => {
    (kids ? [...g.children] : [g]).forEach((el, i) => { el.setAttribute('data-reveal', ''); el.style.transitionDelay = (i % 4) * 90 + 'ms'; revealEls.push(el); });
  }));
  const rio = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('is-in'); rio.unobserve(e.target); setTimeout(() => e.target.style.transitionDelay = '', 1400); }
  }), { rootMargin: '0px 0px -8% 0px' });
  if (reduce) revealEls.forEach(el => el.classList.add('is-in')); else revealEls.forEach(el => rio.observe(el));

  /* ---------- Motion (GSAP + Lenis, progressive) ---------- */
  window.addEventListener('load', () => {
    if (!reduce && window.Lenis) {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
      if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
    }
    if (reduce || !window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero .eyebrow', { y: 16, opacity: 0, duration: .6 })
      .from('.hero__title .split', { yPercent: 60, opacity: 0, duration: .9, stagger: .12 }, '-=.3')
      .from('.hero__lead, .hero__ctas, .hero__trust, .hero__model', { y: 20, opacity: 0, duration: .7, stagger: .08 }, '-=.5')
      .from('.tile', { clipPath: 'inset(100% 0 0 0)', duration: 1.1, stagger: .12, ease: 'power4.inOut' }, .2)
      .from('.tile img', { scale: 1.3, duration: 1.6, stagger: .12 }, .2)
      .from('.float', { y: 24, opacity: 0, duration: .6, stagger: .15 }, '-=.6');

    gsap.to('.tile--a img', { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.tile--b img, .tile--c img', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    gsap.from('.about__img img', { scale: 1.15, ease: 'none', scrollTrigger: { trigger: '.about__img', start: 'top bottom', end: 'bottom top', scrub: true } });
  });
})();
