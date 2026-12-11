/* Paré Parfums — V6 shared script (Home, Shop, About Us, Lueur, Ombre) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const usd = n => '$' + n.toLocaleString('en-US');
  const R = document.documentElement.dataset.root || '';
  const I = R + '../images/';

  /* prices are placeholders to confirm with the client */
  const P = {
    lueur: { name: 'Lueur', size: 'Eau de Parfum · 100 ml', price: 145, img: I + 'lueur-main.jpg' },
    ombre: { name: 'Ombre', size: 'Eau de Parfum · 100 ml', price: 145, img: I + 'ombre-main.jpg' },
    set: { name: 'The Set', size: 'Lueur & Ombre · 2 × 100 ml', price: 260, img: I + 'duo-pair.jpg' }
  };
  const FREE_SHIP = 75;

  /* announcement */
  const msgs = $$('.announce__msgs p'); let mi = 0, mt;
  const showMsg = d => { msgs[mi].classList.remove('is-on'); mi = (mi + d + msgs.length) % msgs.length; msgs[mi].classList.add('is-on'); clearInterval(mt); mt = setInterval(() => showMsg(1), 5500); };
  $$('[data-ann]').forEach(b => b.addEventListener('click', () => showMsg(+b.dataset.ann)));
  mt = setInterval(() => showMsg(1), 5500);

  /* header */
  const header = $('#header');
  addEventListener('scroll', () => header.classList.toggle('is-scrolled', scrollY > 10), { passive: true });

  /* drawers */
  const overlay = $('[data-overlay]'); let openEl = null;
  const open = el => { if (openEl) openEl.classList.remove('is-open'); openEl = el; el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); overlay.classList.add('is-on'); document.body.classList.add('is-locked'); };
  const close = () => { if (!openEl) return; openEl.classList.remove('is-open'); openEl.setAttribute('aria-hidden', 'true'); openEl = null; overlay.classList.remove('is-on'); document.body.classList.remove('is-locked'); };
  $$('[data-open]').forEach(b => b.addEventListener('click', () => open($('#' + b.dataset.open))));
  overlay.addEventListener('click', close);
  addEventListener('keydown', e => e.key === 'Escape' && close());
  document.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });

  /* bag — shared across pages */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('pare-v6-cart') || '[]').filter(i => P[i.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('pare-v6-cart', JSON.stringify(cart)); } catch (e) { } };
  const cartEl = $('#cart');
  function add(id, qty = 1, quiet) {
    const l = cart.find(i => i.id === id); l ? l.qty += qty : cart.push({ id, qty });
    save(); render(); quiet ? toast(`${P[id].name} added to bag`) : open(cartEl);
  }
  function render() {
    const n = cart.reduce((s, i) => s + i.qty, 0), sub = cart.reduce((s, i) => s + P[i.id].price * i.qty, 0);
    $$('[data-count]').forEach(c => c.textContent = n);
    $('[data-count-text]').textContent = n ? `(${n})` : '';
    $('[data-subtotal]').textContent = usd(sub);
    cartEl.classList.toggle('has-items', n > 0);
    const left = FREE_SHIP - sub;
    $('[data-ship-text]').textContent = left > 0 ? `You're ${usd(left)} away from free shipping` : 'You qualify for free shipping';
    $('[data-ship-bar]').style.width = Math.min(100, sub / FREE_SHIP * 100) + '%';
    $('[data-items]').innerHTML = cart.map(i => { const p = P[i.id]; return `<div class="citem"><img src="${p.img}" alt="">
      <div><div class="citem__top"><span>${p.name}<small>${p.size}</small></span><span>${usd(p.price * i.qty)}</span></div>
      <div class="citem__ctrl"><div class="qty"><button data-dec="${i.id}" aria-label="Decrease"><svg><use href="#i-minus"/></svg></button><span>${i.qty}</span><button data-inc="${i.id}" aria-label="Increase"><svg><use href="#i-plus"/></svg></button></div>
      <button class="citem__rm" data-rm="${i.id}">Remove</button></div></div></div>`; }).join('');
    const has = new Set(cart.map(i => i.id)), ups = [];
    if (!has.has('set')) {
      if (has.has('lueur') && !has.has('ombre')) ups.push(['ombre', 'The evening counterpart']);
      else if (has.has('ombre') && !has.has('lueur')) ups.push(['lueur', 'The daytime counterpart']);
      if (!has.has('lueur') || !has.has('ombre')) ups.push(['set', 'Both scents · save $30']);
    }
    $('[data-upsells]').innerHTML = ups.map(([id, s]) => `<div class="ucard"><img src="${P[id].img}" alt=""><div><b>${P[id].name} · ${usd(P[id].price)}</b><small>${s}</small></div><button data-up="${id}">Add</button></div>`).join('');
    $('[data-upsell-wrap]').hidden = !ups.length;
  }
  cartEl.addEventListener('click', e => {
    const t = e.target.closest('[data-inc],[data-dec],[data-rm],[data-up]'); if (!t) return;
    if (t.dataset.up) return add(t.dataset.up, 1, true);
    const id = t.dataset.inc || t.dataset.dec || t.dataset.rm, l = cart.find(i => i.id === id); if (!l) return;
    if (t.dataset.inc) l.qty++; if (t.dataset.dec) l.qty--;
    if (t.dataset.rm || l.qty < 1) cart = cart.filter(i => i !== l);
    save(); render();
  });
  document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) add(b.dataset.add); });
  $('[data-checkout]').addEventListener('click', () => toast('Opens Shopify checkout in the live store'));
  render();

  /* product page: gallery + quantity */
  const main = $('[data-main]');
  $$('[data-thumb]').forEach(b => b.addEventListener('click', () => { $$('[data-thumb]').forEach(x => x.classList.toggle('is-on', x === b)); main.src = b.dataset.thumb; }));
  let qty = 1;
  $$('[data-q]').forEach(b => b.addEventListener('click', () => { qty = Math.max(1, qty + +b.dataset.q); $('[data-qty]').textContent = qty; }));
  $$('[data-add-pdp]').forEach(b => b.addEventListener('click', () => { add(b.dataset.addPdp, qty); qty = 1; const q = $('[data-qty]'); if (q) q.textContent = 1; }));

  /* FAQ: one open at a time */
  $$('.faq .acc details').forEach(d => d.addEventListener('toggle', () => { if (d.open) $$('.faq .acc details').forEach(o => o !== d && (o.open = false)); }));

  /* newsletter */
  const nf = $('[data-news]');
  if (nf) nf.addEventListener('submit', e => { e.preventDefault(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('input', nf).value.trim())) { nf.classList.add('is-err'); return; } nf.hidden = true; $('[data-news-ok]').hidden = false; });

  /* placeholders for live-store features */
  $$('[data-toast-msg]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); toast(b.dataset.toastMsg); }));

  /* toast */
  const t = $('[data-toast]'); let tt;
  function toast(m) { t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2400); }
})();

