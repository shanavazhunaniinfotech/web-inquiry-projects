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

const card = p => `<article class="card"><div class="pic"><a href="${url(p)}"><div class="ph"><img src="${img(p)}" width="440" height="440" loading="lazy" alt="${p.t} tattoo"><img src="${img(p, p.n)}" width="440" height="440" loading="lazy" alt=""></div></a><button class="add" type="button" data-add="${p.h}" aria-label="Add ${p.t} to bag">Add</button></div>
<div class="txt"><h3>${p.t}</h3><small>${p.v[0].s} · ${p.r} reviews</small><span class="price">${rs(p.v[0].p)}</span>${p.v[0].c > p.v[0].p ? `<s>${rs(p.v[0].c)}</s>` : ''}</div></article>`;

/* ---------- bag drawer ---------- */
function upsells() {
  const inBag = new Set(bag.map(l => l.h)), cats = new Set(bag.flatMap(l => byH[l.h].c).filter(c => c !== 'best'));
  const u = units(), now = price(u).total;
  return P.filter(p => !inBag.has(p.h) && !p.k)
    .map(p => ({ p, extra: price([...u, { p: p.v[0].p }]).total - now, m: p.c.filter(c => cats.has(c)).length + (p.c.includes('best') ? .5 : 0) }))
    .sort((a, b) => b.m - a.m || a.p.v[0].p - b.p.v[0].p).slice(0, 3);
}
let shown = 0;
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
    return `<div class="line"><a href="${url(p)}"><img src="${img(p)}" alt="" width="66" height="84"></a><div><h3>${p.t}</h3><small>${v.s}</small><br>
<div class="qty"><button type="button" data-q="-1" data-i="${k}" data-k="m${l.h}${l.v}" aria-label="${l.q > 1 ? 'One less' : 'Remove'} ${p.t}">−</button><b>${l.q}</b><button type="button" data-q="1" data-i="${k}" data-k="p${l.h}${l.v}" aria-label="One more ${p.t}">+</button></div></div>
<div class="amt">${pay ? rs(pay) : ''}${fr ? `${pay ? '' : `<s>${rs(full)}</s>`}<span>${fr === l.q ? 'Free' : fr + ' free'}</span>` : ''}</div></div>`;
  }).join('');
  D.innerHTML = `<div class="dh"><h2 id="bag-h">Your bag${t.n ? ` (${t.n})` : ''}</h2>${ico('x', 'Close bag', 'data-close data-k="x"')}</div>
<div class="goal"><p aria-live="polite">${nudge(t.n)}</p><div class="slots" aria-hidden="true">${Array.from({ length: 7 }, (_, j) => `<i class="${j < t.n ? 'on' : ''}${j === t.n - 1 && t.n > shown ? ' new' : ''}${[2, 4, 6].includes(j) ? ' f' : ''}">${j < t.n ? `<img src="${img(byH[u[j].h])}" alt="">` : j + 1}</i>`).join('')}</div>
<div aria-hidden="true">${Array.from({ length: 7 }, (_, j) => { const x = TIERS.find(a => a[0] === j + 1); return `<span class="${x && t.n >= x[0] ? 'on' : ''}">${x ? x[1] + ' free' : ''}</span>`; }).join('')}</div></div>
<div class="scroll">${t.n ? `${lines}<div class="ups"><h3>Goes well with these</h3><div class="ups-row">${upsells().map(({ p, extra }) => `<div class="up"><a href="${url(p)}" tabindex="-1" aria-hidden="true"><img src="${img(p)}" alt="" width="120" height="150"></a><strong>${p.t}</strong><p>${extra < p.v[0].p ? `<b>${extra ? `+${rs(extra)}` : 'Free'}</b> <s>${rs(p.v[0].p)}</s>` : rs(p.v[0].p)}</p><button type="button" data-add="${p.h}" data-in="1" data-k="u" aria-label="Add ${p.t}">Add</button></div>`).join('')}</div></div>`
    : `<div class="empty"><h3>Nothing here yet</h3><p>Best sellers are a good place to start.</p><a class="btn btn-main" href="${B || './'}?style=best#shop" data-cat="best">Shop best sellers</a></div>`}</div>
${t.n ? `<div class="pay">${t.save ? `<div><span>Subtotal</span><span>${rs(t.sub)}</span></div><div class="save"><span>${freeCount(t.n)} free tattoo${freeCount(t.n) > 1 ? 's' : ''}</span><span>−${rs(t.save)}</span></div>` : ''}<div class="tot"><span>Total</span><span>${rs(t.total)}</span></div><button class="btn btn-main" type="button" id="checkout" data-k="c">Checkout</button><p id="pay-note" role="status">${t.total >= 499 ? 'Free shipping included.' : `Add ${rs(499 - t.total)} more for free shipping.`} 5% off when you pay online.</p></div>` : ''}`;
  shown = t.n;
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
$$('[data-reviews]').forEach(x => x.innerHTML = R.map(([n, q, a]) => `<figure class="rev"><img src="${B}assets/review-${n}.webp" width="600" height="720" loading="lazy" alt="Customer photo from ${a}"><div><span class="stars" role="img" aria-label="5 out of 5 stars">★★★★★</span><blockquote>${q}</blockquote><figcaption>${a}, verified customer</figcaption></div></figure>`).join(''));
const APPLY = '<ol><li><b>Prep.</b> Shave the area, clean it with the primer wipe for 10 seconds and let it dry.</li><li><b>Press.</b> Peel off the film, place the tattoo face down and press firmly.</li><li><b>Wet and peel.</b> Soak the back with the wipe, then gently lift the paper. For large tattoos use a damp cloth.</li><li><b>Wait.</b> It looks light at first and darkens over 24–48 hours. Avoid sweat, scrubbing and tight clothes until then.</li></ol>';
const SHIP = '<p>Standard delivery takes 3–7 business days across India. Hyperfast delivery takes 24–48 hours for eligible pincodes. Free shipping over ₹499.</p>';
const acc = a => a.map(([q, t]) => `<details><summary>${q}</summary><div>${t}</div></details>`).join('');
$$('[data-faq]').forEach(x => x.innerHTML = acc([['How long does it last?', '<p>Up to 2 weeks. It depends on where you wear it, how you apply it and your daily activity.</p>'], ['Is it safe for my skin?', '<p>Yes. The ink is organic and fruit-based, and it is lab-tested. Every order includes a mini tattoo, so you can do a patch test first.</p>'], ['How do I apply it?', APPLY], ['When will my order arrive?', SHIP], ['Can I remove it early?', '<p>Yes. Use a mild body scrub or a loofah daily. It fades naturally as your skin renews.</p>']]));

