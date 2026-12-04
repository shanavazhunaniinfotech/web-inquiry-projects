/* Cognitive Wealth™ — home page concept v2 */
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
    get(k, s = localStorage) { try { return JSON.parse(s.getItem(k)); } catch (e) { return null; } },
    set(k, v, s = localStorage) { try { s.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (motion && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollToEl = el => {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: el.id === 'start' ? 0 : -90, duration: 1.4 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-toast') || a.hasAttribute('data-grade')) return;
    const id = a.getAttribute('href').slice(1);
    const el = id ? document.getElementById(id) : null;
    if (!el) { e.preventDefault(); if (id) toast('This page is part of the full build.'); return; }
    e.preventDefault();
    if (a.hasAttribute('data-close')) closeCart();
    scrollToEl(el);
  });

  /* ---------- toast ---------- */
  const toastEl = $('#toast'); let tT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => toastEl.classList.remove('on'), 3200); }
  $$('[data-toast]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); toast(a.dataset.toast); }));

  /* ---------- catalog ---------- */
  const BOOK_PRICE = 14.99, PKG_PRICE = 49.99;
  const BOOKS = [
    { n: 1, t: 'Number Confidence', d: 'Place value, fractions & number sense', c: 'blue', s: '½' },
    { n: 2, t: 'Operations & Algebra', d: 'Multiplication, division & patterns', c: 'teal', s: '×' },
    { n: 3, t: 'Geometry & Measurement', d: 'Angles, area, perimeter & units', c: 'green', s: '△' },
    { n: 4, t: 'Data & Money', d: 'Graphs, budgeting & everyday money', c: 'ink', s: '$' }
  ];
  const GRAD = { blue: 'linear-gradient(160deg,#3b74aa,#244E76)', teal: 'linear-gradient(160deg,#3a8590,#1f4f57)', green: 'linear-gradient(160deg,#58a583,#39785D)', ink: 'linear-gradient(160deg,#454b50,#151719)' };
  const CAT = {};
  [4, 5, 6].forEach(g => {
    BOOKS.forEach(b => { CAT[`w${b.n}-${g}`] = { id: `w${b.n}-${g}`, g, type: 'book', ...b, p: BOOK_PRICE }; });
    CAT[`pkg-${g}`] = { id: `pkg-${g}`, g, type: 'pkg', t: `Complete Learning Package — Grade ${g}`, d: 'Personalized report + all 4 workbooks + 4-week roadmap', p: PKG_PRICE };
  });

  /* ---------- shelf ---------- */
  const booksEl = $('#books'); let shopGrade = 4;
  function renderBooks() {
    booksEl.innerHTML = BOOKS.map(b => {
      const id = `w${b.n}-${shopGrade}`;
      return `<article class="book">
        <div class="b3" aria-hidden="true">
          <span class="b3__sh"></span><span class="b3__s c-${b.c}"></span><span class="b3__p"></span>
          <div class="b3__f c-${b.c}"><span class="b3__sym">${b.s}</span><span class="b3__id">W0${b.n} · COGNITIVE WEALTH</span><span class="b3__t">${b.t.replace(' & ', ' &amp;<br>')}</span><span class="b3__g"><span>Grade ${shopGrade}</span><span>PDF</span></span></div>
        </div>
        <div class="book__info"><h3>${b.t}</h3><p>${b.d}</p>
          <div class="book__row"><span class="book__price">${money(BOOK_PRICE)}<small>TBC</small></span>
          <button class="add" data-add="${id}" aria-label="Add ${b.t}, Grade ${shopGrade}, to cart">Add to cart</button></div>
        </div></article>`;
    }).join('');
    $$('[data-bg]').forEach(e => e.textContent = `Grade ${shopGrade}`);
    const ba = $('#bundleAdd'); ba.dataset.add = `pkg-${shopGrade}`; ba.textContent = `Add Grade ${shopGrade} package — ${money(PKG_PRICE)}`;
    syncAdd();
    if (motion) gsap.from('.book', { y: 40, opacity: 0, rotateY: -50, duration: .9, stagger: .08, ease: 'power3.out', clearProps: 'opacity,transform' });
  }
  $$('.gtabs button').forEach(b => b.addEventListener('click', () => {
    $$('.gtabs button').forEach(x => x.setAttribute('aria-selected', x === b));
    shopGrade = +b.dataset.sg; renderBooks();
  }));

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
    if (cart.includes(id)) { toast('Already in your cart — digital items only need to be bought once.'); openCart(); return; }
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

  function syncAdd() {
    $$('.add[data-add]').forEach(b => {
      const it = CAT[b.dataset.add]; const own = cart.includes(it.id), pk = cart.includes(`pkg-${it.g}`);
      b.classList.toggle('done', own || pk); b.textContent = own ? '✓ In cart' : pk ? '✓ In package' : 'Add to cart';
    });
  }
  const cov = it => it.type === 'pkg' ? `<span class="ci__cov pkg">G${it.g}<br>SET</span>` : `<span class="ci__cov" style="background:${GRAD[it.c]}">W0${it.n}</span>`;

  function render() {
    const items = cart.map(id => CAT[id]);
    const sub = items.reduce((s, i) => s + i.p, 0), disc = promo ? +(sub * promo).toFixed(2) : 0, n = items.length;
    $('#cartCount').textContent = n; $('#cartCount').classList.toggle('on', n > 0);
    $('#cartSub').textContent = `${n} item${n === 1 ? '' : 's'}`;
    cartEl.classList.toggle('empty', !n); $('#empty').hidden = !!n;
    $('#items').innerHTML = items.map(i => `<li class="ci">${cov(i)}
      <div><h4>${i.t}</h4><p>${i.type === 'pkg' ? i.d : `Grade ${i.g} · Digital PDF · instant download`}</p><button class="rm" data-rm="${i.id}" aria-label="Remove ${i.t}">Remove</button></div>
      <span class="ci__pr">${money(i.p)}</span>
      ${i.type === 'pkg' ? `<span class="ci__note">Your report is built from your child's free assessment — you'll link it to a student after checkout.</span>` : ''}</li>`).join('');
    $$('[data-rm]').forEach(b => b.addEventListener('click', () => remove(b.dataset.rm)));
    $('#subtotal').textContent = money(sub - disc);
    $('#discRow').hidden = !disc; $('#disc').textContent = '−' + money(disc);

    const byG = {};
    items.forEach(i => { byG[i.g] = byG[i.g] || { k: 0, pkg: false }; i.type === 'pkg' ? byG[i.g].pkg = true : byG[i.g].k++; });
    const gs = Object.keys(byG).map(Number);
    const fg = gs.sort((a, b) => (byG[b].pkg ? 4 : byG[b].k) - (byG[a].pkg ? 4 : byG[a].k))[0];
    const upg = $('#upg'); upg.hidden = true;
    if (fg) {
      const st = byG[fg], k = st.pkg ? 4 : st.k;
      $('#meterBar').style.width = (k / 4 * 100) + '%';
      $$('.meter__dots span').forEach((d, i) => d.classList.toggle('on', i < k));
      $('#meterTxt').innerHTML = st.pkg ? `<b>✓ Complete set unlocked</b> — all 4 Grade ${fg} workbooks + personalized report`
        : `<b>${k} of 4</b> Grade ${fg} workbooks — the package completes the set <b>and</b> adds the report`;
      if (!st.pkg) {
        const diff = PKG_PRICE - st.k * BOOK_PRICE;
        upg.innerHTML = `<small>Smart upgrade</small><p>${diff > 0 ? `For just <b>${money(diff)} more</b>, get all 4 Grade ${fg} workbooks <b>plus</b> the personalized report and 4-week roadmap.` : `You'd <b>save ${money(-diff)}</b> — and get the personalized report and roadmap too.`}</p><button class="btn btn--light btn--sm" data-add="pkg-${fg}">Upgrade to the complete package</button>`;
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
    $('#upsList').innerHTML = ups.map(u => { const i = CAT[u.id]; return `<div class="up">${cov(i)}<div><b>${i.type === 'pkg' ? `Grade ${i.g} package` : i.t}</b><span>${u.why} · ${money(i.p)}</span></div><button data-add="${i.id}" aria-label="Add ${i.t}">+ Add</button></div>`; }).join('');
    syncAdd();
  }
  $('#promoBtn').addEventListener('click', () => {
    const v = $('#promo').value.trim().toUpperCase(), m = $('#promoMsg');
    if (v === 'WELCOME10') { promo = .1; m.textContent = '✓ 10% off applied (demo code)'; m.style.color = 'var(--green)'; }
    else { promo = null; m.textContent = v ? 'That code isn’t valid. Try WELCOME10 (demo).' : 'Enter a code.'; m.style.color = 'var(--amber)'; }
    render();
  });
  $('#checkout').addEventListener('click', () => toast('Checkout connects to the secure payment provider in the build phase.'));

  /* ---------- grade pickers ---------- */
  const goAssess = g => toast(`Starting the free Grade ${g} assessment… (the assessment flow is built in the next phase)`);
  function wireSeg(form, onChange) {
    const seg = $('.seg', form), thumb = $('.seg__thumb', seg);
    const upd = () => { const i = $$('input', seg).findIndex(x => x.checked); thumb.style.transform = `translateX(${i * 100}%)`; onChange && onChange($('input:checked', seg).value); };
    seg.addEventListener('change', upd); upd();
    form.addEventListener('submit', e => { e.preventDefault(); goAssess($('input:checked', seg).value); });
  }
  const hp = $('#heroPicker');
  wireSeg(hp, g => { $('[data-g]', hp).textContent = `Grade ${g}`; });
  wireSeg($('#finalPicker'));
  $$('[data-grade]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const r = hp.querySelector(`input[value="${a.dataset.grade}"]`); r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true }));
    scrollToEl($('#start'));
    setTimeout(() => hp.querySelector('button').focus({ preventScroll: true }), 1300);
  }));
  $$('.plan__g input').forEach(r => r.addEventListener('change', () => {
    const b = $('#planAdd'); b.dataset.add = `pkg-${r.value}`; b.querySelector('span').textContent = `Unlock Grade ${r.value} package — $49.99`;
  }));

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
      <div class="pbar"><i style="--p:${(qi / QS.length) * 100}%;transition:width .5s"></i></div>
      <p class="qz__q">${Q.q}</p>
      <div class="qz__opts" role="group" aria-label="Answer choices">${Q.o.map((o, i) => `<button class="qz__opt" data-l="${'ABCD'[i]}" data-i="${i}" aria-pressed="${ans[qi] === i}">${o}</button>`).join('')}</div>
      <div class="qz__nav"><button class="qz__back" ${qi ? '' : 'disabled'}>← Back</button><button class="qz__next" ${ans[qi] == null ? 'disabled' : ''}>${qi === QS.length - 1 ? 'See my results' : 'Next →'}</button></div>`;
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
    const rec = miss.length ? `Based on this sample, we'd start with <b>${miss[0].s}</b>. The full assessment confirms it across 40 questions and links each missed skill to an exact lesson.` : `Great start! The full 40-question assessment shows strengths in detail — and suggests enrichment instead of inventing gaps.`;
    quiz.innerHTML = `<div class="qz__res"><span class="chip chip--green">Sample results</span>
      <div class="qz__score"><div class="qz__big">${c}<small>/3</small></div><div><h3>${c === 3 ? 'Strong start!' : c === 2 ? 'Nice work!' : 'Good effort!'}</h3><p>Here's how a results summary looks.</p></div></div>
      <div class="qz__rows">${QS.map((Q, i) => `<div class="qz__row"><span>${Q.s}</span><u class="band ${ok[i] ? 'ok' : 'warn'}">${ok[i] ? 'Strength' : 'Practice suggested'}</u></div>`).join('')}</div>
      <p class="qz__rec">${rec}</p>
      <div class="qz__ctas"><a class="btn btn--dark magnetic" href="#start" data-cursor>Get the full results — free →</a><button class="qz__again">Try again</button></div></div>`;
    $('.qz__again', quiz).addEventListener('click', () => { qi = 0; ans = []; qAnim(); });
    if (motion) gsap.from($$('.qz__res > *, .qz__row', quiz), { y: 18, opacity: 0, duration: .6, stagger: .06, ease: 'power3.out' });
  }
  qRender();

  /* ---------- before/after compare ---------- */
  const cmp = $('#cmp');
  if (cmp) {
    const rng = $('.cmp__range', cmp);
    const setX = v => cmp.style.setProperty('--x', v + '%');
    rng.addEventListener('input', () => setX(rng.value));
    const tabs = $$('.cmp__tabs button');
    const syncTabs = v => tabs.forEach(t => t.classList.toggle('on', (+t.dataset.x === 100) === (v >= 50)));
    cmp._set = v => { rng.value = v; setX(v); };
    tabs.forEach(t => t.addEventListener('click', () => { cmp._touched = true; cmp._set(+t.dataset.x); syncTabs(+t.dataset.x); }));
    cmp._tabs = syncTabs;
  }

  /* ---------- header ---------- */
  const hdr = $('#hdr'), burger = $('#burger'), mnav = $('#mnav'); let lastY = 0;
  burger.addEventListener('click', () => { const o = burger.getAttribute('aria-expanded') === 'true'; burger.setAttribute('aria-expanded', !o); mnav.hidden = o; });
  $$('a', mnav).forEach(a => a.addEventListener('click', () => { burger.setAttribute('aria-expanded', 'false'); mnav.hidden = true; }));
  function onScroll() {
    const y = scrollY;
    const el = document.elementFromPoint(innerWidth / 2, 46);
    const sec = el && el.closest('section, .mq, footer');
    const light = sec && !(sec.classList.contains('dark') || sec.classList.contains('mq') || sec.tagName === 'FOOTER');
    hdr.classList.toggle('is-light', !!light);
    const menuOpen = burger.getAttribute('aria-expanded') === 'true';
    hdr.classList.toggle('is-hidden', y > lastY + 2 && y > 600 && !menuOpen);
    if (y < lastY - 2) hdr.classList.remove('is-hidden');
    lastY = y;
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const navLinks = $$('.nav a');
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  ['how', 'try', 'grades', 'shelf', 'faq'].forEach(id => { const s = document.getElementById(id); s && io.observe(s); });

  const mcta = $('#mcta'); let heroGone = false, finalIn = false;
  const updM = () => mcta.classList.toggle('on', heroGone && !finalIn);
  new IntersectionObserver(([e]) => { heroGone = !e.isIntersecting; updM(); }).observe(hp);
  const endIO = new IntersectionObserver(es => { es.forEach(e => vis.set(e.target, e.isIntersecting)); finalIn = [...vis.values()].some(Boolean); updM(); });
  const vis = new Map(); [$('#final'), $('.ftr')].forEach(el => endIO.observe(el));

  /* ---------- CRO notes ---------- */
  const NOTES = {
    hero: ['Hero — the conversion engine', `<ul>
      <li><strong>Two-line headline + three-line subtitle.</strong> The headline names the parent's first question (where does my child stand?); the subtitle answers the second (what to practice next) and says what the test is: free, untimed, 40 questions. Short lines are easier to scan in the first 3 seconds.</li>
      <li><strong>Grade picker = micro-commitment.</strong> Picking a grade is an easy first “yes”; the button then personalizes (“Start the free Grade 5 assessment”).</li>
      <li><strong>Objections answered under the button:</strong> free results, untimed, no credit card.</li>
      <li><strong>Show the outcome, not a stock photo:</strong> floating 3D cards preview the question screen and the results parents will get. They follow the mouse for depth.</li>
      <li>The animated field of math symbols makes the brand feel premium and memorable without distracting from the CTA.</li></ul>`],
    story: ['Problem — before / after slider', 'Parents drag (or watch it auto-demo) between a vague report card and a clear skill-by-skill result. Seeing the difference beats reading about it. Below, three photo cards turn each pain (one letter grade, random worksheets, slipping confidence) into the matching benefit, so parents feel understood before we sell anything. Photos are Unsplash placeholders.'],
    try: ['Interactive sample — the strongest converter on the page', 'Instead of describing the assessment, we let parents <i>try</i> it: 3 sample questions, the real UI (one per screen, Back/Next, no mid-test feedback), then a mini result by skill area with a recommendation. Once someone has invested 60 seconds, starting the full free test is a much smaller step. The result card’s CTA goes straight back to the grade picker.'],
    how: ['How it works — pinned horizontal story', 'A cinematic, scroll-driven walkthrough of the 3 steps (horizontal on desktop, stacked on mobile). Each step answers a fear: control of data, no time pressure, instant results. Step 3 ends with a CTA.'],
    report: ['Bento grid — “what you get”', 'A modern bento layout shows every part of the free results and the $49.99 plan at a glance. Badges mark Free vs. $49.99, so the upgrade value is clear without a hard sell. The Data & Money tile explains the W04 rule — proof the advice is specific.'],
    grades: ['Assessments — grade cards', 'One clear card per grade with a photo, age guide, the same 3 facts (40 questions, 4 skill areas, no timers), real topics and its own CTA, which pre-selects that grade in the hero picker. A “Not sure which grade?” helper removes the most common reason to hesitate. On mobile the cards swipe. Only approved grades should go live; Grade 5/6 content is pending.'],
    offer: ['Pricing — free first, upgrade second', 'Free leads so nobody feels pushed. The $49.99 card is visually dominant, anchored against the 4-workbook price, with a grade switch so parents buy the right package. No fake urgency (per the handbook). <i>Individual workbook price ($14.99) is a placeholder until confirmed.</i>'],
    shop: ['Workbook shelf', '3D book covers in the student colors make digital products feel tangible and giftable. Grade tabs keep choice simple. The bundle bar and the side cart’s smart upgrade (“$20.01 more for all four + the report”) lift average order value.'],
    approach: ['Our approach — principles with proof', 'The philosophy is a real difference from speed-drill apps. A warm photo collage and quote build emotional trust; each principle has a tiny visual (a fraction bar, a crossed-out timer, an encouraging message) so parents get it in one glance. This sits right before the final ask.'],
    dash: ['Parent dashboard', 'Shows the long-term value of a free account — multiple children, history, retakes, downloads — encouraging sign-ups and repeat use.'],
    faq: ['Trust + FAQ', 'Privacy and payment reassurance first (parents are cautious with children’s data), then the questions parents actually ask: cost, time, “is it official?”, what’s in the package, delivery, retakes, data.'],
    final: ['Final CTA', 'A big, calm two-line closing statement with the same grade picker, so no one has to scroll back up. Two soft photos add warmth on large screens. On mobile, a sticky “Start free assessment” bar appears after the hero and hides here, so it is always one tap away with no pop-ups.']
  };
  $$('[data-note]').forEach(sec => { const n = NOTES[sec.dataset.note]; if (!n) return; const d = document.createElement('div'); d.className = 'cro'; d.innerHTML = `<b>Why this section · ${n[0]}</b>${n[1]}`; sec.prepend(d); });
  const notesTg = $('#notesTg');
  const setNotes = on => {
    document.body.classList.toggle('notes', on); notesTg.setAttribute('aria-pressed', on);
    try { const u = new URL(location); on ? u.searchParams.set('notes', '1') : u.searchParams.delete('notes'); history.replaceState(null, '', u); } catch (e) {}
    hasGsap && ScrollTrigger.refresh();
  };
  notesTg.addEventListener('click', () => setNotes(notesTg.getAttribute('aria-pressed') !== 'true'));
  if (new URLSearchParams(location.search).get('notes') === '1') setNotes(true);

  renderBooks(); render();

  /* ---------- math field canvas ---------- */
  function field(canvas, opts = {}) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d'); const G = ['½', '¾', '×', '÷', '+', '−', '=', '%', '$', '△', '7', '3', '9', '4', '⅓', '0.5', '<', '√'];
    let W, H, P = [], mx = 0, my = 0, tx = 0, ty = 0, run = true, dpr = Math.min(devicePixelRatio || 1, 2);
    const N = () => Math.round(Math.min(70, (W * H) / (innerWidth < 700 ? 14000 : 20000)));
    function size() {
      const r = canvas.getBoundingClientRect(); W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      P = Array.from({ length: N() }, () => ({ x: Math.random() * W, y: Math.random() * H, z: .25 + Math.random() * .75, g: G[(Math.random() * G.length) | 0], r: (Math.random() - .5) * .6, v: .08 + Math.random() * .22, c: Math.random() }));
    }
    size(); addEventListener('resize', size);
    if (fine) addEventListener('mousemove', e => { tx = (e.clientX / innerWidth - .5); ty = (e.clientY / innerHeight - .5); });
    new IntersectionObserver(([e]) => { run = e.isIntersecting; if (run) loop(); }).observe(canvas);
    function loop() {
      if (!run) return;
      mx += (tx - mx) * .05; my += (ty - my) * .05;
      ctx.clearRect(0, 0, W, H);
      for (const p of P) {
        if (!reduce) { p.y -= p.v * p.z; if (p.y < -40) { p.y = H + 40; p.x = Math.random() * W; } }
        const x = p.x - mx * 60 * p.z, y = p.y - my * 40 * p.z;
        ctx.save(); ctx.translate(x, y); ctx.rotate(p.r);
        ctx.font = `${p.z > .8 ? 'italic ' : ''}500 ${Math.round(14 + p.z * 34)}px "Cormorant Garamond", Georgia, serif`;
        const a = (opts.alpha || .22) * p.z;
        ctx.fillStyle = p.c > .82 ? `rgba(95,191,147,${a * 1.6})` : p.c > .68 ? `rgba(110,160,215,${a * 1.5})` : `rgba(255,255,255,${a})`;
        ctx.fillText(p.g, 0, 0); ctx.restore();
      }
      if (!reduce) requestAnimationFrame(loop);
    }
    loop();
  }
  field($('#field')); field($('#field2'), { alpha: .16 });

  if (!motion) return;

  /* ================= MOTION ================= */
  gsap.registerPlugin(ScrollTrigger);

  // custom cursor
  if (fine) {
    document.documentElement.classList.add('has-cursor');
    const cur = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring');
    const dx = gsap.quickTo(dot, 'x', { duration: .1 }), dy = gsap.quickTo(dot, 'y', { duration: .1 });
    const rx = gsap.quickTo(ring, 'x', { duration: .45, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: .45, ease: 'power3' });
    addEventListener('mousemove', e => { cur.classList.add('on'); dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); });
    document.addEventListener('mouseover', e => {
      const t = e.target;
      cur.classList.toggle('is-cta', !!t.closest('[data-cursor]'));
      cur.classList.toggle('is-link', !t.closest('[data-cursor]') && !!t.closest('a,button,label,summary,.gc'));
    });
    $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .2, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4, ease: 'power3.out' }); });
      b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }));
    });
    // hero stage mouse depth
    const cards = $$('#stage [data-depth]');
    addEventListener('mousemove', e => {
      const px = e.clientX / innerWidth - .5, py = e.clientY / innerHeight - .5;
      cards.forEach(c => { const d = +c.dataset.depth; gsap.to(c, { x: px * d, y: py * d, rotateY: px * 10, rotateX: -py * 10, duration: 1, ease: 'power3.out' }); });
    });
  }

  // intro curtain + hero
  let seen = false; try { seen = sessionStorage.getItem('cw_seen') === '1'; sessionStorage.setItem('cw_seen', '1'); } catch (e) {}
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  if (!seen) {
    tl.to('.curtain__w', { opacity: 1, y: 0, duration: .6, ease: 'power2.out' }, 0)
      .to('.curtain__w', { opacity: 0, y: -20, duration: .4, ease: 'power2.in' }, .85)
      .to('.curtain', { yPercent: -100, duration: .9, ease: 'expo.inOut' }, 1.05);
  } else gsap.set('.curtain', { display: 'none' });
  const t0 = seen ? .05 : 1.45;
  tl.from('.hero__h .ln > span', { yPercent: 110, duration: 1.2, stagger: .09 }, t0)
    .from('.eyebrow', { y: 16, opacity: 0, duration: .8 }, t0)
    .from('.hero__lead, .picker:not(.picker--final), .hero .ticks', { y: 24, opacity: 0, duration: 1, stagger: .08 }, t0 + .35)
    .from('.card3--q', { y: 120, opacity: 0, rotate: -16, duration: 1.4 }, t0 + .2)
    .from('.card3--r', { y: 160, opacity: 0, rotate: 12, duration: 1.4 }, t0 + .35)
    .from('.card3--b, .tagf', { scale: .7, opacity: 0, duration: .9, stagger: .1, ease: 'back.out(1.8)' }, t0 + .8)
    .from('.hero__facts > *', { y: 20, opacity: 0, duration: .8, stagger: .06 }, t0 + .6)
    .from('.hdr__pill', { y: -30, opacity: 0, duration: 1 }, t0 + .1)
    .from('.card3--r .bars i', { scaleX: 0, duration: 1.1, stagger: .1, ease: 'power3.out' }, t0 + .9)
    .from('.card3--r .ring__v', { strokeDashoffset: 326.7, duration: 1.6, ease: 'power3.out' }, t0 + .8);
  const hc = $('.card3--r .count'); const ho = { v: 0 };
  tl.to(ho, { v: 77.5, duration: 1.6, ease: 'power3.out', onUpdate: () => hc.textContent = ho.v.toFixed(1) }, t0 + .8);
  gsap.to('.hero__stage', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__copy', { yPercent: 8, opacity: .3, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // marquee: velocity-aware
  const mq = $('#mq'); let mqX = 0, vel = 0;
  ScrollTrigger.create({ trigger: '.mq', start: 'top bottom', end: 'bottom top', onUpdate: s => { vel = s.getVelocity() / 300; } });
  gsap.ticker.add(() => {
    const half = mq.scrollWidth / 2; mqX -= .6 + Math.min(Math.abs(vel), 12); vel *= .92;
    if (-mqX >= half) mqX += half; mq.style.transform = `translateX(${mqX}px)`;
  });

  // split headings into words
  const splitWords = (root, cls) => {
    const walk = node => [...node.childNodes].forEach(ch => {
      if (ch.nodeType === 3) {
        const f = document.createDocumentFragment();
        ch.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) return f.appendChild(document.createTextNode(w));
          const s = document.createElement('span'); s.className = cls; s.textContent = w;
          if (cls === 'wi') { const o = document.createElement('span'); o.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.1em;margin-bottom:-.1em'; s.style.display = 'inline-block'; o.appendChild(s); f.appendChild(o); }
          else f.appendChild(s);
        });
        ch.replaceWith(f);
      } else if (ch.nodeType === 1) walk(ch);
    });
    walk(root);
  };
  $$('.split').forEach(h => {
    splitWords(h, 'wi');
    gsap.from($$('.wi', h), { yPercent: 115, rotate: 4, duration: 1.1, ease: 'power4.out', stagger: .04, scrollTrigger: { trigger: h, start: 'top 86%' } });
  });

  // compare: gentle auto-demo once in view, then hand control to the user
  if (cmp) {
    const o = { v: 50 };
    let touched = false;
    $('.cmp__range', cmp).addEventListener('pointerdown', () => { touched = true; gsap.killTweensOf(o); }, { once: true });
    const phone = matchMedia('(max-width: 600px)').matches;
    if (phone) { cmp._set(100); cmp._tabs(100); }
    ScrollTrigger.create({ trigger: cmp, start: 'top 70%', once: true, onEnter: () => {
      if (touched || cmp._touched) return;
      if (phone) return void setTimeout(() => { if (!cmp._touched) { cmp._set(0); cmp._tabs(0); } }, 1600);
      gsap.timeline({ onUpdate: () => !touched && cmp._set(Math.round(o.v)) })
        .to(o, { v: 78, duration: 1.1, ease: 'power2.inOut' })
        .to(o, { v: 24, duration: 1.4, ease: 'power2.inOut' })
        .to(o, { v: 50, duration: 1, ease: 'power2.inOut' });
    } });
    gsap.from('.cmp__card--after .bars i', { scaleX: 0, duration: 1.2, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: cmp, start: 'top 70%' } });
  }
  gsap.from('.pain__ar', { y: -12, opacity: 0, duration: .6, stagger: .12, ease: 'back.out(2)', scrollTrigger: { trigger: '.pains', start: 'top 80%' } });

  // reveals
  ScrollTrigger.batch('.reveal', { start: 'top 88%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1, stagger: .1, ease: 'power3.out' }) });
  gsap.from('.try__pts li', { x: -20, opacity: 0, stagger: .1, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.try__pts', start: 'top 88%' } });

  // horizontal how (desktop)
  const mm = gsap.matchMedia();
  mm.add('(min-width: 921px)', () => {
    const track = $('#howTrack');
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.how', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, onUpdate: s => { $('#howProg').style.width = (s.progress * 100) + '%'; } } });
  });
  mm.add('(max-width: 920px)', () => {
    gsap.from('.panel.step', { y: 50, opacity: 0, stagger: .12, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.how__track', start: 'top 80%' } });
  });

  // bento
  const bt = { trigger: '.bento', start: 'top 75%' };
  gsap.from('.tile--score .ring__v', { strokeDashoffset: 326.7, duration: 1.8, ease: 'power3.out', scrollTrigger: bt });
  const bc = $('.tile--score .count'); const bo = { v: 0 };
  gsap.to(bo, { v: 77.5, duration: 1.8, ease: 'power3.out', scrollTrigger: bt, onUpdate: () => bc.textContent = bo.v.toFixed(1) });
  gsap.from('.bars--lg i', { scaleX: 0, duration: 1.2, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.tile--bars', start: 'top 80%' } });
  gsap.from('.rank li', { x: 30, opacity: 0, duration: .7, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.tile--rank', start: 'top 80%' } });

  // approach collage parallax + principle visuals
  mm.add('(min-width: 921px)', () => {
    gsap.to('.ph--2', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.mani', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.ph--3', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.mani', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.fph--l', { y: -60, rotate: -4, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.fph--r', { y: 60, rotate: 3, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.from('.ph', { clipPath: 'inset(100% 0 0 0)', duration: 1.4, stagger: .15, ease: 'expo.out', scrollTrigger: { trigger: '.mani__vis', start: 'top 80%' } });
  gsap.from('.mani__q', { y: 40, opacity: 0, duration: 1, delay: .5, ease: 'power3.out', scrollTrigger: { trigger: '.mani__vis', start: 'top 80%' } });
  gsap.from('.frac i.on', { scaleX: 0, transformOrigin: 'left', duration: .5, stagger: .15, ease: 'power2.out', scrollTrigger: { trigger: '.prs', start: 'top 80%' } });
  gsap.from('.clock b', { scaleX: 0, duration: .6, delay: .4, ease: 'power2.out', scrollTrigger: { trigger: '.prs', start: 'top 80%' } });
  gsap.from('.bub', { scale: .6, opacity: 0, transformOrigin: 'left bottom', duration: .7, delay: .7, ease: 'back.out(2)', scrollTrigger: { trigger: '.prs', start: 'top 80%' } });

  // dashboard
  const ln = $('.dui__chart .lnp');
  if (ln && ln.getTotalLength) { const L = ln.getTotalLength(); gsap.fromTo(ln, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut', scrollTrigger: { trigger: '.dui', start: 'top 75%' } }); }
  gsap.from('.dui__float', { scale: .6, opacity: 0, stagger: .2, duration: .8, ease: 'back.out(2)', scrollTrigger: { trigger: '.dui', start: 'top 70%' } });
  gsap.to('.dui__float--1', { y: -40, ease: 'none', scrollTrigger: { trigger: '.dash', scrub: true } });
  gsap.to('.dui__float--2', { y: 30, ease: 'none', scrollTrigger: { trigger: '.dash', scrub: true } });

  // footer wordmark
  gsap.from('.ftr__big', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'power4.out', scrollTrigger: { trigger: '.ftr', start: 'top 85%' } });

  addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
