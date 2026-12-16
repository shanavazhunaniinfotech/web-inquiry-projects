(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const eur = n => '€' + n.toFixed(2).replace('.', ',');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Catalogue (real products + prices from weesvoorbereid.be) ---------- */
  const P = {
    basis:   { n: 'BASIS noodpakket', p: 105.50, c: 117.80, img: 'pack-basis', cat: 'Pakket', d: '350+ stuks' },
    plus:    { n: 'PLUS noodpakket', p: 132.90, c: 156.00, img: 'pack-plus', cat: 'Pakket', d: '410+ stuks' },
    premium: { n: 'PREMIUM noodpakket', p: 149.00, c: 178.50, img: 'pack-premium', cat: 'Pakket', d: '410+ stuks · beste toestellen' },
    radiosolar: { n: 'Noodradio met zonnepaneel, powerbank & zaklamp', p: 29.75, c: 38.75, img: 'radio-solar', cat: 'Elektronica', promo: 1, from: 1 },
    ehbo:    { n: 'EHBO-set, volledig (280 artikelen)', p: 28.00, img: 'ehbo', cat: 'EHBO' },
    powerbank: { n: 'Powerbank 10.000 mAh met USB-kabel', p: 19.70, img: 'powerbank', cat: 'Elektronica', from: 1 },
    zaklampsolar: { n: 'Zaklamp met powerbank en zonne-energie', p: 24.50, img: 'zaklamp-solar', cat: 'Elektronica' },
    zonnepaneel: { n: 'Draagbaar zonnepaneel met lader', p: 20.80, img: 'zonnepaneel', cat: 'Elektronica' },
    zak:     { n: 'Waterdichte zak', p: 22.00, img: 'waterdichte-zak', cat: 'Survival' },
    nooddeken: { n: 'Dubbelzijdig nooddeken', p: 2.50, img: 'nooddeken', cat: 'Survival', from: 1 },
    batterijen: { n: 'Batterijen AA of AAA', p: 5.00, img: 'batterijen', cat: 'Elektronica', from: 1 },
    zakmes:  { n: 'Zwitsers zakmes 12-in-1', p: 29.50, img: 'zakmes', cat: 'Survival' },
    survivalmes: { n: 'Survivalmes', p: 12.00, img: 'survival-mes', cat: 'Survival' },
    radio:   { n: 'Noodradio met batterijen', p: 15.95, img: 'radio', cat: 'Elektronica' },
    zaklamp: { n: 'Zaklamp met batterijen', p: 11.50, img: 'zaklamp', cat: 'Elektronica' },
    aanstekers: { n: 'Aanstekers & lucifers', p: 4.50, img: 'aanstekers', cat: 'Survival', from: 1 },
    powerbanksmall: { n: 'Powerbank 2.200 mAh met USB-kabel', p: 8.50, img: 'powerbank-small', cat: 'Elektronica', from: 1 }
  };
  const img = k => `img/${P[k].img}.webp`;
  const FREE = 49;

  /* ---------- Announcement rotator ---------- */
  const ann = $$('#announceTrack p'); let ai = 0;
  ann[0].classList.add('on');
  setInterval(() => {
    const cur = ann[ai]; cur.classList.remove('on'); cur.classList.add('out');
    setTimeout(() => cur.classList.remove('out'), 650);
    ai = (ai + 1) % ann.length; ann[ai].classList.add('on');
  }, 4200);

  /* ---------- Header ---------- */
  const header = $('#header');
  const onScroll = () => {
    header.classList.toggle('scrolled', scrollY > 10);
    const heroH = $('#hero').offsetHeight;
    const nearEnd = innerHeight + scrollY > document.body.scrollHeight - 700;
    $('#stickyBuy').classList.toggle('show', scrollY > heroH && !nearEnd && !drawer.classList.contains('on'));
  };
  addEventListener('scroll', onScroll, { passive: true });
  const menuBtn = $('#menuBtn'), nav = $('#nav');
  menuBtn.addEventListener('click', () => { nav.classList.toggle('open'); menuBtn.classList.toggle('x'); });
  $$('#nav a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menuBtn.classList.remove('x'); }));
  $$('.lang button').forEach(b => b.addEventListener('click', () => {
    $$('.lang button').forEach(x => x.classList.remove('on')); b.classList.add('on');
    if (b.textContent !== 'NL') toast(`${b.textContent}-versie komt in de Shopify-store (Shopify Markets)`);
  }));

  /* ---------- Same-day dispatch countdown (Brussels time, weekdays before 15:00) ---------- */
  const cutoffEl = $('#cutoff');
  const tick = () => {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Brussels' }));
    const day = now.getDay(), cut = new Date(now); cut.setHours(15, 0, 0, 0);
    const chip = cutoffEl.parentElement;
    if (day >= 1 && day <= 5 && now < cut) {
      const s = Math.floor((cut - now) / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60);
      chip.innerHTML = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg> Bestel binnen <b id="cutoff">${h}u ${String(m).padStart(2, '0')}m</b> · vandaag verzonden`;
    } else {
      chip.innerHTML = `<svg viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/></svg> <b>Nu bestellen</b> · volgende werkdag verzonden`;
    }
  };
  tick(); setInterval(tick, 30000);

  /* ---------- Cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('wv-cart') || '[]').filter(l => P[l.k]); } catch (e) {}
  const drawer = $('#drawer'), overlay = $('#overlay');
  const save = () => localStorage.setItem('wv-cart', JSON.stringify(cart));
  const count = () => cart.reduce((a, l) => a + l.q, 0);
  const sub = () => cart.reduce((a, l) => a + l.q * P[l.k].p, 0);

  function add(k, q = 1, open = true) {
    const l = cart.find(x => x.k === k);
    l ? l.q += q : cart.push({ k, q });
    save(); render();
    const c = $('#cartCount'); c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 350);
    if (open) openCart();
  }
  function openCart() {
    drawer.classList.add('on'); overlay.classList.add('on'); drawer.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden'; lenis && lenis.stop();
    $('#stickyBuy').classList.remove('show');
  }
  function closeCart() {
    drawer.classList.remove('on'); overlay.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = ''; lenis && lenis.start(); onScroll();
  }
  $('#cartBtn').addEventListener('click', openCart);
  $('#drClose').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  addEventListener('keydown', e => e.key === 'Escape' && closeCart());

  function render() {
    const n = count(), s = sub();
    $('#cartCount').textContent = n; $('#drCount').textContent = `(${n})`;
    const body = $('#drBody');
    if (!cart.length) {
      body.innerHTML = `<div class="empty"><svg viewBox="0 0 24 24" style="width:44px;height:44px;margin:auto;color:#c9c4b6"><path d="M5 7h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 7Z"/><path d="M9 7V6a3 3 0 0 1 6 0v1"/></svg><b>Je winkelwagen is nog leeg</b>De meeste klanten kiezen het PREMIUM pakket.<br><button class="btn btn-yellow" data-add="premium">PREMIUM toevoegen · €149</button></div>`;
    } else {
      body.innerHTML = cart.map(l => {
        const p = P[l.k];
        return `<div class="cline"><img src="${img(l.k)}" alt=""><div><h4>${p.n}</h4><small>${p.d || p.cat}</small><div class="qty"><button data-q="-1" data-k="${l.k}" aria-label="Minder">−</button><span>${l.q}</span><button data-q="1" data-k="${l.k}" aria-label="Meer">+</button></div></div><div class="line-r"><b>${eur(p.p * l.q)}</b>${p.c ? `<s>${eur(p.c * l.q)}</s>` : ''}<button class="rm" data-rm="${l.k}">Verwijder</button></div></div>`;
      }).join('');
      const saved = cart.reduce((a, l) => a + (P[l.k].c ? (P[l.k].c - P[l.k].p) * l.q : 0), 0);
      if (saved > 0) body.insertAdjacentHTML('beforeend', `<p class="micro" style="justify-content:center;margin:14px 0 4px;color:var(--ok);font-weight:600">🎉 Je bespaart ${eur(saved)} op deze bestelling</p>`);
    }
    // free shipping progress
    const pct = Math.min(100, s / FREE * 100), ship = $('.ship');
    $('#shipBar').style.width = pct + '%'; $('.ship-truck').style.left = Math.min(96, Math.max(4, pct)) + '%';
    ship.classList.toggle('done', s >= FREE);
    $('#shipMsg').innerHTML = !cart.length ? `Gratis verzending vanaf <b>€49</b> in België &amp; Nederland`
      : s >= FREE ? `<b>Top!</b> Je bestelling wordt <b>gratis verzonden</b> ✓` : `Nog <b>${eur(FREE - s)}</b> tot <b>gratis verzending</b>`;
    $('#drSub').textContent = eur(s);
    $('#drShip').textContent = !cart.length ? 'Berekend bij afrekenen' : s >= FREE ? 'Gratis' : '€5,95 (BE) · €6,95 (NL)';
    $('#checkout').disabled = !cart.length; $('#checkout').style.opacity = cart.length ? 1 : .5;
    renderUpsell(s);
  }

  function renderUpsell(s) {
    const has = k => cart.some(l => l.k === k);
    const pack = ['basis', 'plus', 'premium'].find(has);
    let list = [];
    if (pack === 'basis') list.push(['zak', 'Basis heeft geen opbergzak']);
    if (pack) list.push(['batterijen', 'Reserve voor radio & zaklamp'], ['nooddeken', 'Extra voor elk gezinslid']);
    if (pack && pack !== 'premium') list.push(['powerbank', '4× meer capaciteit']);
    if (pack) list.push(['basis', 'Tweede pakket voor in de auto']);
    if (!pack && cart.length && s < FREE) list.push(['radiosolar', 'Promo · bijna gratis verzending']);
    list.push(['radiosolar', 'Promo'], ['ehbo', '280 artikelen'], ['aanstekers', 'Vuur & warmte']);
    const seen = new Set();
    list = list.filter(([k]) => !seen.has(k) && seen.add(k) && !(has(k) && k !== 'basis' && k !== 'nooddeken' && k !== 'batterijen')).slice(0, 3);
    $('#drUpsell').style.display = cart.length ? '' : 'none';
    $('#upList').innerHTML = list.map(([k, why]) => `<div class="up"><img src="${img(k)}" alt=""><div><b>${P[k].n}</b><span><em>${P[k].from ? 'vanaf ' : ''}${eur(P[k].p)}</em>${why}</span></div><button data-up="${k}" aria-label="Toevoegen">+</button></div>`).join('');
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) {
      add(a.dataset.add);
      if (a.classList.contains('btn')) { const t = a.innerHTML; a.classList.add('added'); a.innerHTML = '✓ Toegevoegd'; setTimeout(() => { a.classList.remove('added'); a.innerHTML = t; }, 1600); }
      return;
    }
    const q = e.target.closest('[data-q]');
    if (q) { const l = cart.find(x => x.k === q.dataset.k); l.q += +q.dataset.q; if (l.q < 1) cart = cart.filter(x => x !== l); save(); render(); return; }
    const r = e.target.closest('[data-rm]');
    if (r) { cart = cart.filter(x => x.k !== r.dataset.rm); save(); render(); return; }
    const u = e.target.closest('[data-up]');
    if (u) { add(u.dataset.up, 1, false); toast(`${P[u.dataset.up].n} toegevoegd`); return; }
    const qa = e.target.closest('[data-qadd]');
    if (qa) { add(qa.dataset.qadd); qa.classList.add('added'); qa.innerHTML = '✓'; setTimeout(() => { qa.classList.remove('added'); qa.innerHTML = '+'; }, 1500); }
  });
  $('#checkout').addEventListener('click', () => toast('Demo: hier gaat de klant naar de Shopify checkout'));

  /* ---------- Loose products slider ---------- */
  const singles = ['radiosolar', 'ehbo', 'powerbank', 'zaklampsolar', 'zonnepaneel', 'zak', 'nooddeken', 'zakmes', 'radio', 'batterijen', 'survivalmes', 'aanstekers'];
  $('#slider').innerHTML = singles.map(k => {
    const p = P[k];
    return `<article class="prod"><div class="prod-img"><img src="${img(k)}" alt="${p.n}" loading="lazy">${p.promo ? '<span class="badge">Promo</span>' : ''}</div><div class="prod-b"><span class="prod-cat">${p.cat}</span><h3>${p.n}</h3><div class="prod-f"><span class="prod-p">${p.from ? '<small>vanaf</small>' : ''}${eur(p.p)}${p.c ? `<s>${eur(p.c)}</s>` : ''}</span><button class="qadd" data-qadd="${k}" aria-label="${p.n} toevoegen">+</button></div></div></article>`;
  }).join('');
  const slider = $('#slider');
  const step = () => slider.querySelector('.prod').offsetWidth + 18;
  $('#sNext').addEventListener('click', () => slider.scrollBy({ left: step() * 2, behavior: 'smooth' }));
  $('#sPrev').addEventListener('click', () => slider.scrollBy({ left: -step() * 2, behavior: 'smooth' }));

  /* ---------- Compare table ---------- */
  $('#compareToggle').addEventListener('click', function () {
    const c = $('#compare'), open = c.hidden; c.hidden = !open; this.setAttribute('aria-expanded', open);
    this.firstChild.textContent = open ? 'Verberg vergelijking ' : 'Vergelijk alle inhoud naast elkaar ';
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });

  /* ---------- Pack finder ---------- */
  const ans = {}; let qi = 0;
  const qs = $$('.q'), bar = $('#finderBar');
  const show = i => { qs.forEach(q => q.classList.remove('is-active')); qs[i].classList.add('is-active'); bar.style.width = (i / 3 * 100) + '%'; qi = i; };
  $$('.q .opts button').forEach(b => b.addEventListener('click', () => {
    ans[qi] = b.dataset.v;
    if (qi < 2) return show(qi + 1);
    let pick = ans[1];
    if (ans[0] === '4' && pick !== 'premium') pick = 'premium';
    const why = {
      basis: 'Alles wat je nodig hebt om 72 uur zelfredzaam te zijn, voor de scherpste prijs.',
      plus: 'Het luxe pakket: zaklamp met zonnepaneel en powerbank, waterdichte opbergzak en dubbel zoveel vuur.',
      premium: ans[0] === '4' ? 'Voor jouw gezin: 4 nooddekens en een extra grote powerbank (10.000 mAh) zodat iedereen beschermd en bereikbaar blijft.' : 'De beste toestellen: noodradio op zonne-energie, extra grote powerbank en 4 nooddekens.'
    }[pick];
    $('#resImg').src = img(pick); $('#resName').textContent = P[pick].n; $('#resWhy').textContent = why;
    $('#resPrice').innerHTML = `${eur(P[pick].p)}<s>${eur(P[pick].c)}</s>`;
    $('#resExtra').innerHTML = ans[2] === 'yes'
      ? `<div class="res-extra"><label><input type="checkbox" id="carBox" checked><img src="${img('basis')}" alt=""><span><b>+ BASIS voor in de auto</b> · ${eur(P.basis.p)}<br><small style="color:var(--mute)">Compact, past in de koffer</small></span></label></div>` : '';
    $('#resAdd').dataset.pick = pick;
    $('#resAdd').textContent = `In winkelwagen · ${eur(P[pick].p + (ans[2] === 'yes' ? P.basis.p : 0))}`;
    const cb = $('#carBox'); if (cb) cb.addEventListener('change', () => $('#resAdd').textContent = `In winkelwagen · ${eur(P[pick].p + (cb.checked ? P.basis.p : 0))}`);
    show(3); bar.style.width = '100%';
  }));
  $('#resAdd').addEventListener('click', function () {
    const cb = $('#carBox');
    if (cb && cb.checked) add('basis', 1, false);
    add(this.dataset.pick);
  });
  $('#resRestart').addEventListener('click', () => show(0));

  /* ---------- Lead form ---------- */
  $('#leadForm').addEventListener('submit', e => {
    e.preventDefault();
    e.target.innerHTML = `<p style="padding:14px 20px;font-weight:600;color:var(--ink)">✓ Check je mailbox! De checklist is onderweg.</p>`;
  });

  /* ---------- Toast ---------- */
  let tt;
  function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); }

  /* ---------- CRO notes ---------- */
  $$('[data-note]').forEach(s => {
    const [n, t, x] = s.dataset.note.split('|');
    s.insertAdjacentHTML('afterbegin', `<div class="note"><i>${n}</i><b>${t}</b>${x}</div>`);
  });
  $('#croToggle').addEventListener('click', function () {
    const on = document.body.classList.toggle('cro-on');
    this.classList.toggle('cro-on', on); this.setAttribute('aria-pressed', on);
    $('.cro-label', this).textContent = on ? 'Hide CRO notes' : 'Show CRO notes';
  });
  if (location.hash === '#notes') $('#croToggle').click();

  /* ---------- Hero torch + tilt ---------- */
  const hero = $('#hero'), card = $('#heroCard');
  if (!reduce && matchMedia('(pointer:fine)').matches) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', (e.clientX - r.left) + 'px'); hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
      const cr = card.getBoundingClientRect();
      const dx = (e.clientX - (cr.left + cr.width / 2)) / innerWidth, dy = (e.clientY - (cr.top + cr.height / 2)) / innerHeight;
      card.style.transform = `perspective(1000px) rotateY(${dx * 10}deg) rotateX(${-dy * 10}deg)`;
    });
    hero.addEventListener('pointerleave', () => card.style.transform = '');
    $$('.magnetic').forEach(m => {
      m.addEventListener('pointermove', e => { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
      m.addEventListener('pointerleave', () => m.style.transform = '');
    });
  }

  /* ---------- Smooth scroll + GSAP ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: .11 });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href'); if (id.length < 2) return;
      const el = $(id); if (!el) return; e.preventDefault(); lenis.scrollTo(el, { offset: -80 });
    }));
  }

  if (window.gsap && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) lenis.on('scroll', ScrollTrigger.update);
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero-title .line > span', { yPercent: 115, duration: 1.2, stagger: .1 })
      .from('.eyebrow', { y: 16, opacity: 0, duration: .8 }, 0)
      .from('.hero-sub, .hero-ctas, .hero-trust', { y: 24, opacity: 0, duration: 1, stagger: .08 }, .35)
      .from('.hero-visual', { y: 60, opacity: 0, scale: .94, duration: 1.4 }, .2)
      .from('.chip', { scale: .6, opacity: 0, duration: .8, stagger: .12, ease: 'back.out(2)' }, .9);
    gsap.to('.hero-visual', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });

    $$('.reveal').forEach((el, i) => gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
    $$('.sec-head').forEach(h => gsap.from(h.children, { y: 30, opacity: 0, duration: .9, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 85%' } }));
    gsap.from('.trust-item', { y: 20, opacity: 0, stagger: .08, duration: .8, scrollTrigger: { trigger: '.trust', start: 'top 90%' } });

    gsap.to('#tlFill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.tl', start: 'top 60%', end: 'bottom 60%', scrub: .5 } });
    $$('.tl-step').forEach(s => ScrollTrigger.create({ trigger: s, start: 'top 62%', onEnter: () => s.classList.add('lit'), onLeaveBack: () => s.classList.remove('lit') }));

    gsap.from('.paper', { rotate: 8, y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.lead', start: 'top 75%' } });
  } else {
    $$('.tl-step').forEach(s => s.classList.add('lit'));
  }

  /* marquee duplicate for seamless loop */
  const mq = $('#marquee'); mq.innerHTML += mq.innerHTML;
  $$('.rev', mq).slice(8).forEach(r => r.setAttribute('aria-hidden', 'true'));

  render(); onScroll();
})();