/* ---------- ink engine: one small shader that bleeds or develops one photo into another ---------- */
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const FS = `precision highp float;varying vec2 v;uniform sampler2D A,B;uniform vec2 R,sa,sb,f;uniform float p,m;
float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 q){vec2 i=floor(q),u=fract(q);u=u*u*(3.-2.*u);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 q){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(q);q=q*2.03+7.1;a*=.5;}return s;}
vec2 c(vec2 u,vec2 s){vec2 k=R/(s*max(R.x/s.x,R.y/s.y));return f*(1.-k)+u*k;}
void main(){vec2 q=v*R/min(R.x,R.y);vec3 a=texture2D(A,c(v,sa)).rgb,b=texture2D(B,c(v,sb)).rgb;
if(m>.5){float g=fbm(q*5.)*.6;float k=smoothstep(g,g+.4,p);gl_FragColor=vec4(mix(a,b,k),1.);return;}
vec2 z=R/min(R.x,R.y);float w=fbm(q*3.2+fbm(q*2.)*1.4);
float d=min(min(length(q-z*vec2(.62,.3)),length(q-z*vec2(.2,.62))+.16),length(q-z*vec2(.86,.8))+.28)+w*.62-.12;
float e=p*(length(z)*.72+.75)-.1;float k=smoothstep(e,e-.035,d);float r=smoothstep(e+.17,e+.01,d);
vec3 ink=vec3(.02,.02,.07);gl_FragColor=vec4(mix(mix(a,ink,r),mix(ink,b,smoothstep(e-.02,e-.2,d)),k),1.);}`;
function inkGL(cv, mode, focus) {
  const g = cv.getContext('webgl', { antialias: false, alpha: true, preserveDrawingBuffer: true }); if (!g) return null;
  const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); return x; }, P = g.createProgram();
  g.attachShader(P, sh(g.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}'));
  g.attachShader(P, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(P);
  if (!g.getProgramParameter(P, g.LINK_STATUS)) return null;
  g.useProgram(P); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  const l = g.getAttribLocation(P, 'a'); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
  const U = k => g.getUniformLocation(P, k); g.uniform1i(U('A'), 0); g.uniform1i(U('B'), 1); g.uniform1f(U('m'), mode);
  const T = [0, 1].map(i => { const t = g.createTexture(); g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); for (const [k, x] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, k, x); return t; });
  let last = 0, ready = false;
  const draw = p => {
    last = p; if (!ready) return;
    const d = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d); if (!w) return;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    g.viewport(0, 0, w, h); g.uniform2f(U('R'), w, h); g.uniform1f(U('p'), p); g.uniform2f(U('f'), ...focus()); g.drawArrays(g.TRIANGLES, 0, 3); cv.style.opacity = 1;
  };
  const put = (i, im) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, T[i]); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im); g.uniform2f(U(i ? 'sb' : 'sa'), im.naturalWidth, im.naturalHeight); };
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); cv.remove(); });
  new ResizeObserver(() => draw(last)).observe(cv);
  return { draw, set(a, b) { put(0, a); put(1, b); ready = true; } };
}
const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const tween = (ms, f, done) => { const t0 = performance.now(); let stop = false; (function k(t) { if (stop) return; const x = Math.min(1, Math.max(0, (t - t0) / ms)); f(x); x < 1 ? requestAnimationFrame(k) : done && done(); })(t0); return () => { stop = true; }; };

