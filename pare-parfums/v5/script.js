/* Paré Parfums — Version 5 (vanilla JS) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const usd = n => '$' + n.toLocaleString('en-US');

  /* prices are placeholders to confirm with the client */
  const P = {
    lueur: { name: 'Lueur', size: 'Eau de Parfum · 100 ml', price: 145, img: '../images/lueur-main.jpg' },
    ombre: { name: 'Ombre', size: 'Eau de Parfum · 100 ml', price: 145, img: '../images/ombre-main.jpg' },
    set: { name: 'The Set', size: 'Lueur & Ombre · 2 × 100 ml', price: 260, img: '../images/duo-pair.jpg' }
  };
  const FREE_SHIP = 75;

  /* announcement bar */
  const msgs = $$('.announce__msgs p'); let mi = 0, mt;
  const showMsg = d => { msgs[mi].classList.remove('is-on'); mi = (mi + d + msgs.length) % msgs.length; msgs[mi].classList.add('is-on'); clearInterval(mt); mt = setInterval(() => showMsg(1), 5000); };
  $$('[data-ann]').forEach(b => b.addEventListener('click', () => showMsg(+b.dataset.ann)));
  mt = setInterval(() => showMsg(1), 5000);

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

  /* bag */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('pare-v5-cart') || '[]').filter(i => P[i.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('pare-v5-cart', JSON.stringify(cart)); } catch (e) { } };
  const cartEl = $('#cart');
  function add(id, quiet) {
    const l = cart.find(i => i.id === id); l ? l.qty++ : cart.push({ id, qty: 1 });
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
    if (t.dataset.up) return add(t.dataset.up, true);
    const id = t.dataset.inc || t.dataset.dec || t.dataset.rm, l = cart.find(i => i.id === id); if (!l) return;
    if (t.dataset.inc) l.qty++; if (t.dataset.dec) l.qty--;
    if (t.dataset.rm || l.qty < 1) cart = cart.filter(i => i !== l);
    save(); render();
  });
  document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) add(b.dataset.add); });
  $('[data-checkout]').addEventListener('click', () => toast('Opens Shopify checkout in the live store'));
  render();

  /* newsletter */
  const nf = $('[data-news]');
  nf.addEventListener('submit', e => { e.preventDefault(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('input', nf).value.trim())) { nf.classList.add('is-err'); return; } nf.hidden = true; $('[data-news-ok]').hidden = false; });

  /* toast */
  const t = $('[data-toast]'); let tt;
  function toast(m) { t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2400); }

  /* Kind Words: left / right arrows */
  const q = $('[data-quotes]');
  if (q) {
    const figs = [...q.children], cnt = $('[data-rv-count]'), prev = $('[data-rv="-1"]'), next = $('[data-rv="1"]');
    const perView = () => Math.max(1, Math.round(q.clientWidth / figs[0].getBoundingClientRect().width));
    const sync = () => {
      const w = figs[0].getBoundingClientRect().width + parseFloat(getComputedStyle(q).columnGap || 0);
      const first = Math.round(q.scrollLeft / w), pv = perView();
      cnt.textContent = pv > 1 ? `${first + 1}–${Math.min(first + pv, figs.length)} of ${figs.length}` : `${first + 1} of ${figs.length}`;
      prev.disabled = q.scrollLeft < 4; next.disabled = q.scrollLeft > q.scrollWidth - q.clientWidth - 4;
    };
    $$('[data-rv]').forEach(b => b.addEventListener('click', () => q.scrollBy({ left: +b.dataset.rv * q.clientWidth, behavior: 'smooth' })));
    q.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    addEventListener('resize', sync); sync();
  }
})();
