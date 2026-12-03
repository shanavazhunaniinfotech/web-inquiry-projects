/* Cognitive Wealth™ — home page concept interactions */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';
  if (hasGsap && !reduce) document.documentElement.classList.add('js');

  const money = n => '$' + n.toFixed(2);
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- toast ---------- */
  const toastEl = $('#toast'); let tT;
  const toast = msg => { toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => toastEl.classList.remove('on'), 3200); };
  $$('[data-toast]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); toast(a.dataset.toast); }));

  /* ---------- catalog ---------- */
  const BOOK_PRICE = 14.99, PKG_PRICE = 49.99;
  const BOOKS = [
    { n: 1, t: 'Number Confidence', d: 'Place value, fractions & number sense', c: 'blue' },
    { n: 2, t: 'Operations & Algebra', d: 'Multiplication, division & patterns', c: 'teal' },
    { n: 3, t: 'Geometry & Measurement', d: 'Angles, area, perimeter & units', c: 'green' },
    { n: 4, t: 'Data & Money', d: 'Graphs, budgeting & everyday money', c: 'ink' }
  ];
  const CAT = {};
  [4, 5, 6].forEach(g => {
    BOOKS.forEach(b => { CAT[`w${b.n}-${g}`] = { id: `w${b.n}-${g}`, g, type: 'book', n: b.n, t: b.t, d: b.d, c: b.c, p: BOOK_PRICE }; });
    CAT[`pkg-${g}`] = { id: `pkg-${g}`, g, type: 'pkg', t: `Complete Learning Package — Grade ${g}`, d: 'Personalized report + all 4 workbooks + 4-week roadmap', p: PKG_PRICE };
  });
  const SYM = { 1: '½', 2: '×', 3: '△', 4: '$' };

  /* ---------- workbook grid ---------- */
  const booksEl = $('#books');
  let shopGrade = 4;
  function renderBooks() {
    booksEl.innerHTML = BOOKS.map(b => {
      const id = `w${b.n}-${shopGrade}`;
      return `<article class="book">
        <div class="cover cover--${b.c}"><span class="cover__sym" aria-hidden="true">${SYM[b.n]}</span>
          <span class="cover__id">W0${b.n}</span>
          <span class="cover__t">${b.t.replace(' & ', ' &amp;<br>')}</span>
          <span class="cover__g"><span>Grade ${shopGrade}</span><span>PDF</span></span>
        </div>
        <div class="book__info"><h3>${b.t}</h3><p>${b.d}</p>
          <div class="book__row"><span class="book__price">${money(BOOK_PRICE)}<small>TBC</small></span>
          <button class="add" data-add="${id}" aria-label="Add ${b.t} Grade ${shopGrade} to cart">Add to cart</button></div>
        </div></article>`;
    }).join('');
    $$('[data-bg]').forEach(e => e.textContent = `Grade ${shopGrade}`);
    $('#bundleAdd').dataset.add = `pkg-${shopGrade}`;
    $('#bundleAdd').textContent = `Add Grade ${shopGrade} package — ${money(PKG_PRICE)}`;
    syncAddButtons();
    if (hasGsap && !reduce) gsap.from('.book', { y: 24, opacity: 0, duration: .6, stagger: .07, ease: 'power3.out', clearProps: 'all' });
  }
  $$('.gtabs button').forEach(b => b.addEventListener('click', () => {
    $$('.gtabs button').forEach(x => x.setAttribute('aria-selected', x === b));
    shopGrade = +b.dataset.g; renderBooks();
  }));

  /* ---------- cart ---------- */
  let cart = store.get('cw_cart') || [];
  cart = cart.filter(id => CAT[id]);
  let promo = null;
  const cartEl = $('#cart'), scrim = $('#scrim');
  let lastFocus = null;

  function openCart() {
    lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('on'));
    cartEl.classList.add('on'); cartEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
    setTimeout(() => $('#cartClose').focus(), 120);
  }
  function closeCart() {
    scrim.classList.remove('on'); cartEl.classList.remove('on'); cartEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock');
    setTimeout(() => { scrim.hidden = true; }, 400);
    if (lastFocus) lastFocus.focus();
  }
  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  document.addEventListener('keydown', e => {
    if (!cartEl.classList.contains('on')) return;
    if (e.key === 'Escape') closeCart();
    if (e.key === 'Tab') { // focus trap
      const f = $$('button:not([disabled]),a[href],input,summary', cartEl).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  cartEl.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeCart(); });

  function add(id, { silent } = {}) {
    const it = CAT[id]; if (!it) return;
    if (cart.includes(id)) { toast('Already in your cart — digital items only need to be bought once.'); openCart(); return; }
    if (it.type === 'book' && cart.includes(`pkg-${it.g}`)) { toast(`Already included in your Grade ${it.g} package.`); openCart(); return; }
    if (it.type === 'pkg') {
      const had = cart.filter(x => CAT[x].type === 'book' && CAT[x].g === it.g);
      if (had.length) { cart = cart.filter(x => !had.includes(x)); toast(`Upgraded! The package already includes ${had.length > 1 ? 'those workbooks' : 'that workbook'}.`); }
      else if (!silent) toast(`Grade ${it.g} package added`);
    } else if (!silent) toast(`${it.t} added`);
    cart.push(id); save(); render();
    const cb = $('#cartOpen'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
    openCart();
  }
  function remove(id) { cart = cart.filter(x => x !== id); save(); render(); }
  function save() { store.set('cw_cart', cart); }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    e.preventDefault(); add(b.dataset.add);
  });

  function syncAddButtons() {
    $$('.add[data-add]').forEach(b => {
      const it = CAT[b.dataset.add];
      const inCart = cart.includes(it.id) || cart.includes(`pkg-${it.g}`);
      b.classList.toggle('done', inCart);
      b.textContent = inCart ? (cart.includes(it.id) ? '✓ In cart' : '✓ In package') : 'Add to cart';
    });
  }

  function cov(it, small) {
    if (it.type === 'pkg') return `<span class="ci__cov pkg">G${it.g}<br>SET</span>`;
    const map = { blue: 'linear-gradient(160deg,#2c5f8f,#244E76)', teal: 'linear-gradient(160deg,#2f6f78,#1f4f57)', green: 'linear-gradient(160deg,#4a9474,#39785D)', ink: 'linear-gradient(160deg,#33383c,#151719)' };
    return `<span class="ci__cov" style="background:${map[it.c]}">W0${it.n}</span>`;
  }

  function render() {
    const items = cart.map(id => CAT[id]);
    const sub = items.reduce((s, i) => s + i.p, 0);
    const disc = promo ? +(sub * promo).toFixed(2) : 0;
    const n = items.length;

    $('#cartCount').textContent = n; $('#cartCount').classList.toggle('on', n > 0);
    $('#cartSub').textContent = `${n} item${n === 1 ? '' : 's'}`;
    cartEl.classList.toggle('empty', !n);
    $('#empty').hidden = !!n;

    $('#items').innerHTML = items.map(i => `<li class="ci">
      ${cov(i)}
      <div><h4>${i.t}</h4><p>${i.type === 'pkg' ? i.d : `Grade ${i.g} · Digital PDF · instant download`}</p>
        <div class="ci__ctl"><button class="rm" data-rm="${i.id}" aria-label="Remove ${i.t}">Remove</button></div></div>
      <span class="ci__pr">${money(i.p)}</span>
      ${i.type === 'pkg' ? `<span class="ci__note">Your report is built from your child's free assessment — you'll link it to a student after checkout.</span>` : ''}
    </li>`).join('');
    $$('[data-rm]').forEach(b => b.addEventListener('click', () => remove(b.dataset.rm)));

    $('#subtotal').textContent = money(sub - disc);
    $('#discRow').hidden = !disc; $('#disc').textContent = '−' + money(disc);

    // meter + upgrade: focus on grade with most items
    const byG = {};
    items.forEach(i => { byG[i.g] = byG[i.g] || { k: 0, pkg: false }; if (i.type === 'pkg') byG[i.g].pkg = true; else byG[i.g].k++; });
    const gs = Object.keys(byG).map(Number);
    let fg = gs.sort((a, b) => (byG[b].pkg ? 4 : byG[b].k) - (byG[a].pkg ? 4 : byG[a].k))[0];
    const meterTxt = $('#meterTxt'), bar = $('#meterBar'), dots = $$('.meter__dots span');
    const upg = $('#upg');
    upg.hidden = true;
    if (fg) {
      const st = byG[fg]; const k = st.pkg ? 4 : st.k;
      bar.style.width = (k / 4 * 100) + '%';
      dots.forEach((d, i) => d.classList.toggle('on', i < k));
      if (st.pkg) meterTxt.innerHTML = `<b>✓ Complete set unlocked</b> — all 4 Grade ${fg} workbooks + personalized report`;
      else meterTxt.innerHTML = `<b>${k} of 4</b> Grade ${fg} workbooks — the package completes the set <b>and</b> adds the report`;
      if (!st.pkg) {
        const cur = st.k * BOOK_PRICE, diff = PKG_PRICE - cur;
        const line = diff > 0
          ? `For just <b>${money(diff)} more</b>, get all 4 Grade ${fg} workbooks <b>plus</b> the personalized report and 4-week roadmap.`
          : `You'd <b>save ${money(-diff)}</b> — and get the personalized report and 4-week roadmap too.`;
        upg.innerHTML = `<small>Smart upgrade</small><p>${line}</p><button class="btn btn--light btn--sm" data-add="pkg-${fg}">Upgrade to the complete package</button>`;
        upg.hidden = false;
      }
    }

    // upsells
    let ups = [];
    if (fg) {
      const st = byG[fg];
      if (st.pkg) {
        const other = [fg + 1, fg - 1].filter(g => CAT[`pkg-${g}`] && !cart.includes(`pkg-${g}`));
        ups = other.slice(0, 1).map(g => ({ id: `pkg-${g}`, why: g > fg ? 'Get ahead for next year' : 'Shore up last year’s skills' }));
        const others = gs.filter(g => g !== fg && !byG[g].pkg);
        others.forEach(g => ups.push({ id: `pkg-${g}`, why: 'Complete this grade too' }));
      } else {
        ups = BOOKS.map(b => `w${b.n}-${fg}`).filter(id => !cart.includes(id)).slice(0, 2).map(id => ({ id, why: 'Completes the set' }));
      }
    }
    ups = ups.filter((u, i, a) => a.findIndex(x => x.id === u.id) === i).slice(0, 3);
    $('#ups').hidden = !ups.length;
    $('#ups h3').textContent = fg && byG[fg].pkg ? 'Have another child or grade?' : 'Complete the set';
    $('#upsList').innerHTML = ups.map(u => { const i = CAT[u.id]; return `<div class="up">${cov(i)}<div><b>${i.type === 'pkg' ? `Grade ${i.g} package` : i.t}</b><span>${u.why} · ${money(i.p)}</span></div><button data-add="${i.id}" aria-label="Add ${i.t}">+ Add</button></div>`; }).join('');

    syncAddButtons();
  }

  $('#promoBtn').addEventListener('click', () => {
    const v = $('#promo').value.trim().toUpperCase(), m = $('#promoMsg');
    if (v === 'WELCOME10') { promo = .10; m.textContent = '✓ 10% off applied (demo code)'; m.style.color = 'var(--green)'; }
    else { promo = null; m.textContent = v ? 'That code isn’t valid. Try WELCOME10 (demo).' : 'Enter a code.'; m.style.color = 'var(--amber)'; }
    render();
  });
  $('#checkout').addEventListener('click', () => toast('Checkout connects to the secure payment provider in the build phase.'));

  /* ---------- grade pickers ---------- */
  function goAssess(g) { toast(`Starting the free Grade ${g} assessment… (assessment flow is built in the next phase)`); }
  const hp = $('#heroPicker');
  hp.addEventListener('change', () => { const g = hp.querySelector('input:checked').value; $('[data-g]', hp).textContent = `Grade ${g}`; });
  hp.addEventListener('submit', e => { e.preventDefault(); goAssess(hp.querySelector('input:checked').value); });
  $('#finalPicker').addEventListener('submit', e => { e.preventDefault(); goAssess(e.target.querySelector('input:checked').value); });
  $$('[data-grade]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const g = a.dataset.grade; const r = hp.querySelector(`input[value="${g}"]`); r.checked = true; hp.dispatchEvent(new Event('change'));
    $('#start').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(() => hp.querySelector('button').focus({ preventScroll: true }), 700);
  }));

  /* ---------- report tabs ---------- */
  const tabs = $$('.tabs button');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); $('#' + x.getAttribute('aria-controls')).hidden = !on; });
    if (hasGsap && !reduce) gsap.from('#' + t.getAttribute('aria-controls'), { opacity: 0, y: 14, duration: .45, ease: 'power2.out' });
  }));
  $('.tabs').addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const i = tabs.indexOf(document.activeElement); const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    n.focus(); n.click();
  });

  /* ---------- header ---------- */
  const hdr = $('#hdr'); let lastY = 0;
  const burger = $('#burger'), mnav = $('#mnav');
  mnav.hidden = true;
  burger.addEventListener('click', () => { const o = burger.getAttribute('aria-expanded') === 'true'; burger.setAttribute('aria-expanded', !o); mnav.hidden = o; });
  $$('a', mnav).forEach(a => a.addEventListener('click', () => { burger.setAttribute('aria-expanded', 'false'); mnav.hidden = true; }));
  addEventListener('scroll', () => {
    const y = scrollY;
    hdr.classList.toggle('is-scrolled', y > 10);
    const menuOpen = burger.getAttribute('aria-expanded') === 'true';
    hdr.classList.toggle('is-hidden', y > lastY && y > 500 && !menuOpen);
    lastY = y;
  }, { passive: true });

  // active nav
  const navLinks = $$('.nav a');
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['how', 'grades', 'workbooks', 'approach', 'faq'].forEach(id => { const s = document.getElementById(id); s && io.observe(s); });

  // mobile sticky CTA: show once hero picker leaves, hide at final CTA / footer
  const mcta = $('#mcta'); let heroGone = false, finalIn = false;
  const upd = () => mcta.classList.toggle('on', heroGone && !finalIn);
  new IntersectionObserver(([e]) => { heroGone = !e.isIntersecting; upd(); }).observe(hp);
  new IntersectionObserver(es => { finalIn = es.some(e => e.isIntersecting); upd(); }).observe($('#final'));

  /* ---------- CRO notes ---------- */
  const NOTES = {
    hero: ['Hero — the conversion engine', `<ul>
      <li><strong>Headline comes straight from your handbook copy</strong> — it names the parent's two real questions: “Where does my child stand?” and “What do we practice?”</li>
      <li>The <strong>grade picker</strong> is a micro-commitment: choosing a grade is a tiny, easy “yes” that makes clicking Start feel like the natural next step (typically lifts click-through vs. a plain button).</li>
      <li>The button repeats the choice (“Start free Grade 5 assessment”) so it feels personal.</li>
      <li>Risk reducers sit right under the button: free, untimed, no card — these answer the three main objections before they're asked.</li>
      <li>The right side <i>shows the outcome</i> (a real-looking results card) instead of a stock photo — parents see exactly what they'll get. Student blue/green is used only inside the learning UI, per the brand rules.</li></ul>`],
    strip: ['Key facts strip', 'Quick, scannable facts for skimmers who won\'t read paragraphs. We deliberately used <i>true product facts</i> (40 questions, no timers, TEKS) instead of invented numbers like “10,000 parents” — once you have real figures or reviews, this strip is where they go. The skill marquee reassures parents the test covers what their child is learning at school.'],
    problem: ['Problem → solution', 'Before selling, we name the frustration every parent recognizes (“needs improvement — in what?”). When visitors feel understood they trust the solution more. The last line pivots straight to what Cognitive Wealth does. Photo is a placeholder — a real photo of a parent and child using the workbooks will convert better.'],
    how: ['How it works', 'Three steps, exactly as in your handbook. Showing the process removes fear of the unknown (“how long? is it stressful?”). Each step answers a worry: you control the data, it\'s untimed and saves, results come instantly. A CTA sits right after, at the moment the visitor understands it\'s easy.'],
    report: ['Report preview — show, don\'t tell', 'People buy what they can picture. This section shows a sample free result and the $49.99 plan side by side (tabs). It also explains <i>why</i> Data &amp; Money is recommended even at 80% — your W04 rule — which builds trust that the advice is specific, not generic. The dark background makes this the visual “centerpiece” of the page.'],
    grades: ['Grade cards', 'Lets parents self-select fast. Listing the skills per grade proves the test is grade-specific. Grade 5 is highlighted to break the pattern and draw the eye to the middle. Each button starts that exact grade. (Only approved grades should go live — Grade 5/6 content is still pending.)'],
    offer: ['Pricing — free first, upgrade second', 'Free leads, so nobody feels pushed. The $49.99 card is visually dominant (“Most complete”) and anchored against the cost of buying 4 workbooks separately, so it feels like good value. No fake countdowns or “only 3 left” — your handbook asks for no false urgency, and honest pricing builds long-term trust. <i>Individual workbook price ($14.99) is a placeholder until you confirm it.</i>'],
    shop: ['Workbook store', 'For parents who already know what they want. Grade tabs keep it simple; cover designs use the student colors. The bundle bar under the books nudges toward the package (higher order value). Adding anything opens the side cart, which offers a smart upgrade: e.g. two workbooks in the cart → “just $20.01 more for all four plus the report”.'],
    approach: ['About / approach', 'Your philosophy — why before how, mastery before speed — is a real differentiator against worksheet sites and speed-drill apps. Parents of anxious kids specifically look for “no pressure”. This builds emotional trust before the final ask.'],
    dash: ['Parent dashboard', 'Shows the long-term value of creating an account: multiple children, history, retakes, downloads always available. This encourages repeat use (retakes) and makes the free account feel worth signing up for.'],
    trust: ['Privacy & trust', 'Parents hesitate to enter children\'s information online. Addressing privacy, consent and secure payment directly (from your handbook\'s requirements) removes the last objection before the FAQ and final CTA.'],
    faq: ['FAQ', 'Answers the remaining objections in the order parents ask them: cost, time, “is it official?”, what\'s in the package, delivery, retakes, data. Being honest that it\'s not an official STAAR test builds credibility.'],
    final: ['Final CTA', 'By the bottom, the visitor is informed — so we ask once more with the same grade picker (no need to scroll back up). On mobile, a slim sticky “Start free assessment” bar appears after the hero and hides here, so the main action is always one tap away without any pop-ups.']
  };
  $$('[data-note]').forEach(sec => {
    const n = NOTES[sec.dataset.note]; if (!n) return;
    const d = document.createElement('div'); d.className = 'cro';
    d.innerHTML = `<b>Why this section · ${n[0]}</b>${n[1]}`;
    sec.prepend(d);
  });
  const notesTg = $('#notesTg');
  const setNotes = on => {
    document.body.classList.toggle('notes', on);
    notesTg.setAttribute('aria-pressed', on);
    try { const u = new URL(location); on ? u.searchParams.set('notes', '1') : u.searchParams.delete('notes'); history.replaceState(null, '', u); } catch (e) {}
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  };
  notesTg.addEventListener('click', () => setNotes(notesTg.getAttribute('aria-pressed') !== 'true'));
  if (new URLSearchParams(location.search).get('notes') === '1') setNotes(true);

  /* ---------- init cart + books ---------- */
  renderBooks(); render();

  /* ---------- motion ---------- */
  if (!hasGsap || reduce) {
    $$('.count').forEach(c => c.textContent = (+c.dataset.to).toFixed(+c.dataset.dec || 0));
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  // split headings into words (keeps <em>)
  $$('.split').forEach(h => {
    const wrap = node => {
      [...node.childNodes].forEach(ch => {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach(w => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            const o = document.createElement('span'); o.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em;margin-bottom:-.08em';
            const i = document.createElement('span'); i.className = 'wi'; i.style.display = 'inline-block'; i.textContent = w;
            o.appendChild(i); frag.appendChild(o);
          });
          ch.replaceWith(frag);
        } else if (ch.nodeType === 1) wrap(ch);
      });
    };
    wrap(h);
    gsap.from($$('.wi', h), { yPercent: 110, duration: 1, ease: 'power4.out', stagger: .035,
      scrollTrigger: h.closest('.hero') ? null : { trigger: h, start: 'top 85%' }, delay: h.closest('.hero') ? .15 : 0 });
  });

  // hero entrance
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('.hero .eyebrow', { y: 16, opacity: 0, duration: .6 })
    .from('.hero .lead, .hero .picker, .hero .ticks, .hero .txtlink', { y: 20, opacity: 0, duration: .8, stagger: .08 }, .35)
    .from('.mock--q', { x: -40, y: 30, rotate: -4, opacity: 0, duration: 1.1 }, .3)
    .from('.mock--r', { x: 40, y: 40, rotate: 4, opacity: 0, duration: 1.1 }, .5)
    .from('.float-chip', { scale: .6, opacity: 0, duration: .6, stagger: .12, ease: 'back.out(2)' }, 1)
    .from('.dom i', { scaleX: 0, duration: 1, stagger: .1, ease: 'power2.out' }, .9)
    .from('.ring__v', { strokeDashoffset: 326.7, duration: 1.4, ease: 'power2.out' }, .8)
    .from('.mock--q .bar i', { width: 0, duration: 1 }, .9);
  $$('.count').forEach(c => {
    const o = { v: 0 }; const to = +c.dataset.to, dec = +c.dataset.dec || 0;
    tl.to(o, { v: to, duration: 1.4, ease: 'power2.out', onUpdate: () => c.textContent = o.v.toFixed(dec) }, .8);
  });
  // gentle float
  $$('[data-float]').forEach((el, i) => gsap.to(el, { y: i % 2 ? 10 : -10, duration: 3 + i * .4, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.6 }));
  // hero parallax
  gsap.to('.mock--q', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.mock--r', { yPercent: -24, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // reveals
  ScrollTrigger.batch('.reveal', {
    start: 'top 88%', once: true,
    onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .9, stagger: .1, ease: 'power3.out' })
  });

  // image parallax
  $$('.problem__img img, .approach__fig img').forEach(img => {
    gsap.fromTo(img, { scale: 1.12, yPercent: -4 }, { scale: 1.12, yPercent: 4, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // dashboard line draw
  const ln = $('.dui__chart .ln');
  if (ln) {
    const L = ln.getTotalLength ? ln.getTotalLength() : 340;
    gsap.fromTo(ln, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', scrollTrigger: { trigger: '.dash__ui', start: 'top 75%' } });
    gsap.from('.dui__chart circle', { scale: 0, transformOrigin: 'center', duration: .4, stagger: .25, ease: 'back.out(3)', scrollTrigger: { trigger: '.dash__ui', start: 'top 75%' } });
  }

  // strip numbers pop
  gsap.from('.strip__in div', { y: 18, opacity: 0, duration: .7, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '.strip', start: 'top 90%' } });

  // fine pointer only: magnetic buttons + tilt
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .18, y: (e.clientY - r.top - r.height / 2) * .3, duration: .4, ease: 'power3.out' }); });
      b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' }));
    });
    $$('[data-tilt]').forEach(c => {
      c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; gsap.to(c, { rotateY: px * 8, rotateX: -py * 8, transformPerspective: 900, duration: .5, ease: 'power2.out' }); });
      c.addEventListener('mouseleave', () => gsap.to(c, { rotateX: 0, rotateY: 0, duration: .8, ease: 'power3.out' }));
    });
  }
  addEventListener('load', () => ScrollTrigger.refresh());
})();