/* ---------- 48-hour dial ---------- */
function dial(el, list) {
  let cur = list[0], run = 0, moved = false, stop = () => {};
  el.innerHTML = `<div class="frame"><img alt="" width="600" height="1090"><img alt="" width="600" height="1090"><canvas aria-hidden="true" style="opacity:0"></canvas><div class="hours" aria-hidden="true"><span>0</span><small>hours</small></div><div class="state"></div></div>
<div class="ruler"><b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 7-5 5 5 5M15 7l5 5-5 5"/></svg></b><input type="range" min="0" max="48" step="0.5" value="0" aria-label="Hours after applying"></div>
${list.length > 1 ? `<div class="picks" role="group" aria-label="Choose a design">${list.map(p => `<button type="button" data-h="${p.h}" aria-label="${p.t}" aria-pressed="${p === cur}"><img src="${img(p)}" alt="" width="84" height="84" loading="lazy"></button>`).join('')}</div>` : ''}`;
  const [a, b] = $$('.frame img', el), r = $('input', el), gl = inkGL($('canvas', el), 1, () => [.5, .4]);
  const set = v => {
    r.value = v; const p = v / 48; el.style.setProperty('--p', p); b.style.opacity = p; gl?.draw(p);
    const h = Math.round(v); $('.hours span', el).textContent = h;
    const s = h < 6 ? 'Just applied' : h < 24 ? 'Starting to darken' : h < 44 ? 'Almost there' : 'Fully developed';
    if ($('.state', el).textContent !== s) $('.state', el).textContent = s;
    r.setAttribute('aria-valuetext', `${h} hours, ${s.toLowerCase()}`);
  };
  const sweep = () => { stop(); if (calm) return set(48); stop = tween(2600, x => set(48 * (x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2))); };
  const show = async p => {
    cur = p; const k = ++run, [x, y] = await Promise.all(['a', 'b'].map(s => load(`${B}assets/p/${p.h}-${s}.webp`))); if (k !== run) return;
    a.src = x.src; b.src = y.src; a.alt = `${p.t} just applied`; b.alt = `${p.t} after 48 hours`; gl?.set(x, y); set(+r.value);
  };
  r.addEventListener('input', () => { moved = true; stop(); set(+r.value); });
  $('.picks', el)?.addEventListener('click', async e => { const t = e.target.closest('button'); if (!t) return; $$('.picks button', el).forEach(x => x.setAttribute('aria-pressed', x === t)); stop(); await show(byH[t.dataset.h]); sweep(); });
  set(0);
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); show(cur); } }, { rootMargin: '900px' }).observe(el);
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); if (!moved) setTimeout(sweep, 350); } }, { threshold: .55 }).observe($('.frame', el));
}