/* hero slideshow: auto-advance every 5s, never pauses */
(() => {
  const slides = [...document.querySelectorAll('.hero__slide')], dots = [...document.querySelectorAll('.hero__dot')];
  if (slides.length < 2) return;
  let i = 0, t;
  const go = n => {
    slides[i].classList.remove('is-on'); dots[i].classList.remove('is-on');
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('is-on'); void dots[i].offsetWidth; dots[i].classList.add('is-on');
    clearInterval(t); t = setInterval(() => go(i + 1), 5000);
  };
  dots.forEach((d, n) => d.addEventListener('click', () => go(n)));
  t = setInterval(() => go(i + 1), 5000);
})();

/* product page: floating bar, size options, scroll-driven notes, related slider bar */
(() => {
  const bar = document.querySelector('[data-pdx-bar]');
  if (!bar) return;
  requestAnimationFrame(() => setTimeout(() => bar.classList.add('is-on'), 450));
  const btn = bar.querySelector('[data-add-pdp]'), price = bar.querySelector('[data-pdx-price]');
  bar.querySelectorAll('input[name="pdx-opt"]').forEach(r => r.addEventListener('change', () => {
    btn.dataset.addPdp = r.value; price.textContent = '$' + r.dataset.price;
  }));
  const sec = document.querySelector('[data-notes]');
  if (sec) {
    const items = [...sec.querySelectorAll('[data-note]')], pics = [...sec.querySelectorAll('.pdx-notes__r img')], prog = [...sec.querySelectorAll('.pdx-notes__prog i')];
    let cur = 0;
    const set = n => { if (n === cur) return; cur = n; [items, pics, prog].forEach(g => g.forEach((el, k) => el.classList.toggle('is-on', k === n))); };
    const onScroll = () => {
      if (innerWidth <= 900) return;
      const r = sec.getBoundingClientRect(), span = r.height - innerHeight;
      const t = Math.min(Math.max(-r.top / span, 0), .999);
      set(Math.floor(t * items.length));
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    items.forEach((li, k) => li.querySelector('button').addEventListener('click', () => {
      if (innerWidth <= 900) return;
      const top = sec.getBoundingClientRect().top + scrollY, span = sec.offsetHeight - innerHeight;
      scrollTo({ top: top + span * (k + .5) / items.length, behavior: 'smooth' });
    }));
  }
  const row = document.querySelector('[data-also]'), ab = document.querySelector('[data-also-bar]');
  if (row && ab) row.addEventListener('scroll', () => { const m = row.scrollWidth - row.clientWidth; ab.style.transform = `translateX(${m ? row.scrollLeft / m * 200 : 0}%)`; }, { passive: true });
})();
