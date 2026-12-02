/* Paré Parfums — Version 4 (shared by index, lueur and ombre pages) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const usd = n => '$' + n.toLocaleString('en-US');

  /* prices are placeholders to confirm with the client */
  const R = document.documentElement.dataset.root || '';   // '' on the homepage, '../' on product pages
  const I = R + '../images/';
  const P = {
    lueur: { name: 'Lueur', price: 145, size: 'Eau de Parfum · 100 ml', img: I + 'lueur-main.jpg', url: R + 'lueur/' },
    ombre: { name: 'Ombre', price: 145, size: 'Eau de Parfum · 100 ml', img: I + 'ombre-main.jpg', url: R + 'ombre/' },
    set: { name: 'The Set', price: 260, size: 'Lueur & Ombre · 2 × 100 ml', img: I + 'duo-pair.jpg', url: (R || './') + '#set' },
    discovery: { name: 'Discovery Set', price: 28, size: '2 × 5 ml · Lueur & Ombre', img: I + 'lueur-box.jpg' },
    wrap: { name: 'Gift Wrapping', price: 8, size: 'Linen ribbon & card', img: I + 'ombre-box.jpg' }
  };
  const FREE_SHIP = 75;

  /* header shadow + gentle fade-in */
  const header = $('#header');
  addEventListener('scroll', () => header.classList.toggle('is-scrolled', scrollY > 10), { passive: true });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .1 });
  $$('.fade').forEach(el => io.observe(el));

  /* drawers */
  const overlay = $('[data-overlay]'); let openEl = null;
  const open = el => { if (openEl) openEl.classList.remove('is-open'); openEl = el; el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); overlay.classList.add('is-on'); document.body.classList.add('is-locked'); };
  const close = () => { if (!openEl) return; openEl.classList.remove('is-open'); openEl.setAttribute('aria-hidden', 'true'); openEl = null; overlay.classList.remove('is-on'); document.body.classList.remove('is-locked'); };
  $$('[data-open]').forEach(b => b.addEventListener('click', () => open($('#' + b.dataset.open))));
  overlay.addEventListener('click', close);
  addEventListener('keydown', e => e.key === 'Escape' && close());
  document.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });

  /* bag — shared across all pages via localStorage */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('pare-v4-cart') || '[]').filter(i => P[i.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('pare-v4-cart', JSON.stringify(cart)); } catch (e) { } };
  const cartEl = $('#cart');
  function add(id, qty = 1, quiet) {
    const l = cart.find(i => i.id === id); l ? l.qty += qty : cart.push({ id, qty });
    save(); render();
    if (quiet) toast(`${P[id].name} added`); else open(cartEl);
  }
  function render() {
    const n = cart.reduce((s, i) => s + i.qty, 0), sub = cart.reduce((s, i) => s + P[i.id].price * i.qty, 0);
    $$('[data-count]').forEach(c => c.textContent = n);
    $('[data-count-text]').textContent = n ? `(${n})` : '';
    $('[data-subtotal]').textContent = usd(sub);
    cartEl.classList.toggle('has-items', n > 0);
    const left = FREE_SHIP - sub;
    $('[data-ship-text]').textContent = left > 0 ? `You're ${usd(left)} away from free shipping` : 'Your order ships free';
    $('[data-ship-bar]').style.width = Math.min(100, sub / FREE_SHIP * 100) + '%';
    $('[data-items]').innerHTML = cart.map(i => {
      const p = P[i.id], name = p.url ? `<a href="${p.url}">${p.name}</a>` : p.name;
      return `<div class="citem"><img src="${p.img}" alt="">
        <div><div class="citem__top"><div><h4>${name}</h4><small>${p.size}</small></div><span>${usd(p.price * i.qty)}</span></div>
        <div class="citem__ctrl"><div class="qty"><button data-dec="${i.id}" aria-label="Decrease"><svg><use href="#i-minus"/></svg></button><span>${i.qty}</span><button data-inc="${i.id}" aria-label="Increase"><svg><use href="#i-plus"/></svg></button></div>
        <button class="citem__rm" data-rm="${i.id}">Remove</button></div></div></div>`;
    }).join('');
    const has = new Set(cart.map(i => i.id)), ups = [];
    if (!has.has('set')) {
      if (has.has('lueur') && !has.has('ombre')) ups.push(['ombre', 'Its evening counterpart']);
      else if (has.has('ombre') && !has.has('lueur')) ups.push(['lueur', 'Its daytime counterpart']);
      else if (!has.has('lueur') && !has.has('ombre')) ups.push(['set', 'Both scents · save $30']);
    }
    if (!has.has('discovery')) ups.push(['discovery', '2 × 5 ml for travel']);
    if (!has.has('wrap')) ups.push(['wrap', 'Linen ribbon & card']);
    $('[data-upsells]').innerHTML = ups.slice(0, 2).map(([id, s]) => `<div class="ucard"><img src="${P[id].img}" alt=""><div><b>${P[id].name} · ${usd(P[id].price)}</b><small>${s}</small></div><button data-up="${id}">Add</button></div>`).join('');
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
  const gift = $('[data-gift]'), msg = $('[data-gift-msg]');
  gift.addEventListener('change', () => { msg.hidden = !gift.checked; if (gift.checked) msg.focus(); });
  $('[data-checkout]').addEventListener('click', () => toast('Opens Shopify checkout in the live store'));
  render();

  /* product page: quantity, add, sticky bar */
  let qty = 1;
  $$('[data-q]').forEach(b => b.addEventListener('click', () => { qty = Math.max(1, qty + +b.dataset.q); $('[data-qty]').textContent = qty; }));
  const pdpAdd = $('[data-add-pdp]');
  if (pdpAdd) {
    pdpAdd.addEventListener('click', () => { add(pdpAdd.dataset.addPdp, qty); qty = 1; $('[data-qty]').textContent = 1; });
    const bar = $('[data-sticky]'), buy = $('[data-buy]');
    new IntersectionObserver(([e]) => bar.classList.toggle('is-on', !e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 }).observe(buy);
  }
  $$('[data-review]').forEach(b => b.addEventListener('click', () => toast('Reviews are collected by the reviews app in the live store')));

  /* home reviews: one at a time */
  const rv = $$('[data-rv] .rv');
  if (rv.length) {
    let ri = 0, timer;
    const show = d => {
      rv[ri].classList.remove('is-on'); ri = (ri + d + rv.length) % rv.length; rv[ri].classList.add('is-on');
      $('[data-rv-count]').textContent = `${ri + 1} / ${rv.length}`;
      clearInterval(timer); timer = setInterval(() => show(1), 6500);
    };
    $('[data-rv-prev]').addEventListener('click', () => show(-1));
    $('[data-rv-next]').addEventListener('click', () => show(1));
    timer = setInterval(() => show(1), 6500);
  }

  /* newsletter */
  $$('[data-news]').forEach(nf => nf.addEventListener('submit', e => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('input', nf).value.trim())) { nf.classList.add('is-err'); return; }
    nf.hidden = true; $('[data-news-ok]').hidden = false;
  }));

  /* toast */
  const t = $('[data-toast]'); let tt;
  function toast(m) { t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2400); }
})();
