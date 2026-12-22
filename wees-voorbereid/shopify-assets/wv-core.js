/* Wees Voorbereid · V2 "Daylight" · shared core (Shopify version)
   Catalogue, cart drawer with upsells + free-shipping bar, header, smooth FAQ, dispatch clock. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const eur = n => '€' + (+n).toFixed(2).replace('.', ',');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer:fine)').matches;
  /* absolute paths, so the same code works on /versie-2/, /versie-2/shop/ and /versie-2/product/ */
  const ROOT = (window.Shopify && Shopify.routes && Shopify.routes.root) || '/';
  const BASE = ROOT;
  const LANG = (document.documentElement.lang || 'nl').slice(0, 2);

  /* ---------- Catalogue: built by Shopify (snippets/wv-data.liquid) from the real products ---------- */
  const D = window.WV_DATA || { products: [] };
  const FREE = D.free || 49;
  /* short keys used by the design (data-add="premium" etc.) */
  const KEY = { 'basis-noodpakket': 'basis', 'plus-noodpakket': 'plus', 'premium-noodpakket': 'premium', 'noodradio-met-zonnepaneel-powerbank-zaklamp': 'radiosolar', 'ehbo-volledige-set-280-artikelen': 'ehbo', 'powerbank-10-000-mah-met-usb-kabel': 'powerbank', 'zaklamp-met-powerbank-en-zonne-energie': 'zaklampsolar', 'draagbaar-zonnepaneel-met-lader-30-watt': 'zonnepaneel', 'bigsolar-zonnepaneel-opvouwbaar-hoge-capaciteit': 'bigsolar', 'waterdichte-zak-35-liter': 'zak', 'dubbelzijdig-nooddeken-reddingsdeken': 'nooddeken', 'digitale-thermometer': 'thermometer', 'multifunctioneel-zwitsers-zakmes-12-in-1': 'zakmes', 'titanium-klapmes-3-in-1': 'klapmes', 'noodradio-met-batterijen': 'radio', 'batterijen': 'batterijen', 'survival-mes': 'survivalmes', 'aanstekers-lucifers': 'aanstekers', 'zaklamp-met-batterijen': 'zaklamp', 'powerbank-2-200-mah-met-usb-kabel': 'powerbanksmall' };
  const key = h => KEY[h] || h;
  const P = {};
  D.products.forEach(x => {
    const k = key(x.h), v1 = x.v.find(v => v.a) || x.v[0] || {};
    P[k] = Object.assign(x, { k, p: v1.p, c: v1.c || 0, soldout: !x.v.some(v => v.a), from: x.v.length > 1 && x.v.some(v => v.p !== x.v[0].p),
      inc: (x.inc || []).map(l => { const [h, t, d, u] = l.split('|').map(z => z.trim()); return [key(h), t, d || '', u === 'up' ? 1 : 0]; }) });
    if (!P[k].s) P[k].s = x.n;
  });
  const PACKS = ['basis', 'plus', 'premium'].filter(k => P[k]);
  const ORDER = ['radiosolar', 'ehbo', 'powerbank', 'zaklampsolar', 'zonnepaneel', 'zak', 'nooddeken', 'zakmes', 'radio', 'batterijen', 'survivalmes', 'aanstekers', 'zaklamp', 'powerbanksmall', 'bigsolar', 'thermometer', 'klapmes'];
  const SINGLES = Object.keys(P).filter(k => !P[k].pack).sort((a, b) => (ORDER.indexOf(a) + 1 || 99) - (ORDER.indexOf(b) + 1 || 99));
  const pic = k => P[k] ? (P[k].cut || P[k].img) : '';
  const photo = k => P[k] ? P[k].img : '';
  const url = k => P[k] ? P[k].url : ROOT + 'collections/all';
  const I = D.img || {};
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
  const day = d => d.toLocaleDateString({ fr: 'fr-BE', en: 'en-GB' }[LANG] || 'nl-BE', { weekday: 'long', day: 'numeric', month: 'long' });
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
  $('#burger') && $('#burger').addEventListener('click', () => menu(!$('#nav').classList.contains('open')));
  $$('#nav a').forEach(a => a.addEventListener('click', () => menu(false)));

  /* ---------- Cart: Shopify Ajax cart ---------- */
  let cart = [], cartData = D.cart || null;
  const drawer = $('#drawer'), overlay = $('#overlay');
  const count = () => cart.reduce((a, l) => a + l.q, 0);
  const sub = () => cart.reduce((a, l) => a + l.line, 0);
  const hooks = [];
  const api = (u, body) => fetch(u, body ? { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) } : { headers: { Accept: 'application/json' } }).then(r => r.json().then(j => { if (!r.ok) throw j; return j; }));
  function setCart(c) {
    cartData = c;
    cart = (c.items || []).map(i => ({ key: i.key, k: key(i.handle), id: i.variant_id, q: i.quantity, n: i.product_title, vt: i.product_has_only_default_variant ? '' : i.variant_title,
      img: i.image, url: i.url, line: i.final_line_price / 100, orig: i.original_line_price / 100,
      cmp: ((P[key(i.handle)] && (P[key(i.handle)].v.find(v => v.id === i.variant_id) || {}).c) || 0) * i.quantity }));
    render();
  }
  const refresh = () => api('/cart.js').then(setCart);
  const nk = k => P[k] ? k : key(k);
  const variantOf = k => { const p = P[nk(k)]; return p && (p.v.find(v => v.a) || p.v[0]); };
  function add(k, q = 1, open = true, vid) {
    k = nk(k); const p = P[k]; if (!p) return Promise.resolve();
    const id = vid || (variantOf(k) || {}).id; if (!id) return Promise.resolve();
    return addMany([{ id, quantity: q }], open);
  }
  function addMany(items, open = true) {
    return api('/cart/add.js', { items }).then(refresh).then(() => {
      const c = $('#cartCount'); c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 400);
      if (open) openCart();
    }).catch(e => toast((e && e.description) || 'Dit product kon niet worden toegevoegd'));
  }
  const change = (k, q) => api('/cart/change.js', { id: k, quantity: q }).then(setCart).catch(() => refresh());
  let lastFocus = null;
  function openCart() {
    if (!drawer) { location.href = '/cart'; return; }
    lastFocus = document.activeElement;
    drawer.classList.add('on'); overlay.classList.add('on'); drawer.setAttribute('aria-hidden', 'false');
    html.classList.add('cart-open'); lenis && lenis.stop();
    setTimeout(() => $('#drClose').focus({ preventScroll: true }), 50);
  }
  function closeCart() {
    if (!drawer || !drawer.classList.contains('on')) return;
    drawer.classList.remove('on'); overlay.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true');
    html.classList.remove('cart-open'); lenis && lenis.start();
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }
  $('#cartBtn') && $('#cartBtn').addEventListener('click', e => { e.preventDefault(); openCart(); });
  drawer && $('#drClose').addEventListener('click', closeCart); overlay && overlay.addEventListener('click', closeCart);
  addEventListener('keydown', e => { if (e.key !== 'Escape') return; closeCart(); $('#nav') && $('#nav').classList.contains('open') && menu(false); });

  function render() {
    const n = count(), s = sub();
    $$('#cartCount').forEach(c => c.textContent = n);
    hooks.forEach(f => f(s, n));
    if (!drawer) return;
    $('#drCount').textContent = n;
    const body = $('#drBody');
    if (!cart.length) {
      body.innerHTML = P.premium ? `<div class="empty"><b>Nog niets in je winkelwagen</b>De meeste gezinnen kiezen PREMIUM.<br><button class="btn btn-ink" data-add="premium">PREMIUM toevoegen · ${eur(P.premium.p)}</button></div>` : `<div class="empty"><b>Nog niets in je winkelwagen</b><a class="btn btn-ink" href="${ROOT}collections/all">Naar de shop</a></div>`;
    } else {
      body.innerHTML = cart.map(l => { const p = P[l.k] || {};
        return `<div class="cl"><a href="${l.url}" class="cl-img ${p.cut ? 'cut' : ''}"><img src="${p.cut || l.img}" alt=""></a><div><h4><a href="${l.url}">${l.n}</a></h4><small>${l.vt || p.d || p.cat || ''}</small><br><div class="qty"><button data-q="-1" data-key="${l.key}" aria-label="Minder">−</button><span>${l.q}</span><button data-q="1" data-key="${l.key}" aria-label="Meer">+</button></div></div><div class="cl-r"><b>${eur(l.line)}</b>${l.cmp > l.line ? `<s>${eur(l.cmp)}</s>` : ''}<button class="rm" data-rm="${l.key}">Verwijder</button></div></div>`; }).join('');
      const sv = cart.reduce((a, l) => a + Math.max(0, l.cmp - l.line), 0);
      if (sv > 0) body.insertAdjacentHTML('beforeend', `<p class="saved">Je bespaart ${eur(sv)} op deze bestelling</p>`);
    }
    const ship = $('.ship', drawer);
    $('#shipBar').style.width = Math.min(100, s / FREE * 100) + '%';
    ship.classList.toggle('done', s >= FREE);
    $('#shipMsg').innerHTML = !cart.length ? `Gratis verzending vanaf <b>${eur(FREE).replace(',00', '')}</b> in BE &amp; NL`
      : s >= FREE ? '✓ Je bestelling wordt <b>gratis verzonden</b>' : `Nog <b>${eur(FREE - s)}</b> tot gratis verzending`;
    $('#drSub').textContent = eur(s);
    $('#drShip').textContent = !cart.length ? 'Berekend bij afrekenen' : s >= FREE ? 'Gratis' : (D.shipText || '€5,95 (BE) · €6,95 (NL)');
    $('#checkout').disabled = !cart.length;
    upsell();
  }
  function upsell() {
    const has = k => cart.some(l => l.k === k), pk = ['premium', 'plus', 'basis'].find(has);
    let L = [];
    if (pk === 'basis') L.push(['zak', 'BASIS heeft geen opbergzak']);
    if (pk) L.push(['batterijen', 'Reserve voor radio & zaklamp'], ['nooddeken', 'Eén extra per gezinslid']);
    if (pk && pk !== 'premium') L.push(['powerbank', '4× meer capaciteit']);
    if (pk) L.push(['basis', 'Tweede pakket voor de auto']);
    if (!pk && cart.length) L.push(['premium', 'Alles in één doos, gratis verzonden']);
    L.push(['radiosolar', 'Promo'], ['ehbo', '280 artikelen'], ['aanstekers', 'Vuur & warmte']);
    const u = new Set();
    L = L.filter(([k]) => P[k] && !P[k].soldout && !u.has(k) && u.add(k) && (!has(k) || ['basis', 'nooddeken', 'batterijen'].includes(k))).slice(0, 3);
    $('#drUp').style.display = cart.length && L.length ? '' : 'none';
    $('#upList').innerHTML = L.map(([k, w]) => `<div class="up"><a href="${url(k)}" class="up-i ${P[k].cut ? '' : 'ph'}"><img src="${pic(k)}" alt=""></a><div class="t"><b>${P[k].n}</b><em>${P[k].from ? 'v.a. ' : ''}${eur(P[k].p)}</em><span>${w}</span></div><button data-up="${k}">+ Voeg toe</button></div>`).join('');
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); add(a.dataset.add, 1, true, a.dataset.vid ? +a.dataset.vid : undefined); flash(a); return; }
    const q = e.target.closest('[data-q][data-key]');
    if (q) { const l = cart.find(x => x.key === q.dataset.key); if (!l) return; change(l.key, Math.max(0, l.q + +q.dataset.q)); return; }
    const r = e.target.closest('[data-rm]');
    if (r) { change(r.dataset.rm, 0); return; }
    const u = e.target.closest('[data-up]');
    if (u) { add(u.dataset.up, 1, false).then(() => toast(`${(P[nk(u.dataset.up)] || {}).n || 'Product'} toegevoegd`)); return; }
    const qa = e.target.closest('[data-qadd]');
    if (qa) { e.preventDefault(); add(qa.dataset.qadd); qa.classList.add('added'); setTimeout(() => qa.classList.remove('added'), 1500); }
  });
  function flash(b, txt = '✓ Toegevoegd') { if (!b.classList.contains('btn')) return; const t = b.innerHTML; b.classList.add('added'); b.innerHTML = txt; setTimeout(() => { b.classList.remove('added'); b.innerHTML = t; }, 1500); }
  $('#checkout') && $('#checkout').addEventListener('click', () => { location.href = ROOT + 'checkout'; });

  /* ---------- Toast ---------- */
  let tt; function toast(m) { const tEl = $('#toast'); if (!tEl) return; tEl.textContent = m; tEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => tEl.classList.remove('on'), 2600); }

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

  window.WV = { ROOT, LANG, BASE, I, $, $$, P, KEY, key, PACKS, SINGLES, R, eur, pic, photo, url, FREE, reduce, fine, add, addMany, refresh, variantOf, openCart, closeCart, toast, flash, cut, delivery, day, pad, reviewCard, initAcc, slider, sub, count, lines: () => cart.slice(), change, onCart: f => { hooks.push(f); f(sub(), count()); }, get lenis() { return lenis; } };
  cartData ? setCart(cartData) : refresh();
  addEventListener('pageshow', e => e.persisted && refresh());
})();