/* ---------- fanned deck for the offer ---------- */
function deck(items) {
  const s = items.slice().sort((a, b) => b.p.v[b.v].p - a.p.v[a.v].p), t = price(s.map(x => ({ p: x.p.v[x.v].p })));
  t.free = new Set(s.map((_, i) => i).slice(s.length - freeCount(s.length))); // on equal prices, show the last card as the free one
  const D = $('#deck'); D.dataset.n = s.length;
  D.innerHTML = s.map((x, i) => `<a href="${url(x.p)}" aria-label="${x.p.t}, ${t.free.has(i) ? 'free' : rs(x.p.v[x.v].p)}" class="${t.free.has(i) ? 'free' : ''}" style="--t:${i - (s.length - 1) / 2};--i:${i}"><img src="${img(x.p)}" alt="" width="200" height="260"><span>${t.free.has(i) ? 'Free' : rs(x.p.v[x.v].p)}</span></a>`).join('');
  $('#set-sum').innerHTML = `<strong>${rs(t.total)}</strong> <s>${rs(t.sub)}</s> You save ${rs(t.save)}`;
  $('#set-add').onclick = () => { s.forEach(x => add(x.p.h, x.v)); open('bag'); };
  return { s, t };
}

/* ---------- home ---------- */
let pick = () => {};
if (home) {
  const bar = $('.bar'), solid = () => bar.classList.toggle('solid', scrollY > 60); addEventListener('scroll', solid, { passive: true }); solid();

  const S = [['tiger', 'tiger-sleeve', 'Man wearing the Tiger Sleeve tattoo from shoulder to wrist'], ['trishul', 'trishul-kolam', 'Woman wearing the Trishul Kolam tattoo on her back'], ['sun', 'tribal-sun', 'Man wearing the Tribal Sun tattoo on his chest']];
  const hero = $('#hero'), him = $('.hero-img img'), hsrc = $('.hero-img source'), wide = matchMedia('(min-width:900px)');
  const file = i => `assets/hero-${S[i][0]}${wide.matches ? '' : '-m'}.webp`;
  const gl = inkGL($('.hero-img canvas'), 0, () => [.5, wide.matches ? .28 : .2]); $('.hero-img canvas').style.opacity = 0;
  let at = 0, busy = false, play = !calm, seen = true, timer;
  const tag = () => {
    const p = byH[S[at][1]]; $('#hero-tag').href = url(p); $('#hero-tag').innerHTML = `${p.t} <span>${rs(p.v[0].p)}</span> →`;
    $('#hero-dots').innerHTML = S.map((x, i) => `<button type="button" data-s="${i}" aria-label="Show ${byH[x[1]].t}" aria-current="${i === at}"><i></i></button>`).join('') + (calm ? '' : `<button class="pp" type="button" data-pp aria-label="${play ? 'Pause' : 'Play'} slideshow"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="${play ? 'M3 2h4v12H3zM9 2h4v12H9z' : 'M4 2l10 6-10 6z'}"/></svg></button>`);
  };
  const next = () => { clearTimeout(timer); if (play && seen && !document.hidden) timer = setTimeout(() => go((at + 1) % S.length), 5200); };
  const go = async i => {
    if (busy || i === at) return; busy = true; clearTimeout(timer);
    const [a, b] = await Promise.all([load(file(at)), load(file(i))]); at = i;
    const end = async () => { hsrc.srcset = `assets/hero-${S[i][0]}.webp`; him.src = `assets/hero-${S[i][0]}-m.webp`; him.alt = S[i][2]; try { await him.decode(); } catch {} const c = $('.hero-img canvas'); if (c) c.style.opacity = 0; busy = false; next(); };
    tag();
    if (gl && !calm) { gl.set(a, b); tween(1700, x => gl.draw(1 - (1 - x) ** 1.7), end); } else end();
  };
  $('#hero-dots').addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if ('pp' in t.dataset) { play = !play; tag(); $('[data-pp]').focus(); next(); } else { const i = +t.dataset.s; play = false; go(i); tag(); $(`[data-s="${i}"]`).focus(); } });
  let x0 = null; hero.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) { play = false; go((at + (d < 0 ? 1 : S.length - 1)) % S.length); tag(); } }, { passive: true });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; next(); }, { threshold: .3 }).observe(hero);
  document.addEventListener('visibilitychange', next); tag();

  let cat = CATS.some(c => c[0] === Q.get('style')) ? Q.get('style') : 'best', all = false;
  const grid = () => {
    const list = cat === 'all' ? P : P.filter(p => p.c.includes(cat)), cap = matchMedia('(min-width:900px)').matches ? 8 : 6, few = !all && list.length > cap;
    $('#shop-h').textContent = CATS.find(c => c[0] === cat)[1];
    $('#chips').innerHTML = CATS.map(([k, t]) => `<button class="chip" type="button" data-c="${k}" aria-pressed="${k === cat}">${t}</button>`).join('');
    $('#grid').innerHTML = (few ? list.slice(0, cap) : list).map(card).join('') + (cat === 'all' && !few ? '' : `<button class="tile" type="button">${few ? `Show ${list.length - cap} more` : `See all ${P.length} designs`}</button>`);
    const t = $('.tile'); if (t) t.onclick = () => { if (few) { all = true; grid(); $$('#grid .card a')[cap].focus({ preventScroll: true }); } else { all = true; cat = 'all'; grid(); $('#shop').scrollIntoView(); } };
  };
  pick = c => { cat = c; all = false; grid(); const on = $('.chip[aria-pressed=true]'), box = $('#chips'); box.scrollLeft = on.offsetLeft - box.offsetLeft - 18; };
  $('#chips').addEventListener('click', e => { const c = e.target.closest('[data-c]'); if (c) { pick(c.dataset.c); $('.chip[aria-pressed=true]').focus({ preventScroll: true }); } });
  pick(cat);

  dial($('#dial'), ['lord-shivas-damru-trishul', 'tiger-sleeve', 'soaring-butterflies', 'self-discovery'].map(h => byH[h]));

  const SET = ['tiger-sleeve', 'mahadev-portrait', 'snake', 'lord-shivas-damru-trishul', 'soaring-butterflies', 'minimalist-butterfly', 'monkey-d-luffy'], W = { 3: ['three', 'two'], 5: ['five', 'three'], 7: ['seven', 'four'] };
  const drawSet = n => {
    $('#offer-h').textContent = `Wear ${W[n][0]}. Pay for ${W[n][1]}.`;
    $('#seg').innerHTML = TIERS.map(([a]) => `<button type="button" data-n="${a}" aria-pressed="${a === n}">${a} tattoos</button>`).join('');
    deck(SET.slice(0, n).map(h => ({ p: byH[h], v: 0 }))); $('#set-add').textContent = `Add these ${n} to bag`;
  };
  $('#seg').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) { drawSet(+b.dataset.n); $(`#seg [data-n="${b.dataset.n}"]`).focus(); } });
  drawSet(3);

  $('#strips').innerHTML = [['spiritual', '38%'], ['sleeves', '34%'], ['small', '30%'], ['nature', '62%'], ['japanese', '50%'], ['packs', '45%']].map(([k, f]) => `<button type="button" data-cat="${k}" style="--f:${f}"><img src="assets/style-${k}.webp" width="900" height="900" loading="lazy" alt=""><span>${CATS.find(c => c[0] === k)[1]}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg></button>`).join('');
} else {
/* ---------- product ---------- */
  const p = byH[Q.get('p')] || P[0]; let v = 0;
  document.title = `${p.t} | Inkbolt`;
  $('#p-title').textContent = $('#s-title').textContent = p.t;
  $('#gal').innerHTML = Array.from({ length: p.n }, (_, i) => `<img class="${i === p.n - 1 ? 'art' : ''}" src="${img(p, i + 1, '')}" width="900" height="900" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} alt="${p.t} tattoo, ${i === p.n - 1 ? 'the design' : i ? 'another view' : 'worn on skin'}">`).join('');
  $('#thumbs').innerHTML = Array.from({ length: p.n }, (_, i) => `<button type="button" aria-label="Photo ${i + 1} of ${p.n}"><img src="${img(p, i + 1, '')}" alt="" width="58" height="58"></button>`).join('');
  const g = $('#gal'), dot = () => { const k = Math.round(g.scrollLeft / g.clientWidth); $$('#thumbs button').forEach((d, i) => d.setAttribute('aria-current', i === k)); };
  $('#thumbs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) g.scrollTo({ left: $$('#thumbs button').indexOf(b) * g.clientWidth, behavior: calm ? 'auto' : 'smooth' }); });
  g.addEventListener('scroll', dot, { passive: true }); dot();
  const info = () => {
    const x = p.v[v], off = Math.round((1 - x.p / x.c) * 100);
    $('#p-meta').textContent = `${x.s} · ${p.r} reviews`;
    $('#p-price').innerHTML = `${rs(x.p)}${x.c > x.p ? `<s>${rs(x.c)}</s>` : ''}${off > 0 ? `<span>${off}% off</span>` : ''}`;
    $('#s-price').textContent = rs(x.p);
    $('#p-sizes').innerHTML = p.v.length > 1 ? p.v.map((y, i) => `<button class="chip" type="button" data-v="${i}" aria-pressed="${i === v}">${y.s}</button>`).join('') : '';
  };
  window.pdpDraw = n => { $('#p-offer').textContent = n ? nudge(n) : 'Buy 2, get 1 free on any designs'; };
  $('#p-add').onclick = $('#s-add').onclick = () => { add(p.h, v); open('bag'); };
  $('#p-acc').innerHTML = acc([['About this design', `<p>${p.d}</p>`], ['How to apply', APPLY], ['Delivery and returns', SHIP + '<p>Free 7-day returns.</p>'], ['What’s in the kit', `<img src="${B}assets/kit.webp" width="800" height="800" loading="lazy" alt="Inkbolt kit: envelope, tattoo, primer wipe and wipe">`]]);
  if (p.b) dial($('#dial'), [p]); else $('#how').remove();
  const own = p.c.filter(c => c !== 'best'), fit = x => x.c.filter(c => own.includes(c)).length;
  const near = P.filter(x => x !== p && !x.k).sort((a, b) => fit(b) - fit(a));
  const mates = near.slice().sort((a, b) => (fit(b) > 0) - (fit(a) > 0) || a.v[0].p - b.v[0].p).slice(0, 2);
  const trio = () => { const { s, t } = deck([{ p, v }, ...mates.map(q => ({ p: q, v: 0 }))]); $('#trio').innerHTML = s.map((x, i) => `<li><span>${x.p.t}</span><span>${t.free.has(i) ? 'Free' : rs(x.p.v[x.v].p)}</span></li>`).join(''); };
  $('#p-sizes').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) { v = +b.dataset.v; info(); $(`#p-sizes [data-v="${v}"]`).focus(); trio(); } });
  info(); trio();
  $('#related').innerHTML = near.filter(x => !mates.includes(x)).slice(0, 4).map(card).join('');
  const st = $('#sticky');
  new IntersectionObserver(([e]) => { const on = !e.isIntersecting; st.classList.toggle('on', on); st.inert = !on; document.body.classList.toggle('has-bar', on); }).observe($('#p-add'));
}
draw();
if (Q.get('bag')) open('bag');
})();
