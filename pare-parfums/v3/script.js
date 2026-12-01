/* Paré Parfums — Version 3 "Quiet" (vanilla JS) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const usd = n => '$' + n.toLocaleString('en-US');

  /* ---------- data (prices are placeholders to confirm with the client) ---------- */
  const P = {
    lueur: {
      name: 'Lueur', price: 145, size: 'Eau de Parfum · 100 ml', img: '../images/lueur-main.jpg', qv: '../images/lueur-notes.jpg',
      desc: 'A luminous floral. Pink grapefruit and blackcurrant open brightly, soften into rose and orange blossom, then settle as clean, warm skin.',
      notes: [['Top', 'Pink grapefruit, blackcurrant'], ['Heart', 'Rose, orange blossom'], ['Base', 'White musk, sandalwood']],
      wear: 'Best for daytime · 8–10 hours on skin'
    },
    ombre: {
      name: 'Ombre', price: 145, size: 'Eau de Parfum · 100 ml', img: '../images/ombre-main.jpg', qv: '../images/ombre-lifestyle.jpg',
      desc: 'A smoky, woody amber. Black pepper and bergamot at first, vetiver and soft incense at heart, and warm amber with tonka that lasts into the night.',
      notes: [['Top', 'Black pepper, bergamot'], ['Heart', 'Vetiver, incense'], ['Base', 'Amber, tonka bean']],
      wear: 'Best for evening · 10–12 hours on skin'
    },
    duo: { name: 'The Set', price: 260, size: 'Lueur & Ombre · 2 × 100 ml', img: '../images/duo-pair.jpg' },
    discovery: { name: 'Discovery Set', price: 28, size: '2 × 5 ml · Lueur & Ombre', img: '../images/lueur-box.jpg' },
    wrap: { name: 'Gift Wrapping', price: 8, size: 'Linen ribbon & card', img: '../images/ombre-box.jpg' }
  };
  const FREE_SHIP = 75;

  /* ---------- header + fade-in ---------- */
  const header = $('#header');
  addEventListener('scroll', () => header.classList.toggle('is-scrolled', scrollY > 10), { passive: true });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.fade').forEach(el => io.observe(el));

  /* ---------- scent toggle ---------- */
  let scent = 'lueur';
  const renderScent = id => {
    const p = P[id]; scent = id;
    $('[data-s-desc]').textContent = p.desc;
    $('[data-s-notes]').innerHTML = p.notes.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    $('[data-s-wear]').textContent = p.wear;
    $('[data-add-scent]').textContent = `Add ${p.name} to bag — ${usd(p.price)}`;
    $$('.sv').forEach(i => i.classList.toggle('is-on', i.dataset.sv === id));
    $$('[data-scent]').forEach(b => { b.classList.toggle('is-on', b.dataset.scent === id); b.setAttribute('aria-selected', b.dataset.scent === id); });
  };
  $$('[data-scent]').forEach(b => b.addEventListener('click', () => renderScent(b.dataset.scent)));
  $('[data-add-scent]').addEventListener('click', () => add(scent));
  $('[data-quickview-scent]').addEventListener('click', () => { const b = document.createElement('button'); b.dataset.quickview = scent; b.hidden = true; document.body.appendChild(b); b.click(); b.remove(); });
  renderScent('lueur');

  /* ---------- drawers ---------- */
  const overlay = $('[data-overlay]');
  let openEl = null;
  const open = el => { if (openEl) openEl.classList.remove('is-open'); openEl = el; el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); overlay.classList.add('is-on'); document.body.classList.add('is-locked'); };
  const close = () => { if (!openEl) return; openEl.classList.remove('is-open'); openEl.setAttribute('aria-hidden', 'true'); openEl = null; overlay.classList.remove('is-on'); document.body.classList.remove('is-locked'); };
  $$('[data-open]').forEach(b => b.addEventListener('click', () => open($('#' + b.dataset.open))));
  overlay.addEventListener('click', close);
  addEventListener('keydown', e => e.key === 'Escape' && close());
  document.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });

  /* ---------- cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('pare-v3-cart') || '[]').filter(i => P[i.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('pare-v3-cart', JSON.stringify(cart)); } catch (e) { } };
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
    $('[data-ship-text]').textContent = left > 0 ? `You're ${usd(left)} away from free shipping` : 'You have free US shipping';
    $('[data-ship-bar]').style.width = Math.min(100, sub / FREE_SHIP * 100) + '%';
    $('[data-items]').innerHTML = cart.map(i => {
      const p = P[i.id];
      return `<div class="citem"><img src="${p.img}" alt="">
        <div><div class="citem__top"><div><h4>${p.name}</h4><small>${p.size}</small></div><span>${usd(p.price * i.qty)}</span></div>
        <div class="citem__ctrl"><div class="qty"><button data-dec="${i.id}" aria-label="Decrease"><svg><use href="#i-minus"/></svg></button><span>${i.qty}</span><button data-inc="${i.id}" aria-label="Increase"><svg><use href="#i-plus"/></svg></button></div>
        <button class="citem__rm" data-rm="${i.id}">Remove</button></div></div></div>`;
    }).join('');
    const has = new Set(cart.map(i => i.id)), ups = [];
    if (!has.has('duo')) {
      if (has.has('lueur') && !has.has('ombre')) ups.push(['ombre', 'Its evening counterpart']);
      else if (has.has('ombre') && !has.has('lueur')) ups.push(['lueur', 'Its daytime counterpart']);
      else if (!has.has('lueur') && !has.has('ombre')) ups.push(['duo', 'Both scents · save $30']);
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

  /* ---------- quick view ---------- */
  let qvId = 'lueur';
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-quickview]'); if (!b) return;
    const p = P[qvId = b.dataset.quickview];
    const img = $('[data-qv-img]'); img.src = p.qv; img.alt = p.name;
    $('[data-qv-name]').textContent = p.name;
    $('[data-qv-price]').textContent = usd(p.price);
    $('[data-qv-desc]').textContent = p.desc;
    $('[data-qv-notes]').innerHTML = p.notes.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    open($('#qv'));
  });
  $('[data-qv-add]').addEventListener('click', () => add(qvId));

  /* ---------- newsletter ---------- */
  const nf = $('[data-news]');
  nf.addEventListener('submit', e => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('input', nf).value.trim())) { nf.classList.add('is-err'); return; }
    nf.hidden = true; $('[data-news-ok]').hidden = false;
  });

  /* ---------- toast ---------- */
  const t = $('[data-toast]'); let tt;
  function toast(m) { t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2400); }
})();
