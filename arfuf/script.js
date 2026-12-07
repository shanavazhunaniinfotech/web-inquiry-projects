/* Arfuf — design direction presentation + phone viewer */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ROOT = document.body.dataset.root || '';
  const SCREENS = [
    { k: 'home', r: '#/home', t: 'Home', d: 'Story hero, flash deals with countdown, boutique of the week, trending shelves, reviews' },
    { k: 'boutiques', r: '#/boutiques', t: 'Boutique directory', d: 'Search, category filter and sorting for 1,000+ shops' },
    { k: 'boutique', r: '#/b/noor-abayas', t: 'Boutique page', d: 'Immersive cover, stats, highlights, sticky tabs, owner story' },
    { k: 'product', r: '#/p/royal-oud', t: 'Product', d: 'Live viewers, low-stock bar, delivery countdown, Apple Pay, bundle deal' },
    { k: 'category', r: '#/c/perfume', t: 'Category', d: 'Switch between products and boutiques' },
    { k: 'search', r: '#/search?q=oud&tab=p', t: 'Search', d: 'Products and boutiques in one search' },
    { k: 'bag', r: '#/bag', t: 'Bag', d: 'Free-delivery + gift milestones, savings, add-ons, Apple Pay' },
    { k: 'checkout', r: '#/checkout', t: 'Checkout', d: 'Express Apple Pay/KNET, Kuwait address, promo code, guarantees' },
    { k: 'following', r: '#/following', t: 'Following', d: 'New arrivals from the boutiques you follow' },
    { k: 'account', r: '#/account', t: 'Account', d: 'Orders with tracking, language, notifications' },
    { k: 'cats', r: '#/cats', t: 'Categories', d: 'Every category with boutique and product counts' }
  ];
  const DESK = ['home', 'boutiques', 'boutique', 'product', 'category', 'checkout'];
  const V2 = new URLSearchParams(location.search).get('v') === '2';
  const shopUrl = (route, lang) => `${ROOT}website${V2 ? '-v2' : ''}/?lang=${lang}${route}`;

  /* reveal + nav */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 }) : null;
  $$('.rv').forEach(el => io ? io.observe(el) : el.classList.add('in'));
  const nav = $('#nav');
  if (nav) addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 10), { passive: true });

  /* ---------- gallery (presentation page) ---------- */
  const galM = $('#gal-m'), galD = $('#gal-d');
  let glang = 'ar';
  const lazy = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { const f = e.target; if (!f.src) f.src = f.dataset.src; lazy.unobserve(f); }
  }), { rootMargin: '300px' }) : null;
  function fit() {
    $$('.mini-scr').forEach(s => { const sc = $('.scaler', s); sc.style.transform = `scale(${s.clientWidth / 390})`; sc.style.height = (s.clientHeight / (s.clientWidth / 390)) + 'px'; });
    $$('.dmini').forEach(s => { const sc = $('.scaler', s); sc.style.transform = `scale(${s.clientWidth / 1440})`; });
  }
  function buildGallery() {
    if (!galM) return;
    galM.innerHTML = SCREENS.map(s => `<a class="shot" href="app/?s=${s.k}&lang=${glang}"><div class="mini"><div class="mini-scr"><div class="scaler"><iframe tabindex="-1" loading="lazy" data-src="${shopUrl(s.r, glang)}" title="${s.t}"></iframe></div></div></div>
      <div><h4>${s.t}</h4><p>${s.d}</p><span class="open">Open on phone <svg class="ico" style="width:14px;height:14px"><use href="#i-arrow"/></svg></span></div></a>`).join('');
    galD.innerHTML = DESK.map(k => { const s = SCREENS.find(x => x.k === k); return `<a class="shot" href="${shopUrl(s.r, glang)}"><div class="dmini"><div class="scaler"><iframe tabindex="-1" loading="lazy" data-src="${shopUrl(s.r, glang)}" title="${s.t}"></iframe></div></div>
      <div><h4>${s.t}</h4><p>${s.d}</p><span class="open">Open the website <svg class="ico" style="width:14px;height:14px"><use href="#i-arrow"/></svg></span></div></a>`; }).join('');
    $$('iframe[data-src]').forEach(f => lazy ? lazy.observe(f) : (f.src = f.dataset.src));
    fit();
  }
  if (galM) {
    buildGallery();
    addEventListener('resize', fit);
    $$('[data-view]').forEach(b => b.addEventListener('click', () => {
      $$('[data-view]').forEach(x => x.classList.toggle('on', x === b));
      galM.hidden = b.dataset.view !== 'm'; galD.hidden = b.dataset.view !== 'd'; fit();
    }));
    $$('[data-glang]').forEach(b => b.addEventListener('click', () => {
      glang = b.dataset.glang; $$('[data-glang]').forEach(x => x.classList.toggle('on', x === b)); buildGallery();
    }));
  }

  /* ---------- phone viewer page ---------- */
  const vf = $('#vframe');
  if (vf) {
    const qs = new URLSearchParams(location.search);
    let lang = qs.get('lang') === 'en' ? 'en' : 'ar';
    let cur = SCREENS.find(s => s.k === qs.get('s')) || SCREENS[0];
    if (innerWidth < 760) { location.replace(shopUrl(cur.r, lang)); return; }
    const list = $('#vlist');
    list.innerHTML = SCREENS.map((s, i) => `<button class="s" data-s="${s.k}"><i>${i + 1}</i>${s.t}</button>`).join('');
    const mark = route => { const m = SCREENS.find(s => route && route.split('?')[0] === s.r.split('?')[0]) || (route === '#/home' ? SCREENS[0] : null); $$('#vlist .s').forEach(b => b.classList.toggle('on', !!m && b.dataset.s === m.k)); if (m) $('#vnote').textContent = m.d; };
    const load = s => { cur = s; vf.src = shopUrl(s.r, lang); mark(s.r); history.replaceState(null, '', `?s=${s.k}&lang=${lang}${V2 ? '&v=2' : ''}`); };
    list.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) load(SCREENS.find(s => s.k === b.dataset.s)); });
    $$('[data-vlang]').forEach(b => { b.classList.toggle('on', b.dataset.vlang === lang); b.addEventListener('click', () => { lang = b.dataset.vlang; $$('[data-vlang]').forEach(x => x.classList.toggle('on', x === b)); load(cur); }); });
    $('#vweb').addEventListener('click', () => { location.href = shopUrl(cur.r, lang); });
    addEventListener('message', e => { if (e.data && typeof e.data.arfuf === 'string') mark(e.data.arfuf); });
    const ph = $('.v-phone');
    const scale = () => { const s = Math.min(1, (innerHeight - 120) / 868); ph.style.transform = `scale(${s})`; ph.style.marginBottom = `${-(1 - s) * 868}px`; };
    scale(); addEventListener('resize', scale);
    load(cur);
  }
})();
