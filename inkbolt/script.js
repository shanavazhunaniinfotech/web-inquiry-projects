(() => {
const B = document.body.dataset.base, home = document.body.dataset.page === 'home';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const P = window.INK, byH = Object.fromEntries(P.map(p => [p.h, p]));
const rs = n => '₹' + n.toLocaleString('en-IN');
const img = (p, i = 1, s = '-s') => `${B}assets/p/${p.h}-${i}${s}.webp`;
const url = p => `${B}product/?p=${p.h}`;
const CATS = [['best','Best sellers'],['sleeves','Sleeves'],['spiritual','Spiritual'],['small','Small'],['packs','Packs'],['japanese','Japanese & anime'],['nature','Animals & nature'],['all','All designs']];

/* ---------- offer: buy 2 get 1, buy 3 get 2, buy 4 get 3. The cheapest are free ---------- */
const TIERS = [[3, 1], [5, 2], [7, 3]];
const freeCount = n => TIERS.reduce((f, [at, free]) => n >= at ? free : f, 0);
function price(units) {
  const u = units.map((x, i) => ({ ...x, i })).sort((a, b) => a.p - b.p);
  const free = u.slice(0, freeCount(u.length));
  const sub = u.reduce((t, x) => t + x.p, 0), save = free.reduce((t, x) => t + x.p, 0);
  return { n: u.length, sub, save, total: sub - save, free: new Set(free.map(x => x.i)) };
}
function nudge(n) {
  const next = TIERS.find(([at]) => n < at);
  if (!n) return 'Add 3 tattoos and the cheapest is free';
  if (!next) return 'You have 3 free tattoos, our biggest offer';
  const got = freeCount(n);
  return `Add ${next[0] - n} more to get ${next[1]} free${got ? ` (you have ${got} free now)` : ''}`;
}

/* ---------- bag ---------- */
const KEY = 'inkbolt-mobile-bag';
let bag = [];
try { bag = (JSON.parse(localStorage.getItem(KEY)) || []).filter(l => byH[l.h]?.v[l.v] && l.q > 0); } catch {}
const Q = new URLSearchParams(location.search);
if (Q.get('bag') === 'demo') bag = [{ h: 'lord-shivas-damru-trishul', v: 0, q: 1 }, { h: 'mahadev-portrait', v: 0, q: 1 }];
const units = () => bag.flatMap(l => Array.from({ length: l.q }, () => ({ h: l.h, v: l.v, p: byH[l.h].v[l.v].p })));
function add(h, v = 0, q = 1) {
  const l = bag.find(x => x.h === h && x.v === v);
  if (l) l.q += q; else if (q > 0) bag.push({ h, v, q });
  bag = bag.filter(x => x.q > 0);
  try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch {}
  draw();
}

/* ---------- shared page furniture ---------- */
const I = { menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', find: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>', bag: '<path d="M5 8h14l1 12.5H4zM8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5"/>', x: '<path d="m6 6 12 12M18 6 6 18"/>' };
const ico = (k, label, attr) => `<button class="ico" type="button" aria-label="${label}" ${attr}><svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>${k === 'bag' ? '<b></b>' : ''}</button>`;
$('#top').outerHTML = `<div class="promo">Buy 2, get 1 free. Applied in your bag.</div>
<header class="bar"><div class="bar-in"><div>${ico('menu', 'Menu', 'data-open="menu"')}</div>
<a href="${B || './'}" aria-label="Inkbolt home"><img src="${B}assets/logo.webp" width="177" height="82" alt="Inkbolt"></a>
<div class="end">${ico('find', 'Search', 'data-open="find"')}${ico('bag', 'Bag', 'data-open="bag" id="bag-btn"')}</div></div></header>`;
$('#end').outerHTML = `<footer class="foot"><div class="wrap"><img src="${B}assets/logo.webp" width="177" height="82" alt="Inkbolt">
<ul><li><a href="https://wa.me/917977538481">WhatsApp us</a></li><li><a href="https://www.instagram.com/inkbolt.in/">Instagram</a></li><li><a href="mailto:support@inkbolt.in">Email support</a></li><li><a href="${B || './'}#faq">Help</a></li></ul>
<p>Design concept for Inkbolt. Checkout is switched off.</p></div></footer>
${home ? '<button class="bagbar" type="button" data-open="bag"></button>' : ''}
<dialog class="side bag" id="bag" aria-labelledby="bag-h"></dialog>
<dialog class="side left menu" id="menu" aria-label="Menu"><div class="dh"><h2>Shop</h2>${ico('x', 'Close menu', 'data-close')}</div>
<nav><ul>${CATS.map(([k, t]) => `<li><a href="${B || './'}?style=${k}#shop" data-cat="${k}">${t}</a></li>`).join('')}<li><a href="${B || './'}#how" data-close>How it works</a></li></ul></nav></dialog>
<dialog class="find" id="find" aria-label="Search"><form role="search"><input type="search" placeholder="Try dragon, om, butterfly" aria-label="Search designs" autocomplete="off">${ico('x', 'Close search', 'data-close')}</form><div class="hits" aria-live="polite"></div></dialog>`;

const card = p => `<article class="card"><a href="${url(p)}"><div class="ph"><img src="${img(p)}" width="440" height="440" loading="lazy" alt="${p.t} tattoo"><img src="${img(p, p.n)}" width="440" height="440" loading="lazy" alt=""></div><h3>${p.t}</h3></a>
<small>${p.v[0].s} · ${p.r} reviews</small>
<div class="row"><div><span class="price">${rs(p.v[0].p)}</span>${p.v[0].c > p.v[0].p ? `<br><s style="margin:0">${rs(p.v[0].c)}</s>` : ''}</div><button class="add" type="button" data-add="${p.h}" aria-label="Add ${p.t} to bag">Add</button></div></article>`;

/* ---------- bag drawer ---------- */
function upsells() {
  const inBag = new Set(bag.map(l => l.h)), cats = new Set(bag.flatMap(l => byH[l.h].c).filter(c => c !== 'best'));
  const u = units(), now = price(u).total;
  return P.filter(p => !inBag.has(p.h) && !p.k)
    .map(p => ({ p, extra: price([...u, { p: p.v[0].p }]).total - now, m: p.c.filter(c => cats.has(c)).length + (p.c.includes('best') ? .5 : 0) }))
    .sort((a, b) => b.m - a.m || a.p.v[0].p - b.p.v[0].p).slice(0, 3);
}
function draw() {
  const u = units(), t = price(u), D = $('#bag');
  $('#bag-btn b').textContent = t.n || '';
  $('#bag-btn').setAttribute('aria-label', `Bag, ${t.n} item${t.n === 1 ? '' : 's'}`);
  const bar = $('.bagbar');
  if (bar) {
    bar.classList.toggle('on', t.n > 0); document.body.classList.toggle('has-bar', t.n > 0);
    bar.innerHTML = `<span><strong>${t.n} in bag · ${rs(t.total)}</strong><small>${nudge(t.n).replace(/ \(.*/, '')}</small></span><em>View bag</em>`;
  }
  if (window.pdpDraw) window.pdpDraw(t.n);
  const keep = $('.scroll', D)?.scrollTop || 0, f = document.activeElement, fk = D.contains(f) && f.dataset.k;
  let i = 0;
  const lines = bag.map((l, k) => {
    const p = byH[l.h], v = p.v[l.v]; let fr = 0;
    for (let j = 0; j < l.q; j++) if (t.free.has(i++)) fr++;
    const full = v.p * l.q, pay = full - fr * v.p;
    return `<div class="line"><a href="${url(p)}"><img src="${img(p)}" alt="" width="78" height="96"></a><div><h3>${p.t}</h3><small>${v.s}</small><br>
<div class="qty"><button type="button" data-q="-1" data-i="${k}" data-k="m${l.h}${l.v}" aria-label="${l.q > 1 ? 'One less' : 'Remove'} ${p.t}">−</button><b>${l.q}</b><button type="button" data-q="1" data-i="${k}" data-k="p${l.h}${l.v}" aria-label="One more ${p.t}">+</button></div></div>
<div class="amt">${pay ? rs(pay) : ''}${fr ? `${pay ? '' : `<s>${rs(full)}</s>`}<span>${fr === l.q ? 'Free' : fr + ' free'}</span>` : ''}</div></div>`;
  }).join('');
  D.innerHTML = `<div class="dh"><h2 id="bag-h">Your bag${t.n ? ` (${t.n})` : ''}</h2>${ico('x', 'Close bag', 'data-close data-k="x"')}</div>
<div class="goal"><p aria-live="polite">${nudge(t.n)}</p><div class="track" aria-hidden="true">${Array.from({ length: 7 }, (_, j) => `<i class="${j < t.n ? 'on' : ''}"></i>`).join('')}</div>
<div class="ticks" aria-hidden="true">${Array.from({ length: 7 }, (_, j) => { const x = TIERS.find(a => a[0] === j + 1); return `<span class="${x && t.n >= x[0] ? 'on' : ''}">${x ? x[1] + ' free' : ''}</span>`; }).join('')}</div></div>
<div class="scroll">${t.n ? `${lines}<div class="ups"><h3>Goes well with these</h3><div class="ups-row">${upsells().map(({ p, extra }) => `<div class="up"><a href="${url(p)}" tabindex="-1" aria-hidden="true"><img src="${img(p)}" alt="" width="120" height="150"></a><strong>${p.t}</strong><p>${extra < p.v[0].p ? `<b>${extra ? `+${rs(extra)}` : 'Free'}</b> <s>${rs(p.v[0].p)}</s>` : rs(p.v[0].p)}</p><button type="button" data-add="${p.h}" data-in="1" data-k="u" aria-label="Add ${p.t}">Add</button></div>`).join('')}</div></div>`
    : `<div class="empty"><h3>Nothing here yet</h3><p>Best sellers are a good place to start.</p><a class="btn btn-main" href="${B || './'}?style=best#shop" data-cat="best">Shop best sellers</a></div>`}</div>
${t.n ? `<div class="pay">${t.save ? `<div><span>Subtotal</span><span>${rs(t.sub)}</span></div><div class="save"><span>${freeCount(t.n)} free tattoo${freeCount(t.n) > 1 ? 's' : ''}</span><span>−${rs(t.save)}</span></div>` : ''}<div class="tot"><span>Total</span><span>${rs(t.total)}</span></div><button class="btn btn-main" type="button" id="checkout" data-k="c">Checkout</button><p id="pay-note" role="status">${t.total >= 499 ? 'Free shipping included.' : `Add ${rs(499 - t.total)} more for free shipping.`} 5% off when you pay online.</p></div>` : ''}`;
  $('.scroll', D).scrollTop = keep;
  if (fk) ($(`[data-k="${fk}"]`, D) || $('[data-close]', D)).focus({ preventScroll: true });
}

/* ---------- clicks ---------- */
const open = id => { const d = $('#' + id); if (!d.open) d.showModal(); if (id === 'find') { search(''); $('input', d).focus(); } };
document.addEventListener('click', e => {
  const t = e.target;
  if (t.matches('dialog')) return t.close();
  const el = t.closest('[data-open],[data-close],[data-add],[data-q],[data-cat],#checkout'); if (!el) return;
  const d = el.dataset;
  if (d.open) open(d.open);
  if ('close' in d) el.closest('dialog').close();
  if (d.q) add(bag[d.i].h, bag[d.i].v, +d.q);
  if (d.add) {
    add(d.add);
    if (!d.in) { el.textContent = 'Added'; el.classList.add('ok'); clearTimeout(el.t); el.t = setTimeout(() => { el.textContent = 'Add'; el.classList.remove('ok'); }, 1400); if (!home) open('bag'); }
  }
  if (d.cat && home) { e.preventDefault(); $$('dialog[open]').forEach(x => x.close()); pick(d.cat); $('#shop').scrollIntoView(); }
  if (el.id === 'checkout') $('#pay-note').textContent = 'This is a design preview, so checkout is switched off.';
});
function search(q) {
  const w = q.trim().toLowerCase();
  const r = w ? P.filter(p => (p.t + ' ' + p.c.join(' ') + ' ' + p.d).toLowerCase().includes(w)).sort((a, b) => b.t.toLowerCase().includes(w) - a.t.toLowerCase().includes(w)) : P.slice(0, 6);
  $('.hits').innerHTML = r.length ? r.slice(0, 12).map(p => `<a href="${url(p)}"><img src="${img(p)}" alt="" width="56" height="66"><div><h3>${p.t}</h3><small>${p.v[0].s}</small></div><span>${rs(p.v[0].p)}</span></a>`).join('') : '<p>No designs match that. Try “sleeve”, “trishul” or “butterfly”.</p>';
}
$('#find input').addEventListener('input', e => search(e.target.value));
$('#find form').addEventListener('submit', e => e.preventDefault());

/* ---------- reviews (word for word from inkbolt.in) and FAQs ---------- */
const R = [[7, 'Great experience I had an superb experience with these tattoo just go for it ❤️', 'Devkr.'], [16, 'tattoo looks just like permanent tattoo love it and great product will buy many more soon', 'Gautam'], [23, 'the quality of the ink is by-far the best I have ever come across. it’s super easy to use and the tattoo stays for good 10 days without smudging or bleeding.', 'Ayushi Gupta'], [22, 'yeh armband tattoo dekh ke sab shock ho gaye Inkbolt ne kamaal kar diya', 'Aakash'], [13, 'Great packaging to prevent the tattoo sheets from getting damaged in transit. Instructions included how to apply and you also get an additional mini tattoo for patch test.', 'Saurav Mitra'], [24, 'The designs are minimal, super aesthetic. I wore them and got sooo many compliments', 'Dr. Bindiya'], [25, 'It’s my First 12 hrs...and looks so Stunning,still Fresh', 'Dipam']];
$$('[data-reviews]').forEach(x => x.innerHTML = R.map(([n, q, a]) => `<figure class="rev"><img src="${B}assets/review-${n}.webp" width="600" height="600" loading="lazy" alt="Customer photo from ${a}"><blockquote>${q}</blockquote><figcaption><span class="stars" aria-label="5 out of 5 stars">★★★★★</span> ${a}, verified</figcaption></figure>`).join(''));
const APPLY = '<ol><li><b>Prep.</b> Shave the area, clean it with the primer wipe for 10 seconds and let it dry.</li><li><b>Press.</b> Peel off the film, place the tattoo face down and press firmly.</li><li><b>Wet and peel.</b> Soak the back with the wipe, then gently lift the paper. For large tattoos use a damp cloth.</li><li><b>Wait.</b> It looks light at first and darkens over 24–48 hours. Avoid sweat, scrubbing and tight clothes until then.</li></ol>';
const SHIP = '<p>Standard delivery takes 3–7 business days across India. Hyperfast delivery takes 24–48 hours for eligible pincodes. Free shipping over ₹499.</p>';
const acc = a => a.map(([q, t]) => `<details><summary>${q}</summary><div>${t}</div></details>`).join('');
$$('[data-faq]').forEach(x => x.innerHTML = acc([['How long does it last?', '<p>Up to 2 weeks. It depends on where you wear it, how you apply it and your daily activity.</p>'], ['Is it safe for my skin?', '<p>Yes. The ink is organic and fruit-based, and it is lab-tested. Every order includes a mini tattoo, so you can do a patch test first.</p>'], ['How do I apply it?', APPLY], ['When will my order arrive?', SHIP], ['Can I remove it early?', '<p>Yes. Use a mild body scrub or a loofah daily. It fades naturally as your skin renews.</p>']]));

/* ---------- home ---------- */
let pick = () => {};
if (home) {
  let cat = CATS.some(c => c[0] === Q.get('style')) ? Q.get('style') : 'best', all = false;
  const grid = () => {
    const list = cat === 'all' ? P : P.filter(p => p.c.includes(cat)), cap = matchMedia('(min-width:900px)').matches ? 8 : 6;
    $('#shop-h').textContent = CATS.find(c => c[0] === cat)[1];
    $('#chips').innerHTML = CATS.map(([k, t]) => `<button class="chip" type="button" data-c="${k}" aria-pressed="${k === cat}">${t}</button>`).join('');
    $('#grid').innerHTML = (all ? list : list.slice(0, cap)).map(card).join('');
    const rest = all ? 0 : list.length - cap;
    $('#more').textContent = rest > 0 ? `Show ${rest} more` : `See all ${P.length} designs`;
    $('#more').hidden = cat === 'all' && rest <= 0;
    $('#more').onclick = () => { const n = $$('#grid .card').length; if (rest > 0) all = true; else { cat = 'all'; all = true; } grid(); $$('#grid .card a')[rest > 0 ? n : 0]?.focus({ preventScroll: rest > 0 }); if (rest <= 0) $('#shop').scrollIntoView(); };
  };
  pick = c => { cat = c; all = false; grid(); const on = $('.chip[aria-pressed=true]'), box = $('#chips'); box.scrollLeft = on.offsetLeft - box.offsetLeft - 18; };
  $('#chips').addEventListener('click', e => { const c = e.target.closest('[data-c]'); if (c) { pick(c.dataset.c); $('.chip[aria-pressed=true]').focus({ preventScroll: true }); } });
  pick(cat);
  $('#style-tiles').innerHTML = ['spiritual', 'sleeves', 'small', 'nature', 'japanese', 'packs'].map(k => `<button type="button" data-cat="${k}"><img src="assets/style-${k}.webp" width="560" height="560" loading="lazy" alt=""><span>${CATS.find(c => c[0] === k)[1]}</span></button>`).join('');

  const SET = ['tiger-sleeve', 'mahadev-portrait', 'snake', 'lord-shivas-damru-trishul', 'soaring-butterflies', 'minimalist-butterfly', 'antah-asti-prarambh'];
  const drawSet = n => {
    const s = SET.slice(0, n).map(h => byH[h]).sort((a, b) => b.v[0].p - a.v[0].p), t = price(s.map(p => ({ p: p.v[0].p })));
    $('#seg').innerHTML = TIERS.map(([a, f]) => `<button type="button" data-n="${a}" aria-pressed="${a === n}">${a} tattoos<small>pay for ${a - f}</small></button>`).join('');
    $('#set-row').innerHTML = s.map((p, i) => `<li class="${t.free.has(i) ? 'free' : ''}"><img src="${img(p)}" width="200" height="266" loading="lazy" alt="${p.t}"><span>${t.free.has(i) ? 'Free' : rs(p.v[0].p)}</span></li>`).join('');
    $('#set-sum').innerHTML = `<strong>${rs(t.total)}</strong> <s>${rs(t.sub)}</s> You save ${rs(t.save)}`;
    $('#set-add').textContent = `Add these ${n} to bag`;
    $('#set-add').onclick = () => { s.forEach(p => add(p.h)); open('bag'); };
  };
  $('#seg').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) { drawSet(+b.dataset.n); $(`#seg [data-n="${b.dataset.n}"]`).focus(); } });
  drawSet(3);

  const c = $('#compare'), r = $('input', c), set = v => c.style.setProperty('--x', v + '%');
  r.addEventListener('input', () => { r.used = 1; set(r.value); });
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) new IntersectionObserver((es, o) => { if (!es[0].isIntersecting) return; o.disconnect(); const t0 = performance.now(); (function f(t) { if (r.used) return; const k = Math.min(1, Math.max(0, (t - t0) / 1800)); set(r.value = 50 + 32 * Math.sin(k * Math.PI * 2) * (1 - k * .3)); if (k < 1) requestAnimationFrame(f); })(t0); }, { threshold: .6 }).observe(c);
} else {
/* ---------- product ---------- */
  const p = byH[Q.get('p')] || P[0]; let v = 0;
  document.title = `${p.t} | Inkbolt`;
  $('#p-title').textContent = $('#s-title').textContent = p.t;
  $('#gal').innerHTML = Array.from({ length: p.n }, (_, i) => `<img class="${i === p.n - 1 ? 'art' : ''}" src="${img(p, i + 1, '')}" width="900" height="900" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} alt="${p.t} tattoo, ${i === p.n - 1 ? 'the design' : i ? 'another view' : 'worn on skin'}">`).join('');
  $('#dots').innerHTML = '<i></i>'.repeat(p.n);
  const dot = () => { const g = $('#gal'), k = Math.round(g.scrollLeft / g.clientWidth); $$('#dots i').forEach((d, i) => d.classList.toggle('on', i === k)); };
  $('#gal').addEventListener('scroll', dot, { passive: true }); dot();
  const info = () => {
    const x = p.v[v], off = Math.round((1 - x.p / x.c) * 100);
    $('#p-meta').textContent = `${x.s} · ${p.r} reviews`;
    $('#p-price').innerHTML = `${rs(x.p)}${x.c > x.p ? `<s>${rs(x.c)}</s>` : ''}${off > 0 ? `<span>${off}% off</span>` : ''}`;
    $('#s-price').textContent = rs(x.p);
    $('#p-sizes').innerHTML = p.v.length > 1 ? p.v.map((y, i) => `<button class="chip" type="button" data-v="${i}" aria-pressed="${i === v}">${y.s}</button>`).join('') : '';
  };
  $('#p-sizes').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) { v = +b.dataset.v; info(); $(`#p-sizes [data-v="${v}"]`).focus(); trio(); } });
  window.pdpDraw = n => { $('#p-offer').textContent = n ? nudge(n) : 'Buy 2, get 1 free on any designs'; };
  const buy = () => { add(p.h, v); open('bag'); };
  $('#p-add').onclick = $('#s-add').onclick = buy;
  $('#p-acc').innerHTML = acc([['About this design', `<p>${p.d}</p>`], ['How to apply', APPLY], ['Delivery and returns', SHIP + '<p>Free 7-day returns.</p>'], ['What’s in the kit', `<img src="${B}assets/kit.webp" width="800" height="800" loading="lazy" alt="Inkbolt kit: envelope, tattoo, primer wipe and wipe" style="border-radius:12px">`]]);
  const near = P.filter(x => x !== p && !x.k).map(x => [x, x.c.filter(c => p.c.includes(c)).length]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  const mates = near.slice().sort((a, b) => (b.c.some(c => c !== 'best' && p.c.includes(c)) - a.c.some(c => c !== 'best' && p.c.includes(c))) || a.v[0].p - b.v[0].p).slice(0, 2);
  const trio = () => {
    const s = [{ q: p, v }, ...mates.map(q => ({ q, v: 0 }))], t = price(s.map(x => ({ p: x.q.v[x.v].p })));
    $('#trio').innerHTML = s.map(({ q, v }, i) => `<li><a href="${url(q)}"><img src="${img(q)}" width="300" height="400" loading="lazy" alt=""><h3>${q.t}</h3></a><p>${t.free.has(i) ? `<span class="free">Free</span> <s>${rs(q.v[v].p)}</s>` : rs(q.v[v].p)}</p></li>`).join('');
    $('#trio-sum').innerHTML = `<strong>${rs(t.total)}</strong> <s>${rs(t.sub)}</s> for all three`;
    $('#trio-add').textContent = 'Add all three to bag';
    $('#trio-add').onclick = () => { s.forEach(x => add(x.q.h, x.v)); open('bag'); };
  };
  info(); trio();
  $('#related').innerHTML = near.filter(x => !mates.includes(x)).slice(0, 4).map(card).join('');
  const st = $('#sticky');
  new IntersectionObserver(([e]) => { const on = !e.isIntersecting; st.classList.toggle('on', on); st.inert = !on; document.body.classList.toggle('has-bar', on); }).observe($('#p-add'));
}
draw();
if (Q.get('bag')) open('bag');
})();
