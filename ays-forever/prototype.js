/* ===== AYS Forever — prototype overview: device preview ===== */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const PAGES = {
    home: { src: 'home/index.html', url: 'aysforever.com',
      jumps: [['hero', 'Hero slider'], ['personalize', 'Personalizer'], ['occasions', 'Occasions'], ['shop', 'Bestsellers'], ['finder', 'Gift finder'], ['reviews', 'Reviews'], ['faq', 'FAQ']] },
    pdp: { src: 'product/index.html', url: 'aysforever.com/products/forever-love-knot-necklace',
      jumps: [['product', 'Personalizer'], ['bundle', 'Gift set'], ['why', 'Made to order'], ['reviews', 'Reviews'], ['faq', 'FAQ'], ['related', 'Related']] },
  };
  const DEV = {
    desktop: { w: 1440, h: 900, sb: 0 },
    ipad: { w: 820, h: 1180, sb: 24 },
    mobile: { w: 390, h: 844, sb: 50 },
  };

  const stage = $('#stage'), device = $('#device'), screen = $('#screen'), frame = $('#frame'), loading = $('#loading');
  const S = { page: 'home', dev: 'desktop' };
  let pending = null;

  /* ---------- sizing ---------- */
  function layout() {
    const d = DEV[S.dev];
    const avail = stage.clientWidth;
    const maxH = Math.max(420, Math.min(innerHeight * 0.78, 820));
    let scale;
    if (S.dev === 'desktop') scale = Math.min(avail, 1180) / d.w;
    else if (S.dev === 'ipad') scale = Math.min(maxH / d.h, (avail - (avail < 640 ? 24 : 44)) / d.w, 0.8);
    else scale = Math.min(maxH / d.h, (avail - 26) / d.w, 0.92);
    const w = Math.round(d.w * scale), h = Math.round(d.h * scale);
    screen.style.width = w + 'px'; screen.style.height = h + 'px';
    screen.style.setProperty('--s', scale);
    screen.style.setProperty('--sb', d.sb * scale + 'px');
    // status bar on phone / tablet sits above the page, like a real device
    frame.style.width = d.w + 'px'; frame.style.height = (d.h - d.sb) + 'px';
    frame.style.top = d.sb * scale + 'px';
    frame.style.transform = `scale(${scale})`;
  }
  addEventListener('resize', layout);

  /* ---------- page / device ---------- */
  function setDevice(dev) {
    S.dev = dev;
    device.className = 'device device--' + dev;
    $$('.seg--dev button').forEach(b => b.classList.toggle('is-on', b.dataset.dev === dev));
    layout();
  }
  function setPage(page, hash) {
    const changed = page !== S.page || !frame.dataset.loaded;
    S.page = page;
    $$('.seg--page button').forEach(b => b.classList.toggle('is-on', b.dataset.page === page));
    $('#urlTxt').textContent = PAGES[page].url;
    $('#openFull').href = PAGES[page].src;
    $('#jump').innerHTML = PAGES[page].jumps.map(([id, t]) => `<button data-to="${id}">${t}</button>`).join('');
    if (changed) {
      loading.classList.remove('off');
      frame.dataset.loaded = '';
      frame.src = PAGES[page].src + (hash ? '#' + hash : '');
    }
    return changed;
  }
  frame.addEventListener('load', () => {
    frame.dataset.loaded = '1';
    setTimeout(() => loading.classList.add('off'), 250);
    if (pending) { const p = pending; pending = null; setTimeout(() => act(p), 450); }
  });

  // scroll inside the preview (works when the pages share an origin, falls back to a hash link)
  function jumpTo(id) {
    try {
      const doc = frame.contentDocument, el = doc && doc.getElementById(id);
      if (!el) throw 0;
      const win = frame.contentWindow;
      win.scrollTo({ top: el.getBoundingClientRect().top + win.scrollY - (id === 'hero' ? 200 : 70), behavior: 'smooth' });
    } catch (e) { frame.src = PAGES[S.page].src + '#' + id; }
  }
  function openCart() {
    try {
      const A = frame.contentWindow.AYS, n = frame.contentDocument.getElementById('cartCount');
      // show the cart with a sample personalized necklace so the upsells make sense
      if (n && n.textContent.trim() === '0') A.addToCart('knot', [['Style', 'Heart'], ['Finish', '18k Yellow Gold Finish'], ['Engraving', 'Sophia (Script)'], ['Card', 'To my Wife, “Every love story…”'], ['Box', 'LED luxury box']], 59.90);
      else A.openCart();
    } catch (e) { /* not reachable when opened from the file system */ }
  }
  function act({ jump, cart }) { if (jump) jumpTo(jump); if (cart) setTimeout(openCart, jump ? 700 : 0); }

  function show({ page, dev, jump, cart, scroll = true }) {
    if (dev) setDevice(dev);
    const changed = setPage(page, jump);
    if (changed) pending = { cart };
    else act({ jump, cart });
    if (scroll) $('#preview').scrollIntoView({ behavior: 'smooth' });
  }

  /* ---------- wiring ---------- */
  $$('.seg--dev button').forEach(b => b.addEventListener('click', () => setDevice(b.dataset.dev)));
  $$('.seg--page button').forEach(b => b.addEventListener('click', () => show({ page: b.dataset.page, scroll: false })));
  $('#jump').addEventListener('click', e => { const b = e.target.closest('[data-to]'); if (b) jumpTo(b.dataset.to); });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-show]'); if (!b) return;
    show({ page: b.dataset.show, dev: b.dataset.dev, jump: b.dataset.jump, cart: !!b.dataset.cart });
  });

  setDevice('desktop');
  setPage('home');
})();
