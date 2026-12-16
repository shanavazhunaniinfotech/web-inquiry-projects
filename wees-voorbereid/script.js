(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const eur = n => '€' + n.toFixed(2).replace('.', ',');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer:fine)').matches;
  const isM = () => innerWidth <= 760;

  /* ---------- Catalogue: real products + prices from weesvoorbereid.be ---------- */
  const P = {
    basis:   { n: 'BASIS noodpakket', p: 105.50, c: 117.80, img: 'img/pack-basis.webp', d: '350+ stuks' },
    plus:    { n: 'PLUS noodpakket', p: 132.90, c: 156.00, img: 'img/pack-plus.webp', d: '410+ stuks' },
    premium: { n: 'PREMIUM noodpakket', p: 149.00, c: 178.50, img: 'img/pack-premium.webp', d: '410+ stuks · beste toestellen' },
    radiosolar: { n: 'Noodradio met zonnepaneel, powerbank & zaklamp', p: 29.75, c: 38.75, cut: 'radio-solar', cat: 'Elektronica', promo: 1, from: 1 },
    ehbo:    { n: 'EHBO-set, volledig (280 artikelen)', p: 28.00, cut: 'ehbo', cat: 'EHBO' },
    powerbank: { n: 'Powerbank 10.000 mAh met USB-kabel', p: 19.70, cut: 'powerbank', cat: 'Elektronica', from: 1 },
    zaklampsolar: { n: 'Zaklamp met powerbank en zonne-energie', p: 24.50, cut: 'zaklamp-solar', cat: 'Elektronica' },
    zonnepaneel: { n: 'Draagbaar zonnepaneel met lader', p: 20.80, cut: 'zonnepaneel', cat: 'Elektronica' },
    zak:     { n: 'Waterdichte zak', p: 22.00, cut: 'waterdichte-zak', cat: 'Survival' },
    nooddeken: { n: 'Dubbelzijdig nooddeken', p: 2.50, cut: 'nooddeken', cat: 'Survival', from: 1 },
    batterijen: { n: 'Batterijen AA of AAA', p: 5.00, cut: 'batterijen', cat: 'Elektronica', from: 1 },
    zakmes:  { n: 'Zwitsers zakmes 12-in-1', p: 29.50, cut: 'zakmes', cat: 'Survival' },
    survivalmes: { n: 'Survivalmes', p: 12.00, cut: 'survival-mes', cat: 'Survival' },
    radio:   { n: 'Noodradio met batterijen', p: 15.95, cut: 'radio', cat: 'Elektronica' },
    zaklamp: { n: 'Zaklamp met batterijen', p: 11.50, cut: 'zaklamp', cat: 'Elektronica' },
    aanstekers: { n: 'Aanstekers & lucifers', p: 4.50, cut: 'aanstekers', cat: 'Survival', from: 1 },
    powerbanksmall: { n: 'Powerbank 2.200 mAh met USB-kabel', p: 8.50, cut: 'powerbank-small', cat: 'Elektronica', from: 1 }
  };
  const pic = k => P[k].img || `img/cut/${P[k].cut}.webp`;
  const FREE = 49;
  let lenis = null;

  /* ---------- Loader ---------- */
  const loader = $('#loader');
  function finishLoad() { loader.classList.add('gone'); document.body.classList.remove('is-loading'); sessionStorage.setItem('wv-seen', 1); intro(); }
  if (sessionStorage.getItem('wv-seen') || reduce) {
    loader.style.display = 'none'; document.body.classList.remove('is-loading');
    requestAnimationFrame(() => intro());
  } else {
    const t0 = performance.now(), dur = 950;
    const step = t => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      $('#loadFill').style.width = (e * 100) + '%'; $('#loadN').textContent = Math.round(e * 100);
      p < 1 ? requestAnimationFrame(step) : setTimeout(finishLoad, 120);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Announcement ---------- */
  const ann = $$('#announceTrack p'); let ai = 0; ann[0].classList.add('on');
  setInterval(() => { const c = ann[ai]; c.classList.replace('on', 'out'); setTimeout(() => c.classList.remove('out'), 700); ai = (ai + 1) % ann.length; ann[ai].classList.add('on'); }, 4200);

  /* ---------- Header / nav ---------- */
  const header = $('#header'), sticky = $('#sticky'), drawer = $('#drawer');
  function onScroll() {
    header.classList.toggle('stuck', scrollY > 30);
    const heroEnd = $('#hero').offsetHeight;
    const nearEnd = innerHeight + scrollY > document.body.scrollHeight - 900;
    sticky.classList.toggle('show', scrollY > heroEnd && !nearEnd && !drawer.classList.contains('on'));
  }
  addEventListener('scroll', onScroll, { passive: true });
  $('#burger').addEventListener('click', () => { $('#nav').classList.toggle('open'); $('#burger').classList.toggle('x'); });
  $$('#nav a').forEach(a => a.addEventListener('click', () => { $('#nav').classList.remove('open'); $('#burger').classList.remove('x'); }));
  $$('.lang button').forEach(b => b.addEventListener('click', () => {
    $$('.lang button').forEach(x => x.classList.remove('on')); b.classList.add('on');
    if (b.textContent !== 'NL') toast(`De ${b.textContent}-versie komt in de Shopify-store`);
  }));

  /* ---------- Custom cursor ---------- */
  const cur = $('#cursor');
  if (fine && !reduce) {
    let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
    addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; });
    (function loop() { cx += (tx - cx) * .22; cy += (ty - cy) * .22; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
    document.addEventListener('pointerover', e => cur.classList.toggle('hov', !!e.target.closest('[data-hover],a,button,summary,label')));
  }

  /* ---------- HERO torch ---------- */
  const hero = $('#hero'), figs = $$('.hp', hero);
  let mx = innerWidth * .5, my = innerHeight * .42, tmx = mx, tmy = my, auto = !fine, t = 0;
  if (fine) {
    hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); tmx = e.clientX - r.left; tmy = e.clientY - r.top; auto = false; $('#hint').style.opacity = 0; });
    hero.addEventListener('pointerenter', () => cur.classList.add('in-hero'));
    hero.addEventListener('pointerleave', () => cur.classList.remove('in-hero'));
  } else {
    hero.addEventListener('touchmove', e => { const r = hero.getBoundingClientRect(); tmx = e.touches[0].clientX - r.left; tmy = e.touches[0].clientY - r.top; auto = false; clearTimeout(hero._t); hero._t = setTimeout(() => auto = true, 2500); }, { passive: true });
  }
  let centers = [];
  function measure() { const hr = hero.getBoundingClientRect(); centers = figs.map(f => { const r = f.getBoundingClientRect(); return [r.left - hr.left + r.width / 2, r.top - hr.top + r.height / 2]; }); }
  addEventListener('resize', measure); setTimeout(measure, 400);
  (function torch() {
    const W = hero.offsetWidth, H = hero.offsetHeight;
    if (scrollY < H + 200) {
      if (auto) { t += reduce ? 0 : .006; tmx = W * (.5 + .4 * Math.sin(t * 1.3)); tmy = H * (.45 + .3 * Math.sin(t * 2.1 + 1)); }
      mx += (tmx - mx) * .12; my += (tmy - my) * .12;
      const rad = Math.max(200, Math.min(340, W * .22));
      hero.style.setProperty('--mx', mx + 'px'); hero.style.setProperty('--my', my + 'px'); hero.style.setProperty('--rad', rad + 'px');
      figs.forEach((f, i) => {
        const c = centers[i]; if (!c) return;
        const d = Math.hypot(c[0] - mx, c[1] - my), lit = Math.max(0, Math.min(1, 1.35 - d / rad));
        f.style.setProperty('--lit', lit.toFixed(2));
        const dep = +f.dataset.d;
        f.style.translate = `${(mx / W - .5) * -24 * dep}px ${(my / H - .5) * -24 * dep}px`;
      });
    }
    requestAnimationFrame(torch);
  })();

  if (fine && !reduce) $$('.magnetic').forEach(m => {
    m.addEventListener('pointermove', e => { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
    m.addEventListener('pointerleave', () => m.style.transform = '');
  });

  /* ---------- Dispatch countdown (Brussels time) ---------- */
  function cut() {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Brussels' }));
    const c = new Date(now); c.setHours(15, 0, 0, 0);
    const open = now.getDay() >= 1 && now.getDay() <= 5 && now < c;
    const s = Math.max(0, Math.floor((c - now) / 1000));
    return { open, h: Math.floor(s / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
  }
  function tick() {
    const k = cut(), pad = n => String(n).padStart(2, '0');
    $('#cutoff').innerHTML = k.open ? `Bestel binnen <b>${k.h}u ${pad(k.m)}m</b> · vandaag verzonden` : `Nu besteld = <b>volgende werkdag</b> verzonden`;
    $('#cutoff2').textContent = k.open ? `Vandaag verzonden (nog ${k.h}u ${pad(k.m)}m)` : 'Volgende werkdag verzonden';
    $('#bClock').textContent = k.open ? `${pad(k.h)}:${pad(k.m)}:${pad(k.s)}` : 'Morgen';
    $('#bClockTxt').textContent = k.open ? 'Nog zo lang om te bestellen voor verzending vandaag (voor 15:00)' : 'Besteld voor 15:00 op een werkdag = dezelfde dag verzonden';
  }
  tick(); setInterval(tick, 1000);

  /* ---------- Cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('wv-cart2') || '[]').filter(l => P[l.k]); } catch (e) {}
  const overlay = $('#overlay');
  const save = () => localStorage.setItem('wv-cart2', JSON.stringify(cart));
  const count = () => cart.reduce((a, l) => a + l.q, 0);
  const sub = () => cart.reduce((a, l) => a + l.q * P[l.k].p, 0);
  function add(k, q = 1, open = true) {
    const l = cart.find(x => x.k === k); l ? l.q += q : cart.push({ k, q });
    save(); render();
    const c = $('#cartCount'); c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 400);
    if (open) openCart();
  }
  function openCart() { drawer.classList.add('on'); overlay.classList.add('on'); drawer.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); document.documentElement.style.overflow = 'hidden'; sticky.classList.remove('show'); }
  function closeCart() { drawer.classList.remove('on'); overlay.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); document.documentElement.style.overflow = ''; onScroll(); }
  $('#cartBtn').addEventListener('click', openCart); $('#drClose').addEventListener('click', closeCart); overlay.addEventListener('click', closeCart);
  addEventListener('keydown', e => e.key === 'Escape' && closeCart());

  function render() {
    const n = count(), s = sub();
    $('#cartCount').textContent = n; $('#drCount').textContent = n;
    const body = $('#drBody');
    if (!cart.length) {
      body.innerHTML = `<div class="empty"><b>Nog niets in je winkelwagen</b>De meeste gezinnen kiezen PREMIUM.<br><button class="btn btn-y" data-add="premium">PREMIUM toevoegen · €149</button></div>`;
    } else {
      body.innerHTML = cart.map(l => { const p = P[l.k];
        return `<div class="cl"><div class="cl-img ${p.cut ? 'cut' : ''}"><img src="${pic(l.k)}" alt=""></div><div><h4>${p.n}</h4><small>${p.d || p.cat}</small><br><div class="qty"><button data-q="-1" data-k="${l.k}" aria-label="Minder">−</button><span>${l.q}</span><button data-q="1" data-k="${l.k}" aria-label="Meer">+</button></div></div><div class="cl-r"><b>${eur(p.p * l.q)}</b>${p.c ? `<s>${eur(p.c * l.q)}</s>` : ''}<button class="rm" data-rm="${l.k}">Verwijder</button></div></div>`; }).join('');
      const sv = cart.reduce((a, l) => a + (P[l.k].c ? (P[l.k].c - P[l.k].p) * l.q : 0), 0);
      if (sv > 0) body.insertAdjacentHTML('beforeend', `<p class="saved">Je bespaart ${eur(sv)} op deze bestelling</p>`);
    }
    const ship = $('.ship');
    $('#shipBar').style.width = Math.min(100, s / FREE * 100) + '%';
    ship.classList.toggle('done', s >= FREE);
    $('#shipMsg').innerHTML = !cart.length ? 'Gratis verzending vanaf <b>€49</b> in BE &amp; NL'
      : s >= FREE ? '✓ Je bestelling wordt <b>gratis verzonden</b>' : `Nog <b>${eur(FREE - s)}</b> tot gratis verzending`;
    $('#drSub').textContent = eur(s);
    $('#drShip').textContent = !cart.length ? 'Berekend bij afrekenen' : s >= FREE ? 'Gratis' : '€5,95 (BE) · €6,95 (NL)';
    $('#checkout').style.opacity = cart.length ? 1 : .5;
    upsell(s);
  }
  function upsell(s) {
    const has = k => cart.some(l => l.k === k), pk = ['premium', 'plus', 'basis'].find(has);
    let L = [];
    if (pk === 'basis') L.push(['zak', 'BASIS heeft geen opbergzak']);
    if (pk) L.push(['batterijen', 'Reserve voor radio & zaklamp'], ['nooddeken', 'Eén extra per gezinslid']);
    if (pk && pk !== 'premium') L.push(['powerbank', '4× meer capaciteit']);
    if (pk) L.push(['basis', 'Tweede pakket voor in de auto']);
    if (!pk && s < FREE) L.push(['radiosolar', 'Promo']);
    L.push(['radiosolar', 'Promo'], ['ehbo', '280 artikelen'], ['aanstekers', 'Vuur & warmte']);
    const u = new Set();
    L = L.filter(([k]) => !u.has(k) && u.add(k) && (!has(k) || ['basis', 'nooddeken', 'batterijen'].includes(k))).slice(0, 3);
    $('#drUp').style.display = cart.length ? '' : 'none';
    $('#upList').innerHTML = L.map(([k, w]) => `<div class="up"><div class="up-i ${P[k].cut ? '' : 'ph'}"><img src="${pic(k)}" alt=""></div><div class="t"><b>${P[k].n}</b><span><em>${P[k].from ? 'vanaf ' : ''}${eur(P[k].p)}</em>${w}</span></div><button data-up="${k}">+ Voeg toe</button></div>`).join('');
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) { add(a.dataset.add); flash(a); return; }
    const q = e.target.closest('[data-q][data-k]');
    if (q) { const l = cart.find(x => x.k === q.dataset.k); l.q += +q.dataset.q; if (l.q < 1) cart = cart.filter(x => x !== l); save(); render(); return; }
    const r = e.target.closest('[data-rm]');
    if (r) { cart = cart.filter(x => x.k !== r.dataset.rm); save(); render(); return; }
    const u = e.target.closest('[data-up]');
    if (u) { add(u.dataset.up, 1, false); toast(`${P[u.dataset.up].n} toegevoegd`); return; }
    const qa = e.target.closest('[data-qadd]');
    if (qa) { add(qa.dataset.qadd); qa.classList.add('added'); qa.textContent = '✓ Toegevoegd'; setTimeout(() => { qa.classList.remove('added'); qa.textContent = '+ Voeg toe'; }, 1500); }
  });
  function flash(b) { if (!b.classList.contains('btn')) return; const t = b.innerHTML; b.classList.add('added'); b.innerHTML = '✓ Toegevoegd'; setTimeout(() => { b.classList.remove('added'); b.innerHTML = t; }, 1500); }
  $('#checkout').addEventListener('click', () => toast('Demo: hier gaat de klant naar de Shopify checkout'));

  /* ---------- Pack configurator ---------- */
  const CONTENT = {
    basis:   [['Noodradio + reservebatterijen'], ['Zaklamp + reservebatterijen'], ['2 dubbelzijdige nooddekens'], ['EHBO-set (280-delig)'], ['Zonnepaneel met lader'], ['2 aanstekers + 60 lucifers'], ['Survivalmes'], ['Powerbank 2.200 mAh'], ['Waterdichte opbergzak', 'x']],
    plus:    [['Noodradio + reservebatterijen'], ['Zaklamp met zonnepaneel + powerbank', 'u'], ['2 dubbelzijdige nooddekens'], ['EHBO-set (280-delig)'], ['Zonnepaneel met lader'], ['4 aanstekers + 120 lucifers', 'u'], ['Survivalmes'], ['Powerbank 2.200 mAh'], ['Waterdichte opbergzak', 'u']],
    premium: [['Noodradio met zonnepaneel + USB-lader', 'u'], ['Zaklamp met zonnepaneel + powerbank'], ['4 dubbelzijdige nooddekens', 'u'], ['EHBO-set (280-delig)'], ['Zonnepaneel met lader'], ['4 aanstekers + 120 lucifers'], ['Survivalmes'], ['Powerbank 10.000 mAh (4×)', 'u'], ['Waterdichte opbergzak']]
  };
  const THUMBS = {
    basis: [['radio', 'Noodradio'], ['zaklamp', 'Zaklamp'], ['ehbo', 'EHBO 280'], ['zonnepaneel', 'Zonnepaneel']],
    plus: [['zaklamp-solar', 'Lamp + zonnepaneel'], ['waterdichte-zak', 'Opbergzak'], ['aanstekers', '2× vuur'], ['ehbo', 'EHBO 280']],
    premium: [['radio-solar', 'Radio op zonlicht'], ['powerbank', '10.000 mAh'], ['nooddeken', '4 nooddekens'], ['waterdichte-zak', 'Opbergzak']]
  };
  const BADGE = { basis: 'Beste prijs', plus: 'Beste balans', premium: '★ Meest gekozen' };
  let pack = 'premium', qty = 1;
  function setPack(k, first) {
    pack = k;
    $$('.op').forEach(o => { const on = o.dataset.pack === k; o.classList.toggle('on', on); o.setAttribute('aria-checked', on); });
    const img = $('#cfgImg');
    if (first) img.src = P[k].img; else { img.style.opacity = 0; setTimeout(() => { img.src = P[k].img; img.alt = P[k].n; img.style.opacity = 1; }, 250); }
    $('#cfgBadge').textContent = BADGE[k];
    $('#cfgName').textContent = P[k].n;
    $('#cfgSave').textContent = `Je bespaart ${eur(P[k].c - P[k].p)}`;
    $('#cfgList').innerHTML = CONTENT[k].map(([tx, c], i) => `<li class="${c || ''}" style="animation-delay:${i * 35}ms">${tx}</li>`).join('');
    $('#cfgThumbs').innerHTML = THUMBS[k].map(([f, tx], i) => `<span style="animation-delay:${i * 60}ms"><img src="img/cut/${f}.webp" alt="">${tx}</span>`).join('');
    price();
  }
  function price() { $('#buyP').textContent = eur(P[pack].p * qty + ($('#bump').checked ? 5 : 0)); $('#qN').textContent = qty; }
  $$('.op').forEach(o => o.addEventListener('click', () => setPack(o.dataset.pack)));
  $('#bump').addEventListener('change', price);
  $('#qMinus').addEventListener('click', () => { qty = Math.max(1, qty - 1); price(); });
  $('#qPlus').addEventListener('click', () => { qty++; price(); });
  $('#buyBtn').addEventListener('click', function () { if ($('#bump').checked) add('batterijen', 1, false); add(pack, qty); flash(this); });
  setPack('premium', true);
  $('#cmpBtn').addEventListener('click', function () {
    const c = $('#compare'); c.hidden = !c.hidden; this.textContent = c.hidden ? 'Vergelijk alle pakketten naast elkaar →' : 'Verberg vergelijking ↑';
    window.ScrollTrigger && ScrollTrigger.refresh();
    if (!c.hidden) lenis ? lenis.scrollTo(c, { offset: -100 }) : c.scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- Finder ---------- */
  const ans = {}, qs = $$('.q'), steps = $$('#fSteps span'); let qi = 0;
  const show = i => { qs.forEach(q => q.classList.remove('on')); qs[i].classList.add('on'); steps.forEach((s, j) => s.classList.toggle('on', j <= Math.min(i, 2))); qi = i; };
  $$('.q-opts button').forEach(b => b.addEventListener('click', () => {
    ans[qi] = b.dataset.v;
    if (qi < 2) return show(qi + 1);
    let k = ans[1]; if (ans[0] === '4') k = 'premium';
    const why = { basis: 'Alles om 72 uur zelfredzaam te zijn, voor de scherpste prijs.', plus: 'Het luxe pakket: lamp met zonnepaneel en powerbank, waterdichte opbergzak en dubbel zoveel vuur.', premium: ans[0] === '4' ? 'Voor jouw gezin: 4 nooddekens en een extra grote powerbank, zodat iedereen warm en bereikbaar blijft.' : 'De beste toestellen: noodradio op zonlicht, extra grote powerbank en 4 nooddekens.' }[k];
    $('#resImg').src = P[k].img; $('#resName').textContent = P[k].n; $('#resWhy').textContent = why;
    $('#resPrice').innerHTML = `${eur(P[k].p)}<s>${eur(P[k].c)}</s>`;
    $('#resExtra').innerHTML = ans[2] === 'yes' ? `<label class="res-x"><input type="checkbox" id="carBox" checked><img src="${P.basis.img}" alt=""><span><b>+ BASIS voor in de auto</b> · ${eur(P.basis.p)}<br><small>Compact, past in de koffer</small></span></label>` : '';
    const upd = () => $('#resAdd').textContent = `In winkelwagen · ${eur(P[k].p + ($('#carBox') && $('#carBox').checked ? P.basis.p : 0))}`;
    $('#resAdd').dataset.k = k; upd(); $('#carBox') && $('#carBox').addEventListener('change', upd);
    show(3);
  }));
  $('#resAdd').addEventListener('click', function () { const cb = $('#carBox'); if (cb && cb.checked) add('basis', 1, false); add(this.dataset.k); });
  $('#resAgain').addEventListener('click', () => show(0));

  /* ---------- Singles grid ---------- */
  const singles = ['radiosolar', 'ehbo', 'powerbank', 'zaklampsolar', 'zonnepaneel', 'zak', 'nooddeken', 'zakmes', 'radio', 'batterijen', 'survivalmes', 'aanstekers'];
  $('#gridP').innerHTML = singles.map(k => { const p = P[k];
    return `<article class="pc" data-cat="${p.cat}"><div class="pc-img">${p.promo ? '<span class="pc-tag">Promo</span>' : ''}<img src="${pic(k)}" alt="${p.n}" loading="lazy"></div><div class="pc-b"><span class="pc-cat">${p.cat}</span><h3>${p.n}</h3><div class="pc-f"><span class="pc-p">${p.from ? '<small>vanaf</small>' : ''}${eur(p.p)}${p.c ? `<s>${eur(p.c)}</s>` : ''}</span><button class="qadd" data-qadd="${k}" data-hover>+ Voeg toe</button></div></div></article>`; }).join('');
  $$('#chips button').forEach(b => b.addEventListener('click', () => {
    $$('#chips button').forEach(x => x.classList.remove('on')); b.classList.add('on');
    $$('.pc').forEach(c => c.classList.toggle('hidden', b.dataset.f !== 'all' && c.dataset.cat !== b.dataset.f));
    window.ScrollTrigger && ScrollTrigger.refresh();
  }));

  /* ---------- Bento spotlight ---------- */
  $$('.b').forEach(b => b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.setProperty('--bx', e.clientX - r.left + 'px'); b.style.setProperty('--by', e.clientY - r.top + 'px'); }));

  /* ---------- Reviews ---------- */
  const slides = $$('.rv-s'); let ri = 0, rt;
  slides.forEach(s => { const bq = $('blockquote', s); bq.innerHTML = bq.textContent.split(' ').map(w => `<span class="w"><span>${w}</span></span>`).join(' '); });
  $('#rvDots').innerHTML = slides.map((_, i) => `<button aria-label="Review ${i + 1}"><i></i></button>`).join('');
  const dots = $$('#rvDots button');
  function go(i) {
    slides[ri].classList.remove('on'); ri = (i + slides.length) % slides.length; slides[ri].classList.add('on');
    dots.forEach((d, j) => { d.classList.toggle('on', j === ri); d.classList.toggle('done', j < ri); const ii = $('i', d); ii.style.animation = 'none'; void ii.offsetHeight; ii.style.animation = ''; });
    if (window.gsap && !reduce) { gsap.fromTo($$('.w>span', slides[ri]), { yPercent: 110 }, { yPercent: 0, duration: .9, stagger: .025, ease: 'expo.out' }); gsap.fromTo($('figcaption', slides[ri]), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .6, delay: .3 }); }
    clearTimeout(rt); rt = setTimeout(() => go(ri + 1), 6000);
  }
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  $('#rvPrev').addEventListener('click', () => go(ri - 1)); $('#rvNext').addEventListener('click', () => go(ri + 1));
  go(0);

  /* ---------- Lead form ---------- */
  $('#leadForm').addEventListener('submit', e => { e.preventDefault(); e.target.outerHTML = `<p class="lead-form" style="padding:18px 24px;font-weight:600">✓ Check je mailbox! De checklist is onderweg.</p>`; });

  /* ---------- Toast ---------- */
  let tt; function toast(m) { const tEl = $('#toast'); tEl.textContent = m; tEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => tEl.classList.remove('on'), 2600); }

  /* ---------- CRO notes ---------- */
  $$('[data-note]').forEach(s => { const [n, ti, x] = s.dataset.note.split('|'); s.insertAdjacentHTML('afterbegin', `<div class="note"><i>${n}</i><b>${ti}</b>${x}</div>`); });
  $('#croToggle').addEventListener('click', function () {
    const on = document.body.classList.toggle('cro-on'); this.classList.toggle('on', on); this.setAttribute('aria-pressed', on);
    $('.cro-label', this).textContent = on ? 'Hide CRO notes' : 'Show CRO notes';
  });
  if (location.hash === '#notes') $('#croToggle').click();

  /* ---------- Smooth scroll ---------- */
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: .1 });
    const raf = tm => { lenis.raf(tm); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); if (id.length < 2) return; const el = $(id); if (!el) return; e.preventDefault(); lenis.scrollTo(el, { offset: -20 }); }));
  }

  /* ---------- Intro (after loader) ---------- */
  let introDone = false;
  function intro() {
    if (introDone) return; introDone = true;
    if (!window.gsap || reduce) { measure(); return; }
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: measure });
    tl.from('.h1 .ln>span', { yPercent: 115, duration: 1.4, stagger: .12 })
      .from('.eyebrow', { opacity: 0, y: 14, duration: 1 }, .1)
      .from('.hero-sub,.hero-cta', { opacity: 0, y: 24, duration: 1.1, stagger: .1 }, .45)
      .from('.hero-foot .hf-item', { opacity: 0, y: 20, duration: .9, stagger: .08 }, .7)
      .from('.hp img', { opacity: 0, duration: 1.6, stagger: .08, ease: 'power2.out' }, .2)
      .from('.header-pill', { opacity: 0, duration: 1 }, .3);
  }

  /* ---------- Kit fill ---------- */
  const kitN = $('#kitN'), kitNow = $('#kitNow'), kitEnd = $('#kitEnd'), slots = $$('.slot');
  function fillKit(n) {
    slots.forEach((s, i) => {
      const want = i < n; if (want === s.classList.contains('in')) return;
      s.classList.toggle('in', want);
      const img = $('img', s);
      if (window.gsap && !reduce) gsap.to(img, want ? { scale: 1, opacity: 1, y: 0, rotate: 0, duration: .8, ease: 'back.out(1.6)', overwrite: true } : { scale: .3, opacity: 0, y: -120, rotate: (i % 2 ? 1 : -1) * 25, duration: .4, ease: 'power2.in', overwrite: true });
      else img.style.opacity = want ? 1 : 0;
    });
    const last = slots[n - 1], to = last ? +last.dataset.c : 0;
    if (window.gsap && !reduce) gsap.to(kitN, { textContent: to, duration: .6, snap: { textContent: 1 }, ease: 'power2.out', overwrite: true }); else kitN.textContent = to;
    kitNow.innerHTML = last ? `+ <b>${last.dataset.l}</b>` : 'Scroll om het PREMIUM pakket te vullen';
    kitEnd.classList.toggle('on', n >= slots.length);
  }

  /* ---------- GSAP scroll ---------- */
  if (window.gsap && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) lenis.on('scroll', ScrollTrigger.update);
    gsap.set($$('.slot img'), { scale: .3, opacity: 0, y: -120 });
    let lastN = -1;
    ScrollTrigger.create({
      trigger: '#kitPin', start: 'top top', end: () => '+=' + (isM() ? 1300 : 1800), pin: true, anticipatePin: 1,
      onUpdate: self => { const n = Math.min(9, Math.floor(self.progress * 10.2)); if (n !== lastN) { lastN = n; fillKit(n); } }
    });

    const mm = gsap.matchMedia();
    mm.add('(min-width: 761px)', () => {
      const track = $('#hoursTrack'), sec = $('.hours');
      const dist = () => track.scrollWidth - innerWidth;
      const night = gsap.utils.interpolate('#0A0A0A', '#2a2208'), dawn = gsap.utils.interpolate('#2a2208', '#FFC315');
      gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: '#hoursPin', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .6, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: self => {
            const p = self.progress;
            sec.style.background = p < .62 ? night(p / .62) : p < .86 ? dawn((p - .62) / .24) : '#FFC315';
            sec.classList.toggle('dawn', p > .8);
            $('#hoursBar').style.width = p * 100 + '%';
          }
        }
      });
      return () => { sec.style.background = ''; sec.classList.remove('dawn'); };
    });

    $$('.sec-head, .rv-top, .f-intro, .faq-grid > div:first-child, .lead-grid > div:last-child').forEach(h => gsap.from(h.children, { y: 40, opacity: 0, duration: 1.1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%' } }));
    gsap.from('.t-i', { y: 20, opacity: 0, stagger: .08, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: '.trust', start: 'top 92%' } });
    gsap.from('.cfg-img', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.cfg', start: 'top 80%' } });
    gsap.from('.op, .cfg-info, .bump, .buy', { y: 40, opacity: 0, duration: 1, stagger: .07, ease: 'expo.out', scrollTrigger: { trigger: '.cfg', start: 'top 80%' } });
    gsap.from('.f-card', { y: 60, rotate: 2, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.finder', start: 'top 75%' } });
    gsap.from('.b', { y: 50, opacity: 0, duration: 1, stagger: .07, ease: 'expo.out', scrollTrigger: { trigger: '.bento', start: 'top 82%' } });
    $$('[data-count]').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.fromTo(el, { textContent: 0 }, { textContent: +el.dataset.count, duration: 1.6, snap: { textContent: 1 }, ease: 'power2.out' }) }));
    ScrollTrigger.batch('.pc', { start: 'top 92%', onEnter: els => gsap.from(els, { y: 50, opacity: 0, duration: 1, stagger: .06, ease: 'expo.out' }) });
    gsap.fromTo('.paper', { rotate: 6, y: 80 }, { rotate: -6, y: 0, ease: 'none', scrollTrigger: { trigger: '.lead', start: 'top bottom', end: 'center center', scrub: true } });
    gsap.from('.final-h span', { yPercent: 40, opacity: 0, duration: 1.2, stagger: .12, ease: 'expo.out', scrollTrigger: { trigger: '.final', start: 'top 75%' } });
    gsap.from('.mega span', { yPercent: 60, duration: 1.4, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '.mega', start: 'top 98%' } });
    addEventListener('load', () => ScrollTrigger.refresh());
  } else {
    fillKit(9);
    $$('[data-count]').forEach(el => el.textContent = el.dataset.count);
  }

  render(); onScroll();
})();
