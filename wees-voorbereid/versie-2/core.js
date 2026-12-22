/* Wees Voorbereid · V2 "Daylight" · shared core for home, shop and product pages
   Catalogue, cart drawer with upsells + free-shipping bar, header, smooth FAQ, dispatch clock. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const eur = n => '€' + n.toFixed(2).replace('.', ',');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer:fine)').matches;
  /* absolute paths, so the same code works on /versie-2/, /versie-2/shop/ and /versie-2/product/ */
  const BASE = new URL('.', document.currentScript.src).href;
  const I = new URL('../img/', BASE).href;
  const FREE = 49;

  /* ---------- Catalogue: real products + prices from weesvoorbereid.be (check in Webnode before import) ---------- */
  const P = {
    basis: { n: 'BASIS noodpakket', s: 'BASIS', p: 105.50, c: 117.80, img: 'pack-basis', cat: 'Noodpakketten', pack: 1, d: '1–2 personen · 350+ stuks', who: '1–2 personen', items: '350+', badge: 'Beste prijs',
      lead: 'Alles om 72 uur zelfredzaam te zijn, voor de scherpste prijs. Ideaal als eerste noodpakket voor 1 à 2 personen, of als tweede pakket in de auto. Compact, en toch zit alles erin: licht, radio, warmte, EHBO en stroom voor je gsm.',
      inc: [['radio', 'Noodradio', '+ reservebatterijen'], ['zaklamp', 'Zaklamp', '+ reservebatterijen'], ['nooddeken', '2 nooddekens', 'dubbelzijdig'], ['ehbo', 'EHBO-set', '280-delig'], ['zonnepaneel', 'Zonnepaneel', 'met lader'], ['aanstekers', 'Vuur', '2 aanstekers + 60 lucifers'], ['survival-mes', 'Survivalmes', 'robuust'], ['powerbank-small', 'Powerbank', '2.200 mAh']],
      miss: ['Waterdichte opbergzak'] },
    plus: { n: 'PLUS noodpakket', s: 'PLUS', p: 132.90, c: 156.00, img: 'pack-plus', cat: 'Noodpakketten', pack: 1, d: 'Kleine gezinnen · 410+ stuks', who: 'Kleine gezinnen', items: '410+', badge: 'Beste balans',
      lead: 'De beste balans tussen prijs en comfort, voor koppels en kleine gezinnen. Alles uit BASIS, met een zaklamp op zonne-energie die ook je gsm oplaadt, dubbel zoveel vuur en een waterdichte opbergzak die alles droog en bij elkaar houdt.',
      inc: [['radio', 'Noodradio', '+ reservebatterijen'], ['zaklamp-solar', 'Zaklamp', 'zonnepaneel + powerbank', 1], ['nooddeken', '2 nooddekens', 'dubbelzijdig'], ['ehbo', 'EHBO-set', '280-delig'], ['zonnepaneel', 'Zonnepaneel', 'met lader'], ['aanstekers', 'Vuur', '4 aanstekers + 120 lucifers', 1], ['survival-mes', 'Survivalmes', 'robuust'], ['powerbank-small', 'Powerbank', '2.200 mAh'], ['waterdichte-zak', 'Opbergzak', 'waterdicht', 1]] },
    premium: { n: 'PREMIUM noodpakket', s: 'PREMIUM', p: 149.00, c: 178.50, img: 'pack-premium', cat: 'Noodpakketten', pack: 1, hot: 1, d: 'Gezinnen tot 4 · 410+ stuks', who: 'Gezinnen tot 4', items: '410+', badge: 'Meest gekozen',
      lead: 'Ons meest complete noodpakket, voor gezinnen tot 4 personen. Met de beste toestellen: een noodradio op zonlicht en USB, een zaklamp met zonnepaneel en powerbank, 4 nooddekens en een grote powerbank van 10.000 mAh. Zo blijft je gezin 72 uur verlicht, warm, geïnformeerd en bereikbaar.',
      inc: [['radio-solar', 'Noodradio', 'zonnepaneel + USB', 1], ['zaklamp-solar', 'Zaklamp', 'zonnepaneel + powerbank', 1], ['nooddeken', '4 nooddekens', 'dubbelzijdig', 1], ['ehbo', 'EHBO-set', '280-delig'], ['zonnepaneel', 'Zonnepaneel', 'met lader'], ['aanstekers', 'Vuur', '4 aanstekers + 120 lucifers'], ['survival-mes', 'Survivalmes', 'robuust'], ['powerbank', 'Powerbank', '10.000 mAh', 1], ['waterdichte-zak', 'Opbergzak', 'waterdicht']] },
    radiosolar: { n: 'Noodradio met zonnepaneel, powerbank & zaklamp', p: 29.75, c: 38.75, cut: 'radio-solar', cat: 'Elektronica', promo: 1, from: 1, solar: 1, lead: 'Noodradio, zaklamp en powerbank in één toestel, dat je ook met zonlicht oplaadt. Zo hoor je officiële berichten en heb je licht, ook als stroom en internet wegvallen.' },
    ehbo: { n: 'EHBO-set, volledig (280 artikelen)', p: 28.00, cut: 'ehbo', cat: 'EHBO', lead: 'Een volledige EHBO-set met 280 artikelen. Voor kleine wondjes en eerste zorg thuis, in de auto of op reis. Dezelfde set zit in al onze noodpakketten.' },
    powerbank: { n: 'Powerbank 10.000 mAh met USB-kabel', p: 19.70, cut: 'powerbank', cat: 'Elektronica', from: 1, lead: 'Houd je gsm opgeladen als de stroom uitvalt, zodat je bereikbaar blijft voor familie en hulpdiensten. Met USB-kabel.' },
    zaklampsolar: { n: 'Zaklamp met powerbank en zonne-energie', p: 24.50, cut: 'zaklamp-solar', cat: 'Elektronica', solar: 1, lead: 'Een zaklamp die je oplaadt met zonlicht en die ook dienst doet als powerbank. Licht én stroom, zonder batterijen te moeten zoeken.' },
    zonnepaneel: { n: 'Draagbaar zonnepaneel met lader', p: 20.80, cut: 'zonnepaneel', cat: 'Elektronica', solar: 1, lead: 'Laad je toestellen op met zonlicht, ook als het stroomnet dagen uitvalt. Draagbaar, met lader.' },
    zak: { n: 'Waterdichte zak', p: 22.00, cut: 'waterdichte-zak', cat: 'Survival', lead: 'Houd je noodspullen, documenten en elektronica droog en netjes bij elkaar. Handig bij wateroverlast en om je BASIS pakket compleet te maken.' },
    nooddeken: { n: 'Dubbelzijdig nooddeken', p: 2.50, cut: 'nooddeken', cat: 'Survival', from: 1, lead: 'Een nooddeken houdt je lichaamswarmte vast. Licht en klein opgevouwen. Tip: voorzie er één per gezinslid.' },
    batterijen: { n: 'Batterijen AA of AAA', p: 5.00, cut: 'batterijen', cat: 'Elektronica', from: 1, lead: 'Reservebatterijen voor je noodradio en zaklamp. Leg ze bij je pakket, dan ben je nooit zonder.' },
    zakmes: { n: 'Zwitsers zakmes 12-in-1', p: 29.50, cut: 'zakmes', cat: 'Survival', lead: 'Een zakmes met 12 functies in één compact werktuig. Handig in je noodpakket, in de auto en onderweg.' },
    survivalmes: { n: 'Survivalmes', p: 12.00, cut: 'survival-mes', cat: 'Survival', lead: 'Een robuust survivalmes, hetzelfde als in onze noodpakketten.' },
    radio: { n: 'Noodradio met batterijen', p: 15.95, cut: 'radio', cat: 'Elektronica', lead: 'Hoor officiële berichten als internet en gsm-netwerk wegvallen. Werkt op batterijen, die meegeleverd worden.' },
    zaklamp: { n: 'Zaklamp met batterijen', p: 11.50, cut: 'zaklamp', cat: 'Elektronica', lead: 'Een betrouwbare zaklamp, met batterijen. Altijd licht bij een stroomuitval.' },
    aanstekers: { n: 'Aanstekers & lucifers', p: 4.50, cut: 'aanstekers', cat: 'Survival', from: 1, lead: 'Aanstekers en lucifers voor licht en warmte. Bewaar ze droog, bijvoorbeeld in een waterdichte zak.' },
    powerbanksmall: { n: 'Powerbank 2.200 mAh met USB-kabel', p: 8.50, cut: 'powerbank-small', cat: 'Elektronica', from: 1, lead: 'Een compacte powerbank met USB-kabel, om je gsm onderweg of bij een stroomuitval bij te laden.' },
    bigsolar: { n: 'BigSolar zonnepaneel opvouwbaar, hoge capaciteit', p: 135.00, cut: 'bigsolar', cat: 'Elektronica', solar: 1, lead: 'Een opvouwbaar zonnepaneel met hoog vermogen dat toch compact blijft. Met 2 USB-poorten (USB-A en USB-C) en een DC-uitgang, zodat je powerbanks en toestellen rechtstreeks oplaadt. IP68 waterdicht, met pootjes om het naar de zon te richten.' },
    thermometer: { n: 'Digitale thermometer', p: 8.50, cut: 'thermometer', cat: 'EHBO', lead: 'Een betrouwbare digitale thermometer, een goede aanvulling op je EHBO-set. Geschikt voor volwassenen en kinderen, met een resultaat binnen de minuut. Zonder kwik of glas, en de LR41-batterij is inbegrepen.' },
    klapmes: { n: 'Titanium klapmes 3‑in‑1', p: 36.00, cut: 'klapmes', cat: 'Survival', lead: 'Een klapmes van Bergkvist® met een titanium mes, een gordelsnijder en een glasbreker, en een houten handgreep. Je krijgt er gratis een vuursteen bij.' }
  };
  Object.entries(P).forEach(([k, v]) => { v.k = k; v.soldout = !!v.soldout; });
  const PACKS = ['basis', 'plus', 'premium'];
  const SINGLES = ['radiosolar', 'ehbo', 'powerbank', 'zaklampsolar', 'zonnepaneel', 'zak', 'nooddeken', 'zakmes', 'radio', 'batterijen', 'survivalmes', 'aanstekers', 'zaklamp', 'powerbanksmall', 'bigsolar', 'thermometer', 'klapmes'];
  const pic = k => P[k].img ? `${I}${P[k].img}.webp` : `${I}cut/${P[k].cut}.webp`;
  const photo = k => P[k].img ? `${I}${P[k].img}.webp` : `${I}${P[k].cut}.webp`;
  const url = k => `${BASE}product/?p=${k}`;

  /* Real reviews from the current site, word for word. k = product they are about */
  const R = [
    ['Basis pakket besteld, voor dit geld kan je het nergens anders vinden.', 'Philip M.', 'BASIS noodpakket', 'basis'],
    ['Er zit zoveel in het pluspakket dat we enkel nog water en wat blikjes voeding moesten toevoegen.', 'Kristien', 'PLUS noodpakket', 'plus'],
    ['Premium pakket besteld en bevat werkelijk alles. Hopelijk nooit nodig, maar beter om voorbereid te zijn.', 'Ennio D.', 'PREMIUM noodpakket', 'premium'],
    ['2 sets besteld voor thuis en in de wagen. Zeer compact en toch alles bij de hand.', 'Katrien DJ', '2 pakketten', 'pack'],
    ['Alles goed ontvangen en er zit meer in dan we dachten!', 'Julie', 'Noodpakket', 'pack'],
    ['Wat spulletjes los besteld omdat ik al een zaklamp had. Snel ontvangen, goede kwaliteit.', 'David S.', 'Losse producten', 'single']
  ];
  const ini = n => n.split(' ').map(w => w[0]).join('').slice(0, 2);
  const reviewCard = ([t, n, p], i) => `<figure class="rc ${i % 3 === 1 ? 'dk' : ''}"><span class="stars">★★★★★</span><q>${t}</q><figcaption class="rc-f"><span class="rc-a">${ini(n)}</span><span><b>${n}</b><span>${p}</span></span></figcaption></figure>`;

  /* ---------- Dispatch clock (Brussels time, weekdays, Belgian public holidays skipped) ---------- */
  const HOLI = ['01-01', '05-01', '07-21', '08-15', '11-01', '11-11', '12-25'];
  const md = d => String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const bxl = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Brussels' }));
  const work = (d, x = []) => d.getDay() > 0 && d.getDay() < 6 && !HOLI.includes(md(d)) && !x.includes(md(d));
  function cut() {
    const now = bxl(), c = new Date(now); c.setHours(15, 0, 0, 0);
    const open = work(now) && now < c;
    const s = Math.max(0, Math.floor((c - now) / 1000));
    return { open, h: Math.floor(s / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
  }
  function plusWork(d, n, x) { d = new Date(d); while (n > 0) { d.setDate(d.getDate() + 1); if (work(d, x)) n--; } return d; }
  function delivery() {
    const k = cut(), now = bxl(), ship = k.open ? now : plusWork(now, 1);
    return { ship, be: plusWork(ship, 1), nl: plusWork(ship, 2, ['12-26']) };
  }
  const day = d => d.toLocaleDateString('nl-BE', { weekday: 'long', day: 'numeric', month: 'long' });
  const pad = n => String(n).padStart(2, '0');

  /* ---------- Announcement ---------- */
  const ann = $$('#announceTrack p');
  if (ann.length) { let ai = 0; ann[0].classList.add('on');
    setInterval(() => { const c = ann[ai]; c.classList.replace('on', 'out'); setTimeout(() => c.classList.remove('out'), 700); ai = (ai + 1) % ann.length; ann[ai].classList.add('on'); }, 4200); }

  /* ---------- Header / mobile menu / language ---------- */
  const header = $('#header'), html = document.documentElement;
  let lenis = null;
  const onScroll = () => header.classList.toggle('stuck', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function menu(open) {
    $('#nav').classList.toggle('open', open); $('#burger').classList.toggle('x', open);
    $('#burger').setAttribute('aria-expanded', open); html.classList.toggle('menu-open', open);
    lenis && (open ? lenis.stop() : lenis.start());
  }
  $('#burger').addEventListener('click', () => menu(!$('#nav').classList.contains('open')));
  $$('#nav a').forEach(a => a.addEventListener('click', () => menu(false)));
  $$('.lang').forEach(g => $$('button', g).forEach(b => b.addEventListener('click', () => {
    $$('button', g).forEach(x => x.classList.remove('on')); b.classList.add('on');
    if (b.textContent !== 'NL') toast(`De ${b.textContent}-versie komt in de Shopify-store`);
  })));

  /* ---------- Cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('wv-cart2') || '[]').filter(l => P[l.k]); } catch (e) {}
  const drawer = $('#drawer'), overlay = $('#overlay');
  const save = () => { try { localStorage.setItem('wv-cart2', JSON.stringify(cart)); } catch (e) {} };
  const count = () => cart.reduce((a, l) => a + l.q, 0);
  const sub = () => cart.reduce((a, l) => a + l.q * P[l.k].p, 0);
  const hooks = [];
  function add(k, q = 1, open = true) {
    if (!P[k] || P[k].soldout) return;
    const l = cart.find(x => x.k === k); l ? l.q += q : cart.push({ k, q });
    save(); render();
    const c = $('#cartCount'); c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 400);
    if (open) openCart();
  }
  let lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    drawer.classList.add('on'); overlay.classList.add('on'); drawer.setAttribute('aria-hidden', 'false');
    html.classList.add('cart-open'); lenis && lenis.stop();
    setTimeout(() => $('#drClose').focus({ preventScroll: true }), 50);
  }
  function closeCart() {
    if (!drawer.classList.contains('on')) return;
    drawer.classList.remove('on'); overlay.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true');
    html.classList.remove('cart-open'); lenis && lenis.start();
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }
  $('#cartBtn').addEventListener('click', openCart); $('#drClose').addEventListener('click', closeCart); overlay.addEventListener('click', closeCart);
  addEventListener('keydown', e => { if (e.key !== 'Escape') return; closeCart(); $('#nav').classList.contains('open') && menu(false); });

  function render() {
    const n = count(), s = sub();
    $('#cartCount').textContent = n; $('#drCount').textContent = n;
    const body = $('#drBody');
    if (!cart.length) {
      body.innerHTML = `<div class="empty"><b>Nog niets in je winkelwagen</b>De meeste gezinnen kiezen PREMIUM.<br><button class="btn btn-ink" data-add="premium">PREMIUM toevoegen · €149</button></div>`;
    } else {
      body.innerHTML = cart.map(l => { const p = P[l.k];
        return `<div class="cl"><a href="${url(l.k)}" class="cl-img ${p.cut ? 'cut' : ''}"><img src="${pic(l.k)}" alt=""></a><div><h4><a href="${url(l.k)}">${p.n}</a></h4><small>${p.d || p.cat}</small><br><div class="qty"><button data-q="-1" data-k="${l.k}" aria-label="Minder">−</button><span>${l.q}</span><button data-q="1" data-k="${l.k}" aria-label="Meer">+</button></div></div><div class="cl-r"><b>${eur(p.p * l.q)}</b>${p.c ? `<s>${eur(p.c * l.q)}</s>` : ''}<button class="rm" data-rm="${l.k}">Verwijder</button></div></div>`; }).join('');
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
    $('#checkout').disabled = !cart.length;
    upsell(s);
    hooks.forEach(f => f(s, n));
  }
  function upsell(s) {
    const has = k => cart.some(l => l.k === k), pk = ['premium', 'plus', 'basis'].find(has);
    let L = [];
    if (pk === 'basis') L.push(['zak', 'BASIS heeft geen opbergzak']);
    if (pk) L.push(['batterijen', 'Reserve voor radio & zaklamp'], ['nooddeken', 'Eén extra per gezinslid']);
    if (pk && pk !== 'premium') L.push(['powerbank', '4× meer capaciteit']);
    if (pk) L.push(['basis', 'Tweede pakket voor de auto']);
    if (!pk && cart.length) L.push(['premium', 'Alles in één doos, gratis verzonden']);
    L.push(['radiosolar', 'Promo'], ['ehbo', '280 artikelen'], ['aanstekers', 'Vuur & warmte']);
    const u = new Set();
    L = L.filter(([k]) => !P[k].soldout && !u.has(k) && u.add(k) && (!has(k) || ['basis', 'nooddeken', 'batterijen'].includes(k))).slice(0, 3);
    $('#drUp').style.display = cart.length ? '' : 'none';
    $('#upList').innerHTML = L.map(([k, w]) => `<div class="up"><a href="${url(k)}" class="up-i ${P[k].cut ? '' : 'ph'}"><img src="${pic(k)}" alt=""></a><div class="t"><b>${P[k].n}</b><em>${P[k].from ? 'v.a. ' : ''}${eur(P[k].p)}</em><span>${w}</span></div><button data-up="${k}">+ Voeg toe</button></div>`).join('');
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
    const qa = e.target.closest('[data-qadd]');
    if (qa) { e.preventDefault(); add(qa.dataset.qadd); qa.classList.add('added'); setTimeout(() => qa.classList.remove('added'), 1500); }
  });
  function flash(b, txt = '✓ Toegevoegd') { if (!b.classList.contains('btn')) return; const t = b.innerHTML; b.classList.add('added'); b.innerHTML = txt; setTimeout(() => { b.classList.remove('added'); b.innerHTML = t; }, 1500); }
  $('#checkout').addEventListener('click', () => toast('Demo: hier gaat de klant naar de Shopify checkout'));

  /* ---------- Toast ---------- */
  let tt; function toast(m) { const tEl = $('#toast'); tEl.textContent = m; tEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => tEl.classList.remove('on'), 2600); }

  /* ---------- Smooth FAQ / accordions ---------- */
  function accordion(d) {
    const s = $('summary', d);
    s.addEventListener('click', e => {
      e.preventDefault();
      if (d.dataset.busy) return;
      if (reduce) { d.open = !d.open; return; }
      d.dataset.busy = 1; d.style.overflow = 'hidden';
      const start = d.offsetHeight, closing = d.open;
      if (!closing) d.open = true;
      const end = closing ? s.offsetHeight : d.offsetHeight;
      if (closing) d.classList.add('closing');
      const an = d.animate({ height: [start + 'px', end + 'px'] }, { duration: 480, easing: 'cubic-bezier(.16,1,.3,1)' });
      an.onfinish = () => { if (closing) d.open = false; d.classList.remove('closing'); d.style.overflow = ''; delete d.dataset.busy; window.ScrollTrigger && ScrollTrigger.refresh(); };
    });
  }
  const initAcc = (root = document) => $$('.acc details', root).forEach(d => { if (!d.dataset.acc) { d.dataset.acc = 1; accordion(d); } });
  initAcc();

  /* ---------- Dot sliders (mobile): any [data-slider] row of cards gets dots that follow the swipe ---------- */
  function slider(el) {
    if (!el) return;
    let d = el.nextElementSibling;
    if (!d || !d.classList.contains('dots')) { d = document.createElement('div'); d.className = 'dots'; d.setAttribute('aria-hidden', 'true'); el.after(d); }
    const items = () => [...el.children].filter(c => c.offsetParent !== null || getComputedStyle(c).display !== 'none');
    const left = c => c.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft;
    const pad = () => parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
    const sync = () => {
      const L = items(); if (d.children.length !== L.length) d.innerHTML = L.map(() => '<button tabindex="-1"></button>').join('');
      let i = 0; const x = el.scrollLeft + pad() + 10;
      L.forEach((c, j) => { if (left(c) <= x) i = j; });
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) i = L.length - 1;
      [...d.children].forEach((b, j) => b.classList.toggle('on', j === i));
    };
    if (!el.dataset.sl) {
      el.dataset.sl = 1;
      el.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
      addEventListener('resize', sync);
      d.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const c = items()[[...d.children].indexOf(b)]; c && el.scrollTo({ left: left(c) - pad(), behavior: 'smooth' }); });
    }
    el.scrollLeft = 0; sync();
  }
  $$('[data-slider]').forEach(slider);

  /* ---------- Smooth scroll ---------- */
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: .1 });
    const raf = tm => { lenis.raf(tm); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const el = $(id); if (!el) return; e.preventDefault();
    lenis ? lenis.scrollTo(el, { offset: -80 }) : el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  window.WV = { BASE, I, $, $$, P, PACKS, SINGLES, R, eur, pic, photo, url, FREE, reduce, fine, add, openCart, closeCart, toast, flash, cut, delivery, day, pad, reviewCard, initAcc, slider, sub, count, lines: () => cart.map(l => ({ k: l.k, q: l.q })), onCart: f => { hooks.push(f); f(sub(), count()); }, get lenis() { return lenis; } };
  render();
})();
