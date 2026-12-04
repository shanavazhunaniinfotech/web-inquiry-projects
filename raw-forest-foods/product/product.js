/* RAW Forest Foods — product page concept */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const SUB = 0.20, FREE = 75;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IMG = '../img/';

  const P = {
    'manna-powder':   {line:'Forest Manna', name:'RAW Pine Pollen™ Powder', img:'p-manna-powder', forms:['powder'], sizes:[['70 g jar',29.95],['280 g pouch',79.95]]},
    'manna-capsules': {line:'Forest Manna', name:'RAW Pine Pollen™ Capsules', img:'p-manna-capsules', forms:['capsule'], sizes:[['120 ct',29.95]]},
    'manna-tincture': {line:'Forest Manna', name:'Pine Pollen Tincture', img:'p-manna-tincture', forms:['tincture'], sizes:[['2 fl oz',32.95],['4 fl oz',54.95]]},
    'aurum-tincture': {line:'Forest Aurum', name:'Pine Pollen Nectar Tincture', img:'p-aurum-tincture', forms:['tincture'], sizes:[['2 fl oz',44.95],['4 fl oz',75.95]]},
    'extract-powder': {line:'Forest Prana', name:'Pine Pollen Extract Powder', img:'p-extract-powder', forms:['powder'], sizes:[['70 g',36.95]]},
    'extract-capsules':{line:'Forest Prana', name:'Pine Pollen Extract Capsules', img:'p-extract-capsules', forms:['capsule'], sizes:[['120 ct',36.95]]},
    'elixir-tincture':{line:'Forest Prana', name:'Pine Pollen & Nettle Root Elixir Tincture', img:'p-elixir-tincture', forms:['tincture'], sizes:[['2 fl oz',32.95],['4 fl oz',54.95]]},
    'elixir-powder':  {line:'Forest Prana', name:'Pine Pollen & Nettle Root Elixir Powder', img:'p-elixir-powder', forms:['powder'], sizes:[['70 g',36.95]]},
    'elixir-capsules':{line:'Forest Prana', name:'Pine Pollen & Nettle Root Elixir Capsules', img:'p-elixir-capsules', forms:['capsule'], sizes:[['120 ct',36.95]]},
  };
  const full = id => `${P[id].line} ${P[id].name}`;
  const BUNDLES = { starter: { name: 'The Starter Ritual', meta: 'RAW Powder 70 g + Tincture 2 fl oz', img: 'p-manna-powder', base: 62.90, price: 53.47 } };

  /* ---------- gallery ---------- */
  const main = $('#galMain'), gm = $('.gal__main');
  $('.gal__thumbs').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.getAttribute('aria-pressed') === 'true') return;
    $$('.gal__thumbs button').forEach(x => x.setAttribute('aria-pressed', x === b));
    main.classList.add('is-fade');
    setTimeout(() => { main.src = b.dataset.src; main.alt = b.dataset.alt; gm.classList.toggle('is-cover', b.dataset.fit === 'cover'); main.classList.remove('is-fade'); }, reduce ? 0 : 200);
  });

  /* ---------- buy box ---------- */
  let qty = 1;
  const st = () => ({ size: +$('input[name=size]:checked').value, sub: $('input[name=plan]:checked').value === 'sub' });
  function paint() {
    const { size, sub } = st(), base = P['manna-powder'].sizes[size][1], each = sub ? base * (1 - SUB) : base;
    $('#pSub').innerHTML = `<s>${money(base)}</s>${money(base * (1 - SUB))}`;
    $('#pOnce').textContent = money(base);
    $('#addPrice').textContent = money(each * qty);
    $('#qN').textContent = qty;
    const gap = FREE - (cartSubtotal() + each * qty);
    $('#shipHint').textContent = gap > 0 ? `Add ${money(gap)} more for free US shipping` : '✓ This order ships free in the US';
    $('#sbarMeta').textContent = `${P['manna-powder'].sizes[size][0]} · ${sub ? 'Subscribe −20% · ' : ''}${money(each)}`;
  }
  $$('input[name=size],input[name=plan]').forEach(i => i.addEventListener('change', paint));
  $('#qMinus').addEventListener('click', () => { qty = Math.max(1, qty - 1); paint(); });
  $('#qPlus').addEventListener('click', () => { qty = Math.min(20, qty + 1); paint(); });
  const addMain = btn => { const { size, sub } = st(); addItem('manna-powder', size, sub, qty); flashBtn(btn); };
  $('#addMain').addEventListener('click', e => addMain(e.currentTarget));
  $('#sbarAdd').addEventListener('click', e => addMain(e.currentTarget));

  /* ---------- cart (shared with homepage via localStorage) ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('rff-cart') || '[]').filter(i => P[i.id] || BUNDLES[i.bundle]); } catch (_) {}
  const save = () => { try { localStorage.setItem('rff-cart', JSON.stringify(cart)); } catch (_) {} };
  const unit = i => i.bundle ? BUNDLES[i.bundle].price : P[i.id].sizes[i.size][1] * (i.sub ? 1 - SUB : 1);
  const listUnit = i => i.bundle ? BUNDLES[i.bundle].base : P[i.id].sizes[i.size][1];
  const cartSubtotal = () => cart.reduce((s, i) => s + unit(i) * i.qty, 0);

  function addItem(id, size = 0, sub = false, n = 1) {
    const f = cart.find(i => i.id === id && i.size === size && i.sub === sub && !i.bundle);
    f ? f.qty += n : cart.push({ id, size, sub, qty: n });
    afterAdd(full(id));
  }
  function addBundle(key) {
    const f = cart.find(i => i.bundle === key);
    f ? f.qty++ : cart.push({ bundle: key, qty: 1 });
    afterAdd(BUNDLES[key].name);
  }
  function afterAdd(name) {
    save(); render(); openCart();
    const n = $('#cartCount'); n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump');
    toast(`Added — ${name}`);
  }

  const UPS = [
    ['manna-tincture', 'Evening dose · pairs with the powder'],
    ['manna-capsules', 'Same RAW pollen, no measuring'],
    ['elixir-tincture', '4.96★ · pollen + nettle root'],
    ['extract-capsules', 'Extract strength in a capsule'],
    ['aurum-tincture', 'Our most concentrated nectar'],
    ['manna-powder', 'Where most people begin'],
  ];
  function renderUpsells() {
    const inCart = new Set(cart.flatMap(i => i.bundle ? ['manna-powder', 'manna-tincture'] : [i.id]));
    const formsIn = new Set([...inCart].flatMap(id => P[id].forms));
    let list = UPS.filter(([id]) => !inCart.has(id));
    list.sort((a, b) => (P[a[0]].forms.some(f => formsIn.has(f)) ? 1 : 0) - (P[b[0]].forms.some(f => formsIn.has(f)) ? 1 : 0));
    const sub = cartSubtotal(), gap = FREE - sub;
    if (gap > 0 && sub > 0) list.sort((a, b) => Math.abs(P[a[0]].sizes[0][1] - gap) - Math.abs(P[b[0]].sizes[0][1] - gap));
    $('#upsellRail').innerHTML = list.slice(0, 4).map(([id, why]) => `
      <div class="up"><img src="${IMG}${P[id].img}.webp" alt="" loading="lazy" width="200" height="200">
        <b>${full(id)}</b><span class="up__why">${gap > 0 && sub > 0 && P[id].sizes[0][1] >= gap ? 'Unlocks free shipping' : why}</span>
        <div class="up__row"><span>${money(P[id].sizes[0][1])}</span><button class="up__add" data-add="${id}" aria-label="Add ${full(id)}">+</button></div></div>`).join('');
  }
  function render() {
    const count = cart.reduce((s, i) => s + i.qty, 0), sub = cartSubtotal();
    const saved = cart.reduce((s, i) => s + (listUnit(i) - unit(i)) * i.qty, 0);
    $('#cartCount').textContent = count;
    $('#cartHdCount').textContent = `${count} item${count === 1 ? '' : 's'}`;
    $('#cart').classList.toggle('is-empty', !count);
    $('#cartItems').innerHTML = cart.map((i, k) => {
      const b = i.bundle && BUNDLES[i.bundle], p = !b && P[i.id];
      return `<li class="ci" data-k="${k}">
        <div class="ci__img"><img src="${IMG}${b ? b.img : p.img}.webp" alt="" width="80" height="80"></div>
        <div><p class="ci__name">${b ? b.name : full(i.id)}</p>
          <p class="ci__meta">${b ? b.meta : p.sizes[i.size][0]}</p>
          ${b ? '<span class="ci__sub is-on">Bundle · 15% off</span>' : `<button class="ci__sub ${i.sub ? 'is-on' : ''}" data-act="sub">${i.sub ? '↻ Subscribed · save 20%' : '+ Subscribe & save 20%'}</button>`}</div>
        <div class="ci__right"><p class="ci__price">${listUnit(i) !== unit(i) ? `<s>${money(listUnit(i) * i.qty)}</s>` : ''}${money(unit(i) * i.qty)}</p>
          <div class="qty"><button data-act="dec" aria-label="Decrease">−</button><span>${i.qty}</span><button data-act="inc" aria-label="Increase">+</button></div>
          <button class="ci__rm" data-act="rm">Remove</button></div></li>`;
    }).join('');
    $('#cartSub').textContent = money(sub);
    $('#saveRow').hidden = saved < 0.01;
    $('#cartSave').textContent = money(saved);
    const gap = FREE - sub;
    $('#ship').classList.toggle('is-free', gap <= 0);
    $('#shipMsg').innerHTML = gap <= 0 ? '🌲 You\'ve unlocked <b style="color:inherit">free shipping</b>' : `You're <b>${money(gap)}</b> away from free shipping`;
    $('#shipFill').style.width = Math.min(100, (sub / FREE) * 100) + '%';
    renderUpsells(); paint();
  }
  $('#cartItems').addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const i = cart[+b.closest('.ci').dataset.k];
    if (b.dataset.act === 'inc') i.qty++;
    if (b.dataset.act === 'dec') i.qty--;
    if (b.dataset.act === 'rm') i.qty = 0;
    if (b.dataset.act === 'sub') i.sub = !i.sub;
    cart = cart.filter(x => x.qty > 0); save(); render();
  });

  const cartEl = $('#cart'), scrim = $('#scrim');
  let lastFocus;
  function openCart() {
    lastFocus = document.activeElement;
    cartEl.classList.add('is-on'); scrim.classList.add('is-on'); cartEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('#cartClose').focus({ preventScroll: true }), 100);
  }
  function closeCart() {
    cartEl.classList.remove('is-on'); scrim.classList.remove('is-on'); cartEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; lastFocus?.focus?.({ preventScroll: true });
  }
  $('#cartBtn').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  addEventListener('keydown', e => {
    if (e.key === 'Escape') closeCart();
    if (e.key === 'Tab' && cartEl.classList.contains('is-on')) {
      const f = $$('button,a,input,textarea', cartEl).filter(x => x.offsetParent);
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
      else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
    }
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]'); if (a) { addItem(a.dataset.add); flashBtn(a); }
    const b = e.target.closest('[data-add-bundle]'); if (b) { addBundle(b.dataset.addBundle); flashBtn(b); }
  });
  $('#giftToggle').addEventListener('change', e => { $('#giftNote').hidden = !e.target.checked; });
  $('#checkoutBtn').addEventListener('click', () => toast('Demo — this would go to WooCommerce checkout'));

  function flashBtn(b) {
    if (!b.classList.contains('btn')) return;
    const t = b.innerHTML; b.classList.add('is-added'); b.textContent = 'Added ✓';
    setTimeout(() => { b.classList.remove('is-added'); b.innerHTML = t; paint(); }, 1400);
  }
  let tt;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2200); }
  render();

  /* ---------- header + mobile nav ---------- */
  const hdr = $('#hdr'), burger = $('#burger'), mnav = $('#mnav');
  burger.addEventListener('click', () => { const on = mnav.classList.toggle('is-on'); burger.setAttribute('aria-expanded', on); });
  $$('a', mnav).forEach(a => a.addEventListener('click', () => { mnav.classList.remove('is-on'); burger.setAttribute('aria-expanded', false); }));
  const ann = $$('#announceTrack p'); let ai = 0;
  if (!reduce) setInterval(() => { const cur = ann[ai]; cur.classList.remove('is-on'); cur.classList.add('is-out'); ai = (ai + 1) % ann.length; ann[ai].classList.remove('is-out'); ann[ai].classList.add('is-on'); setTimeout(() => cur.classList.remove('is-out'), 600); }, 4200);

  /* sticky bar: show once the main button scrolls away */
  const sbar = $('#sbar'), addBtn = $('#addMain');
  const onScroll = () => {
    hdr.classList.toggle('is-stuck', scrollY > 40);
    const r = addBtn.getBoundingClientRect();
    const nearEnd = innerHeight + scrollY > document.documentElement.scrollHeight - 500;
    sbar.classList.toggle('is-on', r.bottom < 0 && !nearEnd);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* jump nav highlight */
  const links = $$('.jump a'), map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const a = map.get(e.target.id); if (!a) return;
    links.forEach(x => x.classList.toggle('is-on', x === a));
    a.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
  }), { rootMargin: '-45% 0px -50% 0px' });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });

  /* ---------- “Why this layout” notes ---------- */
  $$('[data-note]').forEach(sec => {
    const [n, title, body] = sec.dataset.note.split('|');
    const d = document.createElement('div'); d.className = 'cro-note';
    d.innerHTML = `<div class="cro-note__in"><span class="cro-note__n">${n}</span><b>${title}</b>${body}</div>`;
    const w = $('.wrap', sec); w ? sec.insertBefore(d, w) : sec.prepend(d);
  });
  const nb = $('#notesBtn');
  const setNotes = on => { document.body.classList.toggle('notes-on', on); nb.setAttribute('aria-pressed', on); nb.lastChild.textContent = on ? ' Hide notes' : ' Why this layout'; };
  nb.addEventListener('click', () => setNotes(!document.body.classList.contains('notes-on')));
  if (/[?&]notes=1/.test(location.search)) setNotes(true);
})();
