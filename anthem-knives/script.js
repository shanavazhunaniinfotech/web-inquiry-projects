(() => {
  const S = window.STORE, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const img = n => `img/${n}.webp`, usd = n => '$' + (n % 1 ? n.toFixed(2) : n.toLocaleString('en-US'));
  const okMail = v => /^\S+@\S+\.\S{2,}$/.test(v.trim());

  /* ---------- sparks: the one effect, used for the headline cut and add to cart ---------- */
  function sparker(cv) {
    const c = cv.getContext('2d'); let p = [], run = false, W, H;
    const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); };
    size(); addEventListener('resize', size);
    const tick = () => {
      c.clearRect(0, 0, W, H); c.lineCap = 'round'; c.globalCompositeOperation = 'lighter';
      p = p.filter(s => s.l > 0);
      for (const s of p) {
        s.vy += .28; s.vx *= .985; s.x += s.vx; s.y += s.vy; s.l -= s.d;
        c.strokeStyle = `rgba(255,${120 + s.l * 110 | 0},${s.l * 90 | 0},${Math.min(1, s.l * 1.4)})`; c.lineWidth = s.w;
        c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x - s.vx * 2.2, s.y - s.vy * 2.2); c.stroke();
      }
      p.length ? requestAnimationFrame(tick) : (run = false, c.clearRect(0, 0, W, H));
    };
    return (x, y, n, dir = 0, spread = Math.PI, pow = 9) => {
      if (calm) return;
      for (let i = 0; i < n; i++) { const a = dir + (Math.random() - .5) * spread, v = Math.random() * pow + 1.5; p.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, d: .018 + Math.random() * .035, w: Math.random() * 1.8 + .6 }); }
      if (!run) { run = true; requestAnimationFrame(tick); }
    };
  }
  const fxCv = document.createElement('canvas'); fxCv.className = 'fx'; fxCv.setAttribute('aria-hidden', 'true'); document.body.append(fxCv);
  const fx = sparker(fxCv);
  const burst = el => { const r = el.getBoundingClientRect(); fx(r.left + r.width / 2, r.top + 4, 46, -Math.PI / 2, 2.4, 11); };

  if (!calm) document.fonts.ready.then(() => {
    const cv = $('#heroSparks'), sp = sparker(cv), t0 = performance.now(), lines = $$('.hero h1 .ln');
    const ease = t => 1 - Math.pow(1 - t, 2.4);
    (function go(now) {
      const o = cv.getBoundingClientRect(), t = now - t0;
      lines.forEach((l, i) => { const k = (t - i * 450) / 700; if (k > 0 && k < 1) { const r = l.getBoundingClientRect(), rg = document.createRange(); rg.selectNodeContents(l); const w = rg.getBoundingClientRect().width; sp(r.left - o.left + w * ease(k), r.top - o.top + r.height * .75, 7, -2.5, 1.5, 8); } });
      if (t < 1300) requestAnimationFrame(go);
    })(t0);
  });

  /* ---------- toast ---------- */
  let tt; const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3800); };

  /* ---------- Mule finish: one state, shown in the hero, product block and sticky bar ---------- */
  let cur = 'sts-black';
  const variant = () => S.mule.find(v => v.id === cur);
  const label = id => { const [b, h] = id.split('-'); return `${S.blades[b]} / ${S.handles[h]}`; };
  const picks = $('.picks');
  picks.innerHTML = S.mule.map(v => `<button type="button" data-v="${v.id}" style="left:${v.x}%" aria-label="${label(v.id)}${v.stock ? '' : ', sold out'}"></button>`).join('');
  $('[data-blades]').innerHTML = Object.entries(S.blades).map(([k, n]) => `<button type="button" data-b="${k}">${n}</button>`).join('');
  $('[data-handles]').innerHTML = Object.entries(S.handles).map(([k, n]) => `<button type="button" data-h="${k}" aria-label="${n} handle" title="${n}" style="background-image:url(${img('mule-blk-' + k)});background-position:66% 31%"></button>`).join('');

  const adds = $$('.adds input');
  function paint(swap) {
    const v = variant(), [b, h] = cur.split('-');
    $('.shelf').style.setProperty('--x', v.x + '%');
    $$('[data-v]').forEach(e => e.setAttribute('aria-pressed', e.dataset.v === cur));
    $$('[data-finish]').forEach(e => e.textContent = label(cur));
    $$('[data-stock]').forEach(e => { e.className = 'stock' + (v.stock ? v.stock < 4 ? ' low' : '' : ' out'); e.textContent = v.stock ? v.stock < 4 ? `Only ${v.stock} left` : 'In stock' : 'Sold out'; });
    $$('[data-b]').forEach(e => e.setAttribute('aria-pressed', e.dataset.b === b));
    $$('[data-h]').forEach(e => { e.setAttribute('aria-pressed', e.dataset.h === h); e.classList.toggle('none', !S.mule.find(m => m.id === b + '-' + e.dataset.h).stock); });
    $('[data-blade-name]').textContent = S.blades[b]; $('[data-handle-name]').textContent = S.handles[h];
    const extra = adds.filter(a => a.checked).reduce((s, a) => s + (a.value === 'wax' ? 15 : 13), 0);
    $$('[data-buy-mule]').forEach(e => { const full = 'withAdds' in e.dataset; e.textContent = !v.stock ? 'Tell me when it is back' : full ? `Add to cart, ${usd(265 + extra)}` : e.closest('.sticky') ? 'Add, $265' : 'Add to cart'; });
    $('[data-sticky-img]').src = img('mule-' + cur);
    const box = $('.mule-img'), im = $('#muleImg');
    if (swap) { box.classList.add('sw'); const n = new Image(); n.onload = n.onerror = () => setTimeout(() => { im.src = n.src; im.alt = `Mule MK II, ${label(cur)}`; box.classList.remove('sw'); }, 180); n.src = img('mule-' + cur); }
  }
  const pick = id => { if (id !== cur) { cur = id; paint(true); } };
  document.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.v) pick(t.dataset.v);
    else if (t.dataset.b) pick(t.dataset.b + '-' + cur.split('-')[1]);
    else if (t.dataset.h) pick(cur.split('-')[0] + '-' + t.dataset.h);
    else if ('buyMule' in t.dataset) {
      if (!variant().stock) { showKnife('mule', label(cur)); $('#lineup').scrollIntoView(); return; }
      const list = ['mule:' + cur]; if ('withAdds' in t.dataset) adds.filter(a => a.checked).forEach(a => list.push(a.value === 'wax' ? 'wax:' : 'teklok:With hardware'));
      add(list, t);
    } else if (t.dataset.add) add([t.dataset.add], t);
  });
  adds.forEach(a => a.addEventListener('change', () => paint()));

  /* ---------- gear ---------- */
  $('[data-gear]').innerHTML = ['origin', 'workman', 'wax', 'teklok'].map(k => {
    const p = S.products[k];
    const act = p.sizes ? `<div class="g-s"><small>${p.prices ? 'Choose one to add it' : 'Tap your size to add it'}</small>${p.sizes.map(s => `<button type="button" data-add="${k}:${s}" aria-label="Add ${p.name}, ${s}">${s}${p.prices ? ', ' + usd(p.prices[s]) : ''}</button>`).join('')}</div>` : `<button class="btn gold" type="button" data-add="${k}:">Add to cart</button>`;
    return `<article class="g${p.sizes && !p.prices ? ' tall' : ''}"><div class="ph"><img src="${img(p.img)}" alt="${p.alt}" loading="lazy"><img src="${img(p.hover)}" alt="" loading="lazy"></div><div class="g-b"><h3>${p.name}<em>${p.from ? 'From ' : ''}${usd(p.price)}</em></h3><p>${p.text}</p>${act}</div></article>`;
  }).join('');

  /* ---------- lineup to scale ---------- */
  const rack = $('[data-rack]'); let job = 'all';
  rack.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<i class="tick" style="top:calc(var(--in)*${n});font-style:normal">${n}${n === 1 ? ' in.' : ''}</i>`).join('') +
    S.knives.map(k => `<button type="button" data-k="${k.id}" style="--l:${k.len}" aria-label="${k.name}, ${k.len} inches"><img src="${img('rack-' + k.id)}" height="1000" alt="" loading="lazy"><span>${k.name}</span></button>`).join('') +
    '<div class="bill">US dollar bill,<br>for size</div>';
  function showKnife(id, finish) {
    const k = S.knives.find(x => x.id === id), names = { edc: 'Everyday carry', hunt: 'Hunting', camp: 'Camp and wood', duty: 'Duty and defense' };
    const out = !k.live || finish;
    $$('[data-k]').forEach(e => e.setAttribute('aria-pressed', e.dataset.k === id));
    $('[data-kcard]').innerHTML = `<h3>${k.name}</h3><div class="kp"><b>${usd(k.price)}</b><span class="stock${out ? ' out' : ''}">${finish ? finish + ' sold out' : out ? 'Sold out' : 'In stock'}</span></div><p>${k.text}</p>
      <dl><div><dt>Good for</dt><dd>${k.jobs.map(j => names[j]).join(', ')}</dd></div><div><dt>Total length</dt><dd>${k.len} in.</dd></div><div><dt>Blade</dt><dd>${k.blade} ${k.shape.toLowerCase()}</dd></div><div><dt>Steel</dt><dd>${k.steel}</dd></div>${out ? '' : `<div><dt>In stock now</dt><dd>${S.mule.filter(m => m.stock).map(m => label(m.id)).join('<br>')}</dd></div>`}</dl>` +
      (out ? `<form novalidate data-notify="${k.name}${finish ? ' ' + finish : ''}"><label for="nem">Email me when it drops</label><input id="nem" type="email" autocomplete="email" placeholder="you@email.com" required><button class="btn gold">Tell me first</button><p class="msg" role="status"></p></form>` : '<a class="btn gold" href="#mule">Pick your finish</a>');
  }
  rack.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) showKnife(b.dataset.k); });
  $('.jobs').addEventListener('click', e => {
    const b = e.target.closest('[data-job]'); if (!b) return; job = b.dataset.job;
    $$('[data-job]').forEach(x => x.setAttribute('aria-pressed', x === b));
    const fit = S.knives.filter(k => job === 'all' || k.jobs.includes(job));
    $$('[data-k]').forEach(x => x.classList.toggle('off', !fit.some(k => k.id === x.dataset.k)));
    showKnife(fit[0].id);
  });

  /* ---------- forms (concept: nothing is sent) ---------- */
  document.addEventListener('submit', e => {
    e.preventDefault(); const f = e.target, i = $('input[type=email]', f), m = $('.msg', f), good = okMail(i.value);
    i.classList.toggle('bad', !good); i.setAttribute('aria-invalid', !good);
    if (!good) { m.textContent = 'That email does not look right. Please check it.'; i.focus(); return; }
    m.textContent = f.dataset.notify ? `You are on the list for the ${f.dataset.notify}.` : `You are in. Your gift: ${new FormData(f).get('gift')}.`;
    burst($('.btn', f)); i.value = '';
  });

  /* ---------- guarantee slider ---------- */
  const y = $('#yrs'), slide = () => { const n = +y.value; $('#yrsOut').textContent = n + (n === 1 ? ' year' : ' years'); $('#perYear').textContent = '$' + (265 / n).toFixed(2); y.style.setProperty('--f', (n - 1) / 39 * 100 + '%'); };
  y.addEventListener('input', slide); slide();

  /* ---------- reviews + faq ---------- */
  $('[data-reviews]').innerHTML = S.reviews.map(r => `<blockquote class="rq${r.big ? ' big' : ''}" style="margin-inline:0;margin-top:0"><div class="stars" role="img" aria-label="5 out of 5 stars">★★★★★</div><p>${r.t}</p>${r.t2 ? `<p>${r.t2}</p>` : ''}<footer>${r.n}${r.p ? `<span>${r.p}</span>` : ''}</footer></blockquote>`).join('');
  $('[data-faq]').innerHTML = S.faq.map(([q, a], i) => `<div class="${i ? '' : 'open'}"><h3 style="font:inherit;text-transform:none"><button type="button" aria-expanded="${!i}" aria-controls="fa${i}">${q}<i aria-hidden="true"></i></button></h3><div class="a" id="fa${i}"><p>${a}</p></div></div>`).join('');
  $('[data-faq]').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.closest('.acc>div'), was = d.classList.contains('open');
    $$('.acc>div').forEach(x => { const on = x === d && !was; x.classList.toggle('open', on); $('button', x).setAttribute('aria-expanded', on); });
  });

  /* ---------- cart ---------- */
  const KEY = 'anthem-cart'; let cart = {}; try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { }
  const info = key => {
    const [k, o] = key.split(/:(.*)/);
    if (k === 'mule') { const v = S.mule.find(m => m.id === o); return v && { name: 'Mule MK II', opt: label(o), price: 265, img: img('mule-' + o), max: v.stock }; }
    const p = S.products[k]; return p && { name: p.name, opt: o, price: p.prices ? p.prices[o] : p.price, img: img(p.img), max: 9 };
  };
  Object.keys(cart).forEach(k => { const i = info(k); if (!i || !i.price || !(cart[k] > 0)) delete cart[k]; });
  const has = k => Object.keys(cart).some(x => x.startsWith(k + ':'));
  function add(keys, from) {
    let capped = false;
    keys.forEach(k => { const m = info(k).max; if ((cart[k] || 0) >= m) capped = true; else cart[k] = (cart[k] || 0) + 1; });
    burst(from); draw(); const c = $('[data-count]'); c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');
    if (capped) toast('That is the last one, and it is already in your cart.');
    setTimeout(openCart, calm || from.closest('.cart') ? 0 : 380);
  }
  function draw() {
    localStorage.setItem(KEY, JSON.stringify(cart));
    const keys = Object.keys(cart), sub = keys.reduce((s, k) => s + info(k).price * cart[k], 0);
    $('[data-count]').textContent = keys.reduce((s, k) => s + cart[k], 0);
    const next = S.tiers.find(t => sub < t.at), n = S.tiers.length;
    let w = 100; if (next) { const i = S.tiers.indexOf(next), lo = i ? S.tiers[i - 1].at : 0; w = (i + (sub - lo) / (next.at - lo)) / n * 100; }
    if (!$('.track')) $('[data-tiers]').innerHTML = '<p></p><div class="track"><i style="width:0"></i></div><div class="tl"></div>';
    $('[data-tiers] p').innerHTML = next ? `<b>${usd(next.at - sub)}</b> away from ${next.name.toLowerCase().replace('tek-lok', 'Tek-Lok').replace('blade wax', 'Blade Wax')}` : 'You have unlocked every reward.';
    $('.track i').style.width = w + '%';
    $('.tl').innerHTML = S.tiers.map(t => `<span class="${sub >= t.at ? 'on' : ''}"><b>${t.name}</b>$${t.at}</span>`).join('');
    const gifts = S.tiers.filter(t => t.gift && sub >= t.at).map(t => ({ ...S.products[t.gift], n: S.products[t.gift].name }));
    $('[data-items]').innerHTML = keys.length ? keys.map(k => { const i = info(k); return `<li><img src="${i.img}" alt=""><div><b>${i.name}</b><small>${i.opt || ''}</small><div><span class="qty"><button type="button" data-q="-1" data-key="${k}" aria-label="One less ${i.name}">−</button><span>${cart[k]}</span><button type="button" data-q="1" data-key="${k}" aria-label="One more ${i.name}" ${cart[k] >= i.max ? 'disabled' : ''}>+</button></span></div></div><span class="pr">${usd(i.price * cart[k])}</span></li>`; }).join('') +
      gifts.map(g => `<li><img src="${img(g.img)}" alt=""><div><b>${g.n}</b><small>Your free gift</small></div><span class="pr">Free</span></li>`).join('')
      : '<li class="empty" style="display:block"><p>Nothing in here yet.</p><button class="btn ink" type="button" data-go="#mule">See the Mule MK II</button></li>';
    // upsells follow what is in the cart, and never offer something already earned as a gift
    const free = S.tiers.filter(t => t.gift && sub >= t.at).map(t => t.gift);
    const why = has('mule') ? { teklok: 'Wears your Mule on the belt', origin: 'Soft from day one', workman: 'Built for long shifts', wax: 'Keeps rust off the blade' } : { wax: 'Two minutes of care, no rust', teklok: 'Fits any Anthem Kydex sheath', origin: 'Soft from day one', workman: 'Built for long shifts' };
    const ups = Object.keys(why).filter(k => !has(k) && !free.includes(k)).slice(0, 2);
    $('[data-ups]').innerHTML = (keys.length && ups.length ? `<h3>${has('mule') ? 'Goes well with your knife' : 'Add to your order'}</h3>` + ups.map(k => { const p = S.products[k]; return `<div class="up"><img src="${img(p.img)}" alt=""><div><b>${p.name}</b><small>${why[k]}</small>${p.sizes ? `<select aria-label="Option for ${p.name}">${p.sizes.map((s, i) => `<option value="${s}" ${!p.prices && i === 2 ? 'selected' : ''}>${s}${p.prices ? ', ' + usd(p.prices[s]) : ''}</option>`).join('')}</select>` : ''}</div><button class="btn ink" type="button" data-up="${k}">Add${p.prices ? '' : ' ' + usd(p.price)}</button></div>`; }).join('') : '');
    $('[data-cartf]').innerHTML = keys.length ? `<div class="sub"><span>Subtotal</span><b>${usd(sub)}</b></div><button class="btn gold big" type="button" data-checkout>Check out</button><small>${has('mule') ? 'Your knife is covered by Carry On! for life.' : 'Tax and shipping are worked out at checkout.'}</small>` : '';
  }
  const cartEl = $('#cart'); let last;
  function openCart() { if (document.body.classList.contains('cart-open')) return; last = document.activeElement; cartEl.inert = false; document.body.classList.add('cart-open', 'lock'); $('.x').focus({ preventScroll: true }); }
  function closeCart() { if (!document.body.classList.contains('cart-open')) return; document.body.classList.remove('cart-open', 'lock'); cartEl.inert = true; last && last.focus({ preventScroll: true }); }
  document.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('[data-open-cart]')) openCart();
    if (t.closest('[data-close-cart]')) closeCart();
    const q = t.closest('[data-q]'); if (q) { const k = q.dataset.key; cart[k] += +q.dataset.q; if (cart[k] < 1) delete cart[k]; const sel = `[data-key="${k}"][data-q="${q.dataset.q}"]`; draw(); ($(sel) || $('.x')).focus({ preventScroll: true }); }
    const u = t.closest('[data-up]'); if (u) { const s = $('select', u.parentElement); add([u.dataset.up + ':' + (s ? s.value : '')], u); }
    const g = t.closest('[data-go]'); if (g) { closeCart(); $(g.dataset.go).scrollIntoView(); }
    if (t.closest('[data-checkout]')) toast('Design concept. On the live store this opens the Shopify checkout.');
  });

  /* ---------- menu, keys ---------- */
  const burger = $('.burger'), menu = on => { document.body.classList.toggle('nav-open', on); document.body.classList.toggle('lock', on); burger.setAttribute('aria-expanded', on); };
  burger.addEventListener('click', () => menu(burger.getAttribute('aria-expanded') !== 'true'));
  $('#nav').addEventListener('click', e => e.target.closest('a') && menu(false));
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCart(); if (document.body.classList.contains('nav-open')) menu(false); }
    if (e.key === 'Tab' && document.body.classList.contains('cart-open')) { const f = $$('button:not(:disabled),select,a[href]', cartEl), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });

  /* ---------- scroll: sticky bar, photo drift, reveals ---------- */
  const sticky = $('#sticky'), hide = new Set();
  const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? hide.add(e.target) : hide.delete(e.target)); const on = !hide.size; sticky.classList.toggle('on', on); sticky.inert = !on; });
  ['.hero', '.mule', '.drop', '.foot'].forEach(s => io.observe($(s)));
  const fig = $('.story-hero'), fi = $('img', fig);
  if (!calm) addEventListener('scroll', () => { const r = fig.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) fi.style.setProperty('--py', (-(innerHeight - r.top) / (innerHeight + r.height) * 10.5) + '%'); }, { passive: true });
  const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.three article,.years article').forEach((e, i) => { e.classList.add('rise'); e.style.transitionDelay = i % 3 * 90 + 'ms'; ro.observe(e); });

  /* ---------- design notes for the client: add ?notes=1 to the link ---------- */
  if (new URLSearchParams(location.search).has('notes')) $$('[data-note]').forEach(s => { const [h, t] = S.notes[s.dataset.note]; s.insertAdjacentHTML('beforeend', `<details class="note" open><summary>${h}</summary><p>${t}</p></details>`); });

  paint(); showKnife('mule'); draw();
})();
