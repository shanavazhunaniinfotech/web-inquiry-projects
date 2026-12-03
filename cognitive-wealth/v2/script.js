/* Cognitive Wealth™ — home page Design V2 */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const motion = hasGsap && !reduce;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (motion) document.documentElement.classList.add('js');
  const money = n => '$' + n.toFixed(2);
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (motion && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollToEl = el => {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: el.id === 'start' ? 0 : -96, duration: 1.3 });
    else { const y = el.getBoundingClientRect().top + scrollY - (el.id === 'start' ? 0 : 96); scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); }
  };

  /* ---------- toast ---------- */
  const toastEl = $('#toast'); let tT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => toastEl.classList.remove('on'), 3200); }

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-toast]');
    if (t) { e.preventDefault(); toast(t.dataset.toast); return; }
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-grade')) return;
    const id = a.getAttribute('href').slice(1);
    const el = id ? document.getElementById(id) : null;
    e.preventDefault();
    if (a.hasAttribute('data-close')) closeCart();
    if (!el) { if (id) toast('This page is part of the full build.'); return; }
    scrollToEl(el);
  });

  /* ---------- catalog ---------- */
  const BOOK_PRICE = 14.99, PKG_PRICE = 49.99;
  const BOOKS = [
    { n: 1, t: 'Number Confidence', d: 'Place value, fractions & number sense', c: 'blue', s: '½' },
    { n: 2, t: 'Operations & Algebra', d: 'Multiplication, division & patterns', c: 'teal', s: '×' },
    { n: 3, t: 'Geometry & Measurement', d: 'Angles, area, perimeter & units', c: 'green', s: '△' },
    { n: 4, t: 'Data & Money', d: 'Graphs, budgeting & everyday money', c: 'ink', s: '$' }
  ];
  const COL = { blue: '#244E76', teal: '#2C6A73', green: '#39785D', ink: '#121416' };
  const CAT = {};
  [4, 5, 6].forEach(g => {
    BOOKS.forEach(b => { CAT[`w${b.n}-${g}`] = { id: `w${b.n}-${g}`, g, type: 'book', ...b, p: BOOK_PRICE }; });
    CAT[`pkg-${g}`] = { id: `pkg-${g}`, g, type: 'pkg', t: `Complete Learning Package — Grade ${g}`, d: 'Personalized report + all 4 workbooks + 4-week roadmap', p: PKG_PRICE };
  });
  const cov = it => it.type === 'pkg' ? `<span class="cov cov--pkg">G${it.g}<br>SET</span>` : `<span class="cov" style="background:${COL[it.c]}">${it.s}</span>`;

  /* ---------- workbook rail ---------- */
  const rail = $('#rail'); let shopGrade = 4;
  function renderRail() {
    const g = shopGrade;
    rail.innerHTML = BOOKS.map(b => `<article class="bc">
        <div class="bc__cv c-${b.c}" aria-hidden="true"><span class="cs cs1"></span><span class="cs cs2"></span>
          <span class="bc__id">W0${b.n} · GRADE ${g}</span><span class="bc__sym">${b.s}</span>
          <span class="bc__t">${b.t}</span><span class="bc__g"><span>PDF</span><span>TEKS-aligned</span></span></div>
        <div class="bc__in"><h3>${b.t}</h3><p>${b.d}</p>
          <div class="bc__row"><span class="bc__pr">${money(BOOK_PRICE)}<small>price TBC</small></span>
          <button class="add" type="button" data-add="w${b.n}-${g}" aria-label="Add ${b.t}, Grade ${g}, to bag">Add</button></div></div>
      </article>`).join('') + `<article class="bc bc--pkg">
        <div class="bc__cv" aria-hidden="true"><span class="pk4"><span></span><span></span><span></span><span></span></span>
          <span class="bc__t">All 4 + your child's plan</span><span class="bc__g"><span>Best value</span><span>Grade ${g}</span></span></div>
        <div class="bc__in"><h3>Complete Learning Package</h3><p>All four Grade ${g} workbooks, the personalized report and a 4-week roadmap.</p>
          <div class="bc__row"><span class="bc__pr">${money(PKG_PRICE)}<small><s>$59.96</s></small></span>
          <button class="add" type="button" data-add="pkg-${g}" aria-label="Add the Grade ${g} package to bag">Add</button></div></div>
      </article>`;
    $$('[data-bg]').forEach(e => e.textContent = `Grade ${g}`);
    const ba = $('#bundleAdd'); ba.dataset.add = `pkg-${g}`; $('span', ba).textContent = `Add package — ${money(PKG_PRICE)}`;
    rail.scrollTo({ left: 0 });
    syncAdd();
    if (motion) gsap.from($$('.bc', rail), { y: 40, opacity: 0, duration: .8, stagger: .06, ease: 'power3.out', clearProps: 'all' });
  }
  $$('.gtab button').forEach(b => b.addEventListener('click', () => {
    $$('.gtab button').forEach(x => x.setAttribute('aria-selected', x === b));
    shopGrade = +b.dataset.sg; renderRail();
  }));
  const step = () => ($('.bc', rail)?.offsetWidth || 330) + 18;
  $('#prev').addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
  $('#next').addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));
  if (fine) { // drag to scroll
    let down = false, sx = 0, sl = 0, moved = false;
    rail.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft; });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; rail.classList.add('drag'); } rail.scrollLeft = sl - dx; });
    addEventListener('pointerup', () => { if (!down) return; down = false; rail.classList.remove('drag'); });
  }

  /* ---------- cart ---------- */
  let cart = (store.get('cw_cart') || []).filter(id => CAT[id]);
  let promo = null, lastFocus = null;
  const cartEl = $('#cart'), scrim = $('#scrim');
  function openCart() {
    lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('on'));
    cartEl.classList.add('on'); cartEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock'); lenis && lenis.stop();
    setTimeout(() => $('#cartClose').focus(), 150);
  }
  function closeCart() {
    if (!cartEl.classList.contains('on')) return;
    scrim.classList.remove('on'); cartEl.classList.remove('on'); cartEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock'); lenis && lenis.start();
    setTimeout(() => { scrim.hidden = true; }, 450);
    lastFocus && lastFocus.focus({ preventScroll: true });
  }
  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  document.addEventListener('keydown', e => {
    if (!cartEl.classList.contains('on')) return;
    if (e.key === 'Escape') closeCart();
    if (e.key === 'Tab') {
      const f = $$('button:not([disabled]),a[href],input,summary', cartEl).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  function add(id) {
    const it = CAT[id]; if (!it) return;
    if (cart.includes(id)) { toast('Already in your bag. Digital items only need to be bought once.'); openCart(); return; }
    if (it.type === 'book' && cart.includes(`pkg-${it.g}`)) { toast(`Already included in your Grade ${it.g} package.`); openCart(); return; }
    if (it.type === 'pkg') {
      const had = cart.filter(x => CAT[x].type === 'book' && CAT[x].g === it.g);
      if (had.length) { cart = cart.filter(x => !had.includes(x)); toast(`Upgraded! The package already includes ${had.length > 1 ? 'those workbooks' : 'that workbook'}.`); }
      else toast(`Grade ${it.g} package added`);
    } else toast(`${it.t} added`);
    cart.push(id); store.set('cw_cart', cart); render();
    const cb = $('#cartOpen'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
    openCart();
  }
  function remove(id) { cart = cart.filter(x => x !== id); store.set('cw_cart', cart); render(); }
  document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) { e.preventDefault(); add(b.dataset.add); } });
  document.addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (b) remove(b.dataset.rm); });

  function syncAdd() {
    $$('.add[data-add]').forEach(b => {
      const it = CAT[b.dataset.add]; const own = cart.includes(it.id), pk = it.type === 'book' && cart.includes(`pkg-${it.g}`);
      b.classList.toggle('done', own || pk); b.textContent = own ? '✓ In bag' : pk ? '✓ In package' : 'Add';
    });
  }

  function render() {
    const items = cart.map(id => CAT[id]);
    const sub = items.reduce((s, i) => s + i.p, 0), disc = promo ? +(sub * promo).toFixed(2) : 0, n = items.length;
    $('#cartCount').textContent = n; $('#cartCount').classList.toggle('on', n > 0);
    $('#cartSub').textContent = `${n} item${n === 1 ? '' : 's'} · digital, instant`;
    cartEl.classList.toggle('empty', !n); $('#empty').hidden = !!n;
    $('#items').innerHTML = items.map(i => `<li class="ci">${cov(i)}
      <div><h4>${i.t}</h4><p>${i.type === 'pkg' ? i.d : `Grade ${i.g} · Digital PDF · instant download`}</p><button class="rm" type="button" data-rm="${i.id}" aria-label="Remove ${i.t}">Remove</button></div>
      <span class="ci__pr">${money(i.p)}</span>
      ${i.type === 'pkg' ? `<span class="ci__note">Your report is built from your child's free assessment. You'll link it to a student after checkout.</span>` : ''}</li>`).join('');
    $('#subtotal').textContent = money(sub - disc);
    $('#discRow').hidden = !disc; $('#disc').textContent = '−' + money(disc);

    const byG = {};
    items.forEach(i => { byG[i.g] = byG[i.g] || { k: 0, pkg: false }; i.type === 'pkg' ? byG[i.g].pkg = true : byG[i.g].k++; });
    const gs = Object.keys(byG).map(Number);
    const fg = gs.sort((a, b) => (byG[b].pkg ? 4 : byG[b].k) - (byG[a].pkg ? 4 : byG[a].k))[0];
    const upg = $('#upg'); upg.hidden = true;
    if (fg) {
      const st = byG[fg], k = st.pkg ? 4 : st.k;
      $$('.meter span').forEach((d, i) => d.classList.toggle('on', i < k));
      $('#meterTxt').innerHTML = st.pkg ? `<b>✓ Complete set unlocked</b> · all 4 Grade ${fg} workbooks + personalized report`
        : `<b>${k} of 4</b> Grade ${fg} workbooks. The package completes the set <b>and</b> adds the report.`;
      if (!st.pkg) {
        const diff = PKG_PRICE - st.k * BOOK_PRICE;
        upg.innerHTML = `<small>Smart upgrade</small><p>${diff > 0 ? `For just <b>${money(diff)} more</b>, get all 4 Grade ${fg} workbooks <b>plus</b> the personalized report and 4-week roadmap.` : `You'd <b>save ${money(-diff)}</b> and get the personalized report and roadmap too.`}</p><button class="btn btn--ink btn--sm" type="button" data-add="pkg-${fg}"><span>Upgrade to the complete package</span></button>`;
        upg.hidden = false;
      }
    }
    let ups = [];
    if (fg) {
      if (byG[fg].pkg) {
        [fg + 1, fg - 1].filter(g => CAT[`pkg-${g}`] && !cart.includes(`pkg-${g}`)).slice(0, 1).forEach(g => ups.push({ id: `pkg-${g}`, why: g > fg ? 'Get ahead for next year' : 'Shore up last year’s skills' }));
        gs.filter(g => g !== fg && !byG[g].pkg).forEach(g => ups.push({ id: `pkg-${g}`, why: 'Complete this grade too' }));
      } else ups = BOOKS.map(b => `w${b.n}-${fg}`).filter(id => !cart.includes(id)).slice(0, 2).map(id => ({ id, why: 'Completes the set' }));
    }
    ups = ups.filter((u, i, a) => a.findIndex(x => x.id === u.id) === i).slice(0, 3);
    $('#ups').hidden = !ups.length;
    $('#ups h3').textContent = fg && byG[fg].pkg ? 'Have another child or grade?' : 'Complete the set';
    $('#upsList').innerHTML = ups.map(u => { const i = CAT[u.id]; return `<div class="upr">${cov(i)}<div><b>${i.type === 'pkg' ? `Grade ${i.g} package` : i.t}</b><span>${u.why} · ${money(i.p)}</span></div><button type="button" data-add="${i.id}" aria-label="Add ${i.t}">+ Add</button></div>`; }).join('');
    syncAdd();
  }
  $('#promoBtn').addEventListener('click', () => {
    const v = $('#promo').value.trim().toUpperCase(), m = $('#promoMsg');
    if (v === 'WELCOME10') { promo = .1; m.textContent = '✓ 10% off applied (demo code)'; m.style.color = 'var(--green)'; }
    else { promo = null; m.textContent = v ? 'That code isn’t valid. Try WELCOME10 (demo).' : 'Enter a code.'; m.style.color = 'var(--red)'; }
    render();
  });
  $('#checkout').addEventListener('click', () => toast('Checkout connects to the secure payment provider in the build phase.'));

  /* ---------- grade pickers ---------- */
  const goAssess = g => toast(`Starting the free Grade ${g} assessment… (the assessment flow is built in the next phase)`);
  function wireSeg(form, onChange) {
    const seg = $('.seg', form), th = $('.seg__th', seg);
    const upd = () => { const i = $$('input', seg).findIndex(x => x.checked); th.style.transform = `translateX(${i * 100}%)`; onChange && onChange($('input:checked', seg).value); };
    seg.addEventListener('change', upd); upd();
    form.addEventListener('submit', e => { e.preventDefault(); goAssess($('input:checked', seg).value); });
  }
  const hp = $('#heroPick');
  wireSeg(hp, g => { $('[data-g]', hp).textContent = `Grade ${g}`; });
  wireSeg($('#finPick'));
  const pickGrade = g => {
    const r = hp.querySelector(`input[value="${g}"]`); r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true }));
    scrollToEl($('#start'));
    setTimeout(() => hp.querySelector('button').focus({ preventScroll: true }), 1300);
  };
  $$('input[name=pg]').forEach(r => r.addEventListener('change', () => {
    const b = $('#planAdd'); b.dataset.add = `pkg-${r.value}`; $('span', b).textContent = `Unlock Grade ${r.value} — $49.99`;
  }));

  /* ---------- grade switcher ---------- */
  const GR = {
    4: { age: 'Ages ~9–10', img: 'photo-1588072432904-843af37f03ed', alt: 'Children working on a project together', t: ['Place value to 1,000,000,000', 'Fractions & decimals', 'Multi-digit multiplication', 'Area & perimeter', 'Angles', 'Money & budgeting', 'Data & graphs'] },
    5: { age: 'Ages ~10–11', img: 'photo-1610484826967-09c5720778c7', alt: 'Boy learning on a laptop', t: ['Decimal operations', 'Adding & subtracting fractions', 'Order of operations', 'Volume', 'Coordinate grids', 'Taxes & income', 'Data displays'] },
    6: { age: 'Ages ~11–12', img: 'photo-1596495578065-6e0763fa1178', alt: 'Smiling student in class', t: ['Ratios & rates', 'Integers', 'Percents', 'Expressions & equations', 'Area of polygons', 'Financial literacy', 'Statistics'] }
  };
  const gsw = $('.gsw'), gph = $('.gp__ph');
  function setGrade(g, first) {
    const d = GR[g];
    $$('button', gsw).forEach(b => b.setAttribute('aria-selected', b.dataset.gr === String(g)));
    $('.gsw__th').style.transform = `translateX(${(g - 4) * 100}%)`;
    $('#gpH').innerHTML = `Grade ${g} <em>assessment</em>`;
    $('#gpAge').textContent = d.age; $('#gpBig').textContent = g;
    $('#gpT').innerHTML = d.t.map((x, i) => `<li style="animation-delay:${i * .04}s">${x}</li>`).join('');
    const cta = $('#gpCta'); cta.dataset.grade = g; $('span', cta).textContent = `Start Grade ${g} — free`;
    const img = $('#gpImg');
    if (first) return;
    gph.classList.add('sw');
    setTimeout(() => { img.src = `https://images.unsplash.com/${d.img}?w=1000&q=72&auto=format&fit=crop`; img.alt = d.alt + ' (placeholder photo)'; img.onload = () => gph.classList.remove('sw'); setTimeout(() => gph.classList.remove('sw'), 700); }, 250);
    if (motion) gsap.fromTo('#gpBig', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .8, ease: 'power4.out' });
  }
  $$('button', gsw).forEach(b => b.addEventListener('click', () => setGrade(+b.dataset.gr)));
  setGrade(4, true);
  document.addEventListener('click', e => { const a = e.target.closest('[data-grade]'); if (a) { e.preventDefault(); pickGrade(a.dataset.grade); } });

  /* ---------- tabs (what you get) ---------- */
  const tabs = $$('.tabs [role=tab]'), tth = $('.tabs__th');
  const moveTh = () => { const b = tabs.find(t => t.getAttribute('aria-selected') === 'true'); if (!b) return; tth.style.width = b.offsetWidth + 'px'; tth.style.height = b.offsetHeight + 'px'; tth.style.transform = `translate(${b.offsetLeft - 5}px,${b.offsetTop - 5}px)`; };
  tabs.forEach(b => b.addEventListener('click', () => {
    tabs.forEach(t => { const on = t === b; t.setAttribute('aria-selected', on); const p = $('#' + t.getAttribute('aria-controls')); p.hidden = !on; p.classList.toggle('on', on); });
    moveTh();
  }));
  addEventListener('resize', moveTh); moveTh(); document.fonts && document.fonts.ready.then(moveTh);

  /* ---------- problem morph ---------- */
  const morph = $('#morph'); let mTouched = false;
  const setM = s => { morph.dataset.state = s; $$('.morph__sw button').forEach(b => b.classList.toggle('on', b.dataset.s === s)); };
  $$('.morph__sw button').forEach(b => b.addEventListener('click', () => { mTouched = true; setM(b.dataset.s); }));
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); setTimeout(() => !mTouched && setM('after'), 1500); } }, { threshold: .5 }).observe(morph);

  /* ---------- how: phone follows steps ---------- */
  const screens = $$('.ps'), stepsEl = $$('.step');
  const setStep = i => { screens.forEach((s, k) => s.classList.toggle('on', k === i)); stepsEl.forEach((s, k) => s.classList.toggle('on', k === i)); };
  setStep(0);
  const stepIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setStep(+e.target.dataset.i - 1); }), { rootMargin: '-45% 0px -45% 0px' });
  stepsEl.forEach(s => stepIO.observe(s));

  /* ---------- sample quiz ---------- */
  const QS = [
    { q: 'What is <b>¾</b> of 20?', o: ['5', '10', '15', '18'], a: 2, s: 'Number Confidence' },
    { q: 'Maya pays <b>$5.00</b> for a book that costs <b>$3.45</b>. How much change does she get?', o: ['$1.45', '$1.55', '$2.55', '$1.65'], a: 1, s: 'Data & Money' },
    { q: 'A rectangle is <b>6 cm</b> long and <b>4 cm</b> wide. What is its area?', o: ['10 cm²', '20 cm²', '24 cm²', '48 cm²'], a: 2, s: 'Geometry & Measurement' }
  ];
  const quiz = $('#quiz'); let qi = 0, ans = [];
  function qRender() {
    if (qi >= QS.length) return qResult();
    const Q = QS[qi];
    quiz.innerHTML = `<div class="qz__top"><span>Question ${qi + 1} of ${QS.length}</span><span class="qz__skill">${Q.s}</span></div>
      <div class="pbar"><i style="--p:${((qi + 1) / QS.length) * 100}%"></i></div>
      <p class="qz__q">${Q.q}</p>
      <div class="qz__opts" role="group" aria-label="Answer choices">${Q.o.map((o, i) => `<button type="button" class="qz__opt" data-l="${'ABCD'[i]}" data-i="${i}" aria-pressed="${ans[qi] === i}">${o}</button>`).join('')}</div>
      <div class="qz__nav"><button type="button" class="qz__back" ${qi ? '' : 'disabled'}>← Back</button><button type="button" class="qz__next" ${ans[qi] == null ? 'disabled' : ''}>${qi === QS.length - 1 ? 'See my results' : 'Next →'}</button></div>`;
    $$('.qz__opt', quiz).forEach(b => b.addEventListener('click', () => {
      ans[qi] = +b.dataset.i; $$('.qz__opt', quiz).forEach(x => x.setAttribute('aria-pressed', x === b)); $('.qz__next', quiz).disabled = false;
    }));
    $('.qz__back', quiz).addEventListener('click', () => { qi--; qAnim(); });
    $('.qz__next', quiz).addEventListener('click', () => { qi++; qAnim(); });
    if (motion) gsap.from($$('.qz__q, .qz__opt', quiz), { y: 16, opacity: 0, duration: .5, stagger: .05, ease: 'power3.out' });
  }
  function qAnim() { motion ? gsap.to(quiz.children, { opacity: 0, y: -10, duration: .2, onComplete: qRender }) : qRender(); }
  function qResult() {
    const ok = QS.map((Q, i) => ans[i] === Q.a), c = ok.filter(Boolean).length;
    const miss = QS.filter((Q, i) => !ok[i]);
    const rec = miss.length ? `Based on this sample, we'd start with <b>${miss[0].s}</b>. The full assessment confirms it across 40 questions and links each missed skill to an exact lesson.` : `Great start! The full 40-question assessment shows strengths in detail, and suggests enrichment instead of inventing gaps.`;
    quiz.innerHTML = `<div class="qz__res">
      <div class="qz__score"><div class="qz__big">${c}<small>/3</small></div><div><h3>${c === 3 ? 'Strong start!' : c === 2 ? 'Nice work!' : 'Good effort!'}</h3><p>Here's how a results summary looks.</p></div></div>
      <div class="qz__rows">${QS.map((Q, i) => `<div class="qz__row"><span>${Q.s}</span><u class="bd ${ok[i] ? 'bd--ok' : 'bd--pr'}">${ok[i] ? 'Strength' : 'Practice suggested'}</u></div>`).join('')}</div>
      <p class="qz__rec">${rec}</p>
      <div class="qz__ctas"><a class="btn btn--ink" href="#start"><span>Get the full results — free</span><i class="btn__ar" aria-hidden="true">→</i></a><button type="button" class="qz__again">Try again</button></div></div>`;
    $('.qz__again', quiz).addEventListener('click', () => { qi = 0; ans = []; qAnim(); });
    if (motion) gsap.from($$('.qz__res > *, .qz__row', quiz), { y: 18, opacity: 0, duration: .6, stagger: .06, ease: 'power3.out' });
  }
  qRender();

  /* ---------- approach: cursor-follow image ---------- */
  const flt = $('#float'), fimg = $('img', flt);
  if (fine && flt) {
    let fx = 0, fy = 0, cx = 0, cy = 0, on = false;
    $$('.row').forEach(r => {
      r.addEventListener('mouseenter', () => { fimg.src = r.dataset.img; flt.classList.add('on'); on = true; });
      r.addEventListener('mouseleave', () => { flt.classList.remove('on'); on = false; });
      r.addEventListener('mousemove', e => { fx = e.clientX; fy = e.clientY; });
    });
    const tick = () => { cx += (fx - cx) * .14; cy += (fy - cy) * .14; flt.style.left = (cx + 30) + 'px'; flt.style.top = (cy - 160) + 'px'; requestAnimationFrame(tick); };
    tick();
  }

  /* ---------- nav ---------- */
  const nav = $('#nav'), burger = $('#burger'), mnav = $('#mnav'); let lastY = 0;
  burger.addEventListener('click', () => { const o = burger.getAttribute('aria-expanded') === 'true'; burger.setAttribute('aria-expanded', !o); mnav.hidden = o; });
  $$('a', mnav).forEach(a => a.addEventListener('click', () => { burger.setAttribute('aria-expanded', 'false'); mnav.hidden = true; }));
  addEventListener('scroll', () => {
    const y = scrollY, menuOpen = burger.getAttribute('aria-expanded') === 'true';
    if (y > lastY + 4 && y > 500 && !menuOpen) nav.classList.add('hide');
    else if (y < lastY - 4) nav.classList.remove('hide');
    lastY = y;
  }, { passive: true });
  const navLinks = $$('.nav__links a');
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  ['how', 'grades', 'get', 'shop', 'faq'].forEach(id => { const s = document.getElementById(id); s && io.observe(s); });

  const mcta = $('#mcta'); let heroGone = false; const vis = new Map();
  const updM = () => mcta.classList.toggle('on', heroGone && ![...vis.values()].some(Boolean));
  new IntersectionObserver(([e]) => { heroGone = !e.isIntersecting; updM(); }).observe(hp);
  const endIO = new IntersectionObserver(es => { es.forEach(e => vis.set(e.target, e.isIntersecting)); updM(); });
  [$('#final'), $('.foot')].forEach(el => endIO.observe(el));

  /* ---------- CRO notes ---------- */
  const NOTES = {
    hero: ['Hero — clarity first', `<ul><li><strong>Two-line headline, three-line subtitle.</strong> The headline names the parent's first question; the subtitle answers the second (what to practice next) and says exactly what the test is.</li><li><strong>Grade picker = a micro-commitment.</strong> One tap personalizes the button (“Start the free Grade 5 test”).</li><li><strong>Objections answered under the button:</strong> free results, untimed, no credit card.</li><li><strong>Mosaic shows the product, not just stock photos.</strong> A real question, a real results card and the brand's fraction-shape language, which also works as a memorable visual identity.</li></ul>`],
    problem: ['Problem — report card vs. skill map', 'The photo card flips from a vague “C+ / Needs improvement” report card to a clear skill-by-skill map (it auto-plays once, then parents can toggle). On the left, each pain is crossed out and replaced by the benefit, so parents feel understood before anything is sold.'],
    try: ['Try it — the strongest converter', 'Parents try three real sample questions in the exact assessment UI, then see a mini result by skill area. After investing 60 seconds, starting the full free test is a small step. The result CTA goes straight back to the grade picker.'],
    how: ['How it works — sticky phone', 'On desktop the phone stays pinned while the three steps scroll past; the screen changes to match each step. It shows the actual experience (grade + consent, one question per screen, instant results) instead of describing it. Each step answers a fear: data control, time pressure, waiting.'],
    get: ['What you get — Free vs. $49.99 tabs', 'One toggle compares the two offers without a wall of text. The free tab shows a realistic results preview (skill wheel + ranked workbooks); the package tab shows the four books and the 4-week roadmap. Links go to the full sample results page and the live scoring demo, which prove the logic is real.'],
    grades: ['Assessments — one grade at a time', 'A switcher keeps the page short and focused: photo, age guide, the same four facts, real topics and a CTA that pre-selects that grade in the hero picker. “Not sure which grade?” removes the most common hesitation. Only approved grades should go live (Grade 5/6 content is pending).'],
    price: ['Pricing — honest comparison table', 'A side-by-side table makes the upgrade value obvious line by line, with free clearly first so nobody feels pushed. The package column is anchored against $59.96 and has a grade switch so parents buy the right one. No fake urgency, per the handbook. <i>Individual workbook price ($14.99) is a placeholder.</i>'],
    shop: ['Workbooks — draggable rail', 'Bold, colour-coded covers with the brand shapes make digital products feel tangible. Grade tabs keep choice simple; the last card and the bundle bar steer toward the better-value package. The side bag adds a “smart upgrade” and complete-the-set upsells to lift order value.'],
    approach: ['Our approach — three principles', 'Big editorial rows with a photo that follows the cursor (desktop) make the philosophy memorable. Each row has a tiny visual: a fraction bar, a crossed-out timer, an encouraging message. The quote builds trust right before the final ask.'],
    dash: ['Parent dashboard', 'Shows the long-term value of a free account (several children, history, retakes, downloads), which encourages sign-ups and repeat visits.'],
    faq: ['Trust + FAQ', 'Privacy and payment reassurance sits next to the questions parents actually ask: cost, time, “is it official?”, what’s in the package, delivery, retakes and data.'],
    final: ['Final CTA', 'A bold two-line statement with the same grade picker, so no one scrolls back up. On mobile a sticky “Start free assessment” bar appears after the hero and hides here.']
  };
  $$('[data-note]').forEach(sec => { const n = NOTES[sec.dataset.note]; if (!n) return; const d = document.createElement('div'); d.className = 'cro'; d.innerHTML = `<div class="cro__in"><b>Why this section · ${n[0]}</b>${n[1]}</div>`; sec.prepend(d); });
  const notesTg = $('#notesTg');
  const setNotes = on => {
    document.body.classList.toggle('notes', on); notesTg.setAttribute('aria-pressed', on);
    try { const u = new URL(location); on ? u.searchParams.set('notes', '1') : u.searchParams.delete('notes'); history.replaceState(null, '', u); } catch (e) {}
    hasGsap && ScrollTrigger.refresh();
  };
  notesTg.addEventListener('click', () => setNotes(notesTg.getAttribute('aria-pressed') !== 'true'));
  if (new URLSearchParams(location.search).get('notes') === '1') setNotes(true);

  renderRail(); render();

  if (!motion) return;

  /* ================= MOTION ================= */
  gsap.registerPlugin(ScrollTrigger);

  // hero intro
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  tl.from('.hero__h .ln > span', { yPercent: 110, duration: 1.2, stagger: .1 }, .1)
    .to('.hero .rv', { opacity: 1, y: 0, duration: 1, stagger: .08 }, .3)
    .from('.nav__bar', { y: -30, opacity: 0, duration: 1 }, .1)
    .from('.mo', { y: 80, opacity: 0, scale: .94, duration: 1.3, stagger: { each: .06, from: 'center' } }, .45)
    .from('.mbars em i', { scaleX: 0, duration: 1.1, stagger: .08, ease: 'power3.out' }, 1.1)
    .from('.facts li', { y: 20, opacity: 0, duration: .8, stagger: .06 }, .9);
  const hs = $('.mcard__s b'); const ho = { v: 0 };
  tl.to(ho, { v: 77.5, duration: 1.6, ease: 'power3.out', onUpdate: () => hs.innerHTML = ho.v.toFixed(1) + '<small>%</small>' }, 1);

  // mosaic parallax
  $$('.mo[data-sp]').forEach(m => gsap.to(m, { y: () => +m.dataset.sp * -2.5, ease: 'none', scrollTrigger: { trigger: '.mosaic', start: 'top bottom', end: 'bottom top', scrub: true } }));
  gsap.to('.mo--b .sh--half', { scale: 1.25, transformOrigin: '50% 100%', ease: 'none', scrollTrigger: { trigger: '.mosaic', start: 'top 80%', end: 'bottom top', scrub: true } });
  gsap.to('.mo--d .sh--q', { scale: 1.35, transformOrigin: '100% 100%', ease: 'none', scrollTrigger: { trigger: '.mosaic', start: 'top 80%', end: 'bottom top', scrub: true } });

  // tape: velocity-aware
  const tape = $('#tape'); let tx = 0, vel = 0;
  ScrollTrigger.create({ trigger: '.tape', start: 'top bottom', end: 'bottom top', onUpdate: s => { vel = s.getVelocity() / 260; } });
  gsap.ticker.add(() => { const half = tape.scrollWidth / 2; tx -= .7 + Math.min(Math.abs(vel), 14); vel *= .92; if (-tx >= half) tx += half; tape.style.transform = `translateX(${tx}px)`; });

  // headings: word reveal
  const splitWords = root => {
    const walk = node => [...node.childNodes].forEach(ch => {
      if (ch.nodeType === 3) {
        const f = document.createDocumentFragment();
        ch.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) return f.appendChild(document.createTextNode(w));
          const o = document.createElement('span'); o.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.12em;margin-bottom:-.12em';
          const s = document.createElement('span'); s.className = 'wi'; s.style.display = 'inline-block'; s.textContent = w; o.appendChild(s); f.appendChild(o);
        });
        ch.replaceWith(f);
      } else if (ch.nodeType === 1) walk(ch);
    });
    walk(root);
  };
  $$('.sp').forEach(h => { splitWords(h); gsap.from($$('.wi', h), { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 87%' } }); });
  gsap.from('.fin__h .ln > span', { yPercent: 110, duration: 1.2, stagger: .1, ease: 'power4.out', scrollTrigger: { trigger: '.fin__h', start: 'top 85%' } });

  // generic reveals
  const rev = (sel, trig, o = {}) => gsap.from(sel, { y: 40, opacity: 0, duration: 1, stagger: .08, ease: 'power3.out', ...o, scrollTrigger: { trigger: trig || sel, start: 'top 85%' } });
  rev('.pf li', '.pf'); rev('.morph', '.morph', { y: 60 });
  rev('.quiz', '.quiz', { y: 60, scale: .97 }); rev('.try__pts li', '.try__pts');
  rev('.cmpt__r', '.cmpt', { y: 20, stagger: .04 }); rev('.cmpt__h', '.cmpt');
  rev('.gp', '.gp', { y: 60 }); rev('.bundle', '.bundle');
  rev('.row', '.rows', { stagger: .1 }); rev('.quote', '.quote');
  rev('.dsh__f li', '.dsh__grid'); rev('.app', '.app', { y: 60, scale: .97 });
  rev('.acc details', '.acc', { y: 20, stagger: .05 }); rev('.trust li', '.trust', { y: 20 });
  rev('.foot__big span', '.foot__big', { yPercent: 60, y: 0, stagger: .1 });
  gsap.from('.sh--deco2', { yPercent: 100, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: '.try__box', start: 'top 70%' } });
  gsap.from('.fs', { scale: 0, duration: 1.2, stagger: .1, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.fin__box', start: 'top 75%' } });
  gsap.from('.row__v--frac i', { scaleX: 0, transformOrigin: 'left', duration: .5, stagger: .1, scrollTrigger: { trigger: '.rows', start: 'top 75%' } });
  const ln = $('.app .al');
  if (ln && ln.getTotalLength) { const L = ln.getTotalLength(); gsap.fromTo(ln, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut', scrollTrigger: { trigger: '.app', start: 'top 75%' } }); }
  gsap.from('.app__pop', { scale: .5, opacity: 0, duration: .8, delay: .6, ease: 'back.out(2)', scrollTrigger: { trigger: '.app', start: 'top 75%' } });
  gsap.to('.sh--how1', { y: -80, ease: 'none', scrollTrigger: { trigger: '.how', scrub: true } });
  gsap.to('.sh--how2', { y: 60, rotate: 30, ease: 'none', scrollTrigger: { trigger: '.how', scrub: true } });
  gsap.from('.wheel .wq', { scale: 0, duration: 1, stagger: .1, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.get', start: 'top 65%' } });

  addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
