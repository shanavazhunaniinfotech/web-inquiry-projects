(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const eur = n => '€' + n.toFixed(2).replace('.', ',');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer:fine)').matches;
  const isM = () => innerWidth <= 760;
  const I = '../img/';

  /* ---------- Catalogue: real products + prices from weesvoorbereid.be ---------- */
  const P = {
    basis:   { n: 'BASIS noodpakket', p: 105.50, c: 117.80, img: 'pack-basis', d: '350+ stuks' },
    plus:    { n: 'PLUS noodpakket', p: 132.90, c: 156.00, img: 'pack-plus', d: '410+ stuks' },
    premium: { n: 'PREMIUM noodpakket', p: 149.00, c: 178.50, img: 'pack-premium', d: '410+ stuks · beste toestellen' },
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
  const pic = k => P[k].img ? `${I}${P[k].img}.webp` : `${I}cut/${P[k].cut}.webp`;
  const FREE = 49;
  let lenis = null;

  /* ---------- Announcement ---------- */
  const ann = $$('#announceTrack p'); let ai = 0; ann[0].classList.add('on');
  setInterval(() => { const c = ann[ai]; c.classList.replace('on', 'out'); setTimeout(() => c.classList.remove('out'), 700); ai = (ai + 1) % ann.length; ann[ai].classList.add('on'); }, 4200);

  /* ---------- Header / nav ---------- */
  const header = $('#header'), sticky = $('#sticky'), drawer = $('#drawer');
  function onScroll() {
    header.classList.toggle('stuck', scrollY > 40);
    const heroEnd = $('#hero').offsetTop + $('#hero').offsetHeight;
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

  /* ---------- Hero: product parallax ---------- */
  const vis = $('#heroVis'), fls = $$('.fl', vis);
  if (fine && !reduce) {
    let tx = 0, ty = 0, x = 0, y = 0;
    vis.addEventListener('pointermove', e => { const r = vis.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - .5; ty = (e.clientY - r.top) / r.height - .5; });
    vis.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
    (function loop() {
      x += (tx - x) * .08; y += (ty - y) * .08;
      fls.forEach(f => { const d = +f.dataset.d; f.style.translate = `${x * -22 * d}px ${y * -22 * d}px`; });
      requestAnimationFrame(loop);
    })();
    $$('.magnetic').forEach(m => {
      m.addEventListener('pointermove', e => { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
      m.addEventListener('pointerleave', () => m.style.transform = '');
    });
  }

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
      body.innerHTML = `<div class="empty"><b>Nog niets in je winkelwagen</b>De meeste gezinnen kiezen PREMIUM.<br><button class="btn btn-ink" data-add="premium">PREMIUM toevoegen · €149</button></div>`;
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
    if (pk) L.push(['basis', 'Tweede pakket voor de auto']);
    if (!pk && s < FREE) L.push(['radiosolar', 'Promo']);
    L.push(['radiosolar', 'Promo'], ['ehbo', '280 artikelen'], ['aanstekers', 'Vuur & warmte']);
    const u = new Set();
    L = L.filter(([k]) => !u.has(k) && u.add(k) && (!has(k) || ['basis', 'nooddeken', 'batterijen'].includes(k))).slice(0, 3);
    $('#drUp').style.display = cart.length ? '' : 'none';
    $('#upList').innerHTML = L.map(([k, w]) => `<div class="up"><div class="up-i ${P[k].cut ? '' : 'ph'}"><img src="${pic(k)}" alt=""></div><div class="t"><b>${P[k].n}</b><em>${P[k].from ? 'v.a. ' : ''}${eur(P[k].p)}</em><span>${w}</span></div><button data-up="${k}">+ Voeg toe</button></div>`).join('');
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) { add(a.dataset.add); flash(a); return; }
    const q = e.target.closest('[data-q][data-k]');
    if (q) { const l = cart.find(x => x.k === q.dataset.k); if (!l) return; l.q += +q.dataset.q; if (l.q < 1) cart = cart.filter(x => x !== l); save(); render(); return; }
    const r = e.target.closest('[data-rm]');
    if (r) { cart = cart.filter(x => x.k !== r.dataset.rm); save(); render(); return; }
    const u = e.target.closest('[data-up]');
    if (u) { add(u.dataset.up, 1, false); toast(`${P[u.dataset.up].n} toegevoegd`); return; }
    const pk = e.target.closest('[data-pk]');
    if (pk) { if ($('#bump').checked) add('batterijen', 1, false); add(pk.dataset.pk); flash(pk); return; }
    const qa = e.target.closest('[data-qadd]');
    if (qa) { add(qa.dataset.qadd); qa.classList.add('added'); setTimeout(() => qa.classList.remove('added'), 1500); }
  });
  function flash(b) { if (!b.classList.contains('btn')) return; const t = b.innerHTML; b.classList.add('added'); b.innerHTML = '✓ Toegevoegd'; setTimeout(() => { b.classList.remove('added'); b.innerHTML = t; }, 1500); }
  $('#checkout').addEventListener('click', () => toast('Demo: hier gaat de klant naar de Shopify checkout'));

  /* ---------- Compare ---------- */
  $('#cmpBtn').addEventListener('click', function () {
    const c = $('#compare'); c.hidden = !c.hidden; this.classList.toggle('open', !c.hidden);
    this.firstChild.textContent = c.hidden ? 'Vergelijk alle details ' : 'Verberg vergelijking ';
    window.ScrollTrigger && ScrollTrigger.refresh();
    if (!c.hidden) lenis ? lenis.scrollTo(c, { offset: -120 }) : c.scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- Finder ---------- */
  const ans = {}, qs = $$('.q'); let qi = 0;
  const show = i => {
    qs.forEach(q => q.classList.remove('on')); qs[i].classList.add('on'); qi = i;
    $('#fBar').style.width = Math.min(100, (i + 1) / 3 * 100) + '%';
    $('#fStep').textContent = i < 3 ? `Vraag ${i + 1} van 3` : 'Klaar! Dit raden we aan';
  };
  $$('.q-opts button').forEach(b => b.addEventListener('click', () => {
    ans[qi] = b.dataset.v;
    if (qi < 2) return show(qi + 1);
    let k = ans[1]; if (ans[0] === '4') k = 'premium';
    const why = { basis: 'Alles om 72 uur zelfredzaam te zijn, voor de scherpste prijs.', plus: 'Het luxe pakket: lamp met zonnepaneel en powerbank, waterdichte opbergzak en dubbel zoveel vuur.', premium: ans[0] === '4' ? 'Voor jouw gezin: 4 nooddekens en een extra grote powerbank, zodat iedereen warm en bereikbaar blijft.' : 'De beste toestellen: noodradio op zonlicht, extra grote powerbank en 4 nooddekens.' }[k];
    $('#resImg').src = pic(k); $('#resName').textContent = P[k].n; $('#resWhy').textContent = why;
    $('#resPrice').innerHTML = `${eur(P[k].p)}<s>${eur(P[k].c)}</s>`;
    $('#resExtra').innerHTML = ans[2] === 'yes' ? `<label class="res-x"><input type="checkbox" id="carBox" checked><img src="${pic('basis')}" alt=""><span><b>+ BASIS voor in de auto</b> · ${eur(P.basis.p)}<br><small>Compact, past in de koffer</small></span></label>` : '';
    const upd = () => $('#resAdd').textContent = `In winkelwagen · ${eur(P[k].p + ($('#carBox') && $('#carBox').checked ? P.basis.p : 0))}`;
    $('#resAdd').dataset.k = k; upd(); $('#carBox') && $('#carBox').addEventListener('change', upd);
    show(3);
  }));
  $('#resAdd').addEventListener('click', function () { const cb = $('#carBox'); if (cb && cb.checked) add('basis', 1, false); add(this.dataset.k); });
  $('#resAgain').addEventListener('click', () => show(0));

  /* ---------- Reviews wall (real reviews) ---------- */
  const R = [
    ['Basis pakket besteld, voor dit geld kan je het nergens anders vinden.', 'Philip M.', 'BASIS noodpakket'],
    ['Er zit zoveel in het pluspakket dat we enkel nog water en wat blikjes voeding moesten toevoegen.', 'Kristien', 'PLUS noodpakket'],
    ['Premium pakket besteld en bevat werkelijk alles. Hopelijk nooit nodig, maar beter om voorbereid te zijn.', 'Ennio D.', 'PREMIUM noodpakket'],
    ['2 sets besteld voor thuis en in de wagen. Zeer compact en toch alles bij de hand.', 'Katrien DJ', '2 pakketten'],
    ['Alles goed ontvangen en er zit meer in dan we dachten!', 'Julie', 'Noodpakket'],
    ['Wat spulletjes los besteld omdat ik al een zaklamp had. Snel ontvangen, goede kwaliteit.', 'David S.', 'Losse producten']
  ];
  const card = ([t, n, p], i) => `<figure class="rc ${i % 3 === 1 ? 'dk' : ''}"><span class="stars">★★★★★</span><q>${t}</q><figcaption class="rc-f"><span class="rc-a">${n.split(' ').map(w => w[0]).join('').slice(0, 2)}</span><span><b>${n}</b><span>${p}</span></span><span class="rc-v"><svg viewBox="0 0 24 24"><path d="m6 12 4 4 8-8"/></svg>Geverifieerd</span></figcaption></figure>`;
  const rowA = [R[0], R[2], R[4], R[1]], rowB = [R[3], R[5], R[1], R[2]];
  $('#rvA').innerHTML = [...rowA, ...rowA].map(card).join('');
  $('#rvB').innerHTML = [...rowB, ...rowB].map((r, i) => card(r, i + 1)).join('');

  /* ---------- Singles shelf ---------- */
  const singles = ['radiosolar', 'ehbo', 'powerbank', 'zaklampsolar', 'zonnepaneel', 'zak', 'nooddeken', 'zakmes', 'radio', 'batterijen', 'survivalmes', 'aanstekers'];
  $('#gridP').innerHTML = singles.map(k => { const p = P[k];
    return `<article class="pc" data-cat="${p.cat}"><div class="pc-img">${p.promo ? '<span class="pc-tag">Promo</span>' : ''}<img src="${pic(k)}" alt="${p.n}" loading="lazy" draggable="false"></div><div class="pc-b"><span class="pc-cat">${p.cat}</span><h3>${p.n}</h3><div class="pc-f"><span class="pc-p">${p.from ? '<small>vanaf</small>' : ''}${eur(p.p)}${p.c ? `<s>${eur(p.c)}</s>` : ''}</span><button class="qadd" data-qadd="${k}" aria-label="${p.n} toevoegen"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div></div></article>`; }).join('');
  const shelf = $('#shelf');
  $$('#chips button').forEach(b => b.addEventListener('click', () => {
    $$('#chips button').forEach(x => x.classList.remove('on')); b.classList.add('on');
    $$('.pc').forEach(c => c.classList.toggle('hidden', b.dataset.f !== 'all' && c.dataset.cat !== b.dataset.f));
    shelf.scrollTo({ left: 0, behavior: 'smooth' });
  }));
  $('#sgPrev').addEventListener('click', () => shelf.scrollBy({ left: -612, behavior: 'smooth' }));
  $('#sgNext').addEventListener('click', () => shelf.scrollBy({ left: 612, behavior: 'smooth' }));
  if (fine) {
    let down = false, sx = 0, sl = 0, moved = false;
    shelf.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; down = true; moved = false; sx = e.clientX; sl = shelf.scrollLeft; shelf.style.scrollSnapType = 'none'; shelf.style.cursor = 'grabbing'; });
    addEventListener('pointermove', e => { if (!down) return; const d = e.clientX - sx; if (Math.abs(d) > 4) moved = true; shelf.scrollLeft = sl - d; });
    addEventListener('pointerup', () => { if (!down) return; down = false; shelf.style.scrollSnapType = ''; shelf.style.cursor = ''; });
  }

  /* ---------- Statement words ---------- */
  const st = $('#stText');
  st.innerHTML = st.textContent.split(' ').map(w => `<span class="sw">${w}</span>`).join(' ');
  const words = $$('.sw', st);

  /* ---------- Lead form ---------- */
  $('#leadForm').addEventListener('submit', e => { e.preventDefault(); e.target.outerHTML = `<p class="lead-form" style="padding:18px 24px;font-weight:700">✓ Check je mailbox! De checklist is onderweg.</p>`; });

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
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); if (id.length < 2) return; const el = $(id); if (!el) return; e.preventDefault(); lenis.scrollTo(el, { offset: -70 }); }));
  }

  /* ---------- 72 hours ---------- */
  const hcs = $$('.hc'), ring = $('#ring'), hourN = $('#hourN'), hoursSec = $('.hours'), C = 339.3;
  let curH = -1;
  function setHour(h, i) {
    hcs.forEach((c, j) => c.classList.toggle('on', j === i));
    if (h === curH) return; const from = Math.max(curH, 0); curH = h;
    ring.style.strokeDashoffset = C * (1 - h / 72);
    if (window.gsap && !reduce) gsap.fromTo(hourN, { textContent: from }, { textContent: h, duration: .7, snap: { textContent: 1 }, ease: 'power2.out', overwrite: true, onUpdate: () => hourN.textContent = String(Math.round(+hourN.textContent)).padStart(2, '0') });
    else hourN.textContent = String(h).padStart(2, '0');
  }

  setHour(0, 0);

  /* ---------- GSAP ---------- */
  if (window.gsap && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) lenis.on('scroll', ScrollTrigger.update);

    // intro
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.h1 .ln>span', { yPercent: 110, duration: 1.4, stagger: .1 })
      .from('.pill-k', { opacity: 0, y: 14, duration: 1 }, .1)
      .from('.hero-sub,.hero-cta,.hero-proof', { opacity: 0, y: 24, duration: 1.1, stagger: .08 }, .4)
      .from('.stage', { scale: .92, opacity: 0, duration: 1.6 }, .1)
      .from('.fl', { opacity: 0, scale: .6, y: 60, duration: 1.4, stagger: .07, ease: 'back.out(1.4)' }, .35)
      .from('.tag,.h-live,.h-card,.h-count', { opacity: 0, y: 20, duration: 1, stagger: .08 }, .9);

    // statement words light up
    ScrollTrigger.create({ trigger: st, start: 'top 80%', end: 'bottom 45%', scrub: true,
      onUpdate: s => { const n = Math.round(s.progress * words.length); words.forEach((w, i) => w.classList.toggle('on', i < n)); } });

    // flat lay: chaos -> order
    const items = $$('.it'), flatN = $('#flatN');
    const scatter = items.map((_, i) => ({ x: gsap.utils.random(-260, 260), y: gsap.utils.random(-180, 180), r: gsap.utils.random(-50, 50), s: gsap.utils.random(.7, 1.05) }));
    const ftl = gsap.timeline({ scrollTrigger: { trigger: '#flatPin', start: 'top top', end: () => '+=' + (isM() ? 1100 : 1500), pin: true, scrub: .8, anticipatePin: 1,
      onUpdate: s => { flatN.textContent = Math.round(Math.min(1, s.progress * 1.15) * 410); } } });
    ftl.fromTo(items, { x: i => scatter[i].x * (isM() ? .45 : 1), y: i => scatter[i].y * (isM() ? .6 : 1), rotation: i => scatter[i].r, scale: i => scatter[i].s, backgroundColor: 'rgba(255,255,255,0)', boxShadow: '0 0 0 rgba(0,0,0,0)' },
      { x: 0, y: 0, rotation: 0, scale: 1, backgroundColor: '#ffffff', boxShadow: '0 18px 30px -24px rgba(0,0,0,.3)', stagger: .06, ease: 'power3.inOut', duration: 1 })
      .fromTo('.it figcaption', { opacity: 0, y: 8 }, { opacity: 1, y: 0, stagger: .04, duration: .4 }, .7)
      .fromTo('.board', { backgroundColor: '#F4F2EC' }, { backgroundColor: '#EAE6DC', duration: .6 }, .5);

    // hours: cards + night -> dawn
    hcs.forEach((c, i) => ScrollTrigger.create({ trigger: c, start: 'top 60%', end: i === hcs.length - 1 ? 'bottom -200%' : 'bottom 60%', onToggle: s => s.isActive && setHour(+c.dataset.h, i) }));
    const night = gsap.utils.interpolate('#0F1729', '#3A2E14'), dawn = gsap.utils.interpolate('#3A2E14', '#FFC315');
    ScrollTrigger.create({ trigger: '.hours', start: 'top 40%', end: 'bottom bottom', onUpdate: s => {
      const p = s.progress; hoursSec.style.backgroundColor = p < .6 ? night(p / .6) : p < .85 ? dawn((p - .6) / .25) : '#FFC315'; hoursSec.classList.toggle('dawn', p > .74); } });

    // reveals
    $$('.sec-head, .flat-copy, .faq-l, .lead-copy, .f-intro').forEach(h => gsap.from(h.children, { y: 40, opacity: 0, duration: 1.1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%' } }));
    gsap.from('.stat', { y: 40, opacity: 0, duration: 1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: '.stats', start: 'top 88%' } });
    gsap.from('.pk', { y: 80, opacity: 0, duration: 1.2, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '.pk-grid', start: 'top 82%' } });
    gsap.from('.w', { y: 50, opacity: 0, duration: 1, stagger: .07, ease: 'expo.out', scrollTrigger: { trigger: '.w-grid', start: 'top 85%' } });
    gsap.from('.pc', { x: 80, opacity: 0, duration: 1.1, stagger: .05, ease: 'expo.out', scrollTrigger: { trigger: '.shelf', start: 'top 88%' } });
    gsap.from('.f-box', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.finder', start: 'top 80%' } });
    gsap.fromTo('.paper', { rotate: 10, y: 80 }, { rotate: -3, y: 0, ease: 'none', scrollTrigger: { trigger: '.lead', start: 'top bottom', end: 'center center', scrub: true } });
    gsap.fromTo('.final-bg', { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.final-box', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.final-h span', { yPercent: 40, opacity: 0, duration: 1.2, stagger: .12, ease: 'expo.out', scrollTrigger: { trigger: '.final-box', start: 'top 70%' } });
    gsap.from('.mega', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.mega', start: 'top 98%' } });
    $$('[data-count]').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => gsap.fromTo(el, { textContent: 0 }, { textContent: +el.dataset.count, duration: 1.6, snap: { textContent: 1 }, ease: 'power2.out' }) }));
    addEventListener('load', () => ScrollTrigger.refresh());
  } else {
    words.forEach(w => w.classList.add('on'));
    $('#flatN').textContent = 410;
    $$('[data-count]').forEach(el => el.textContent = el.dataset.count);
    hcs.forEach(c => c.classList.add('on'));
  }
  render(); onScroll();
})();
