/* One script for every stack. To add a stack: add an entry to STACKS and set body[data-stack]. */
(() => {
const I = '../images/', $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PROTEIN = {
  whey: { name: 'Whey isolate', g: 28, price: 6995, img: { Chocolate: 'wheychoc', Vanilla: 'wheyvan' } },
  plant: { name: 'Plant protein', g: 24, price: 6995, img: { Chocolate: 'plantchoc', Vanilla: 'plantvan' } }
};
const ITEM = {
  creatine: { name: 'Pure Creatine', price: 2995, img: 'creatine' },
  elec: { name: 'Electrolytes, Lemon & Lime', price: 5495, img: 'elec' },
  lion: { name: 'Lion’s Mane Tincture', price: 3795, img: 'lion' },
  blutitan: { name: 'BluTitan Nootropic', price: 7995, img: 'blutitan' },
  cans: { name: 'Sparkling Electrolytes, 6-pack', price: 3599, img: 'cans' }
};
const STACKS = {
  glp1: { name: 'GLP-1 Support Stack', items: ['creatine', 'elec'], tile: '#e1ead3', ups: ['lion', 'cans'], upTitle: 'Goes well with your day.' },
  strength: { name: 'HMFIT × GRIFFYS Strength Stack', items: ['creatine'], tile: '#15281c', ups: ['elec', 'blutitan', 'cans'], upTitle: 'Round out your training.' }
};
const OFF = .15, FREE = 9900, FREQ = ['Every month', 'Every 2 months', 'Every 3 months'];
const $m = c => '$' + (c / 100).toFixed(2), subP = c => Math.round(c * (1 - OFF));
const key = document.body.dataset.stack, S = STACKS[key];
const st = { p: 'whey', f: 'Chocolate', sub: false, freq: 0, q: 1 };
const parts = (k, p) => [PROTEIN[p].price, ...STACKS[k].items.map(i => ITEM[i].price)];
const unit = (k, p, sub) => parts(k, p).reduce((a, c) => a + (sub ? subP(c) : c), 0);

/* buy block: everything on the page follows the chosen protein */
function paint(swap) {
  const pr = PROTEIN[st.p], one = unit(key, st.p, false), sv = unit(key, st.p, true), now = st.sub ? sv : one, src = I + pr.img[st.f] + '.webp';
  $$('[data-save]').forEach(e => e.textContent = $m(one - sv));
  $$('[data-pimg]').forEach(i => { i.src = src; i.alt = `GRIFFYS ${pr.name}, ${st.f}`; if (swap) { i.classList.remove('swap'); void i.offsetWidth; i.classList.add('swap'); } });
  $$('[data-g]').forEach(e => e.textContent = pr.g);
  $$('[data-pname]').forEach(e => e.textContent = pr.name);
  $$('[data-choice]').forEach(e => e.textContent = `${pr.name}, ${st.f}`);
  $$('[data-one]').forEach(e => e.textContent = $m(one)); $$('[data-sv]').forEach(e => e.textContent = $m(sv));
  $$('[data-now]').forEach(e => e.textContent = $m(now)); $$('[data-tot]').forEach(e => e.textContent = $m(now * st.q));
  $('#qv').textContent = st.q;
  $$('[data-only]').forEach(e => e.hidden = e.dataset.only !== st.p);
  const gap = FREE - now * st.q;
  $('#shipline').textContent = gap <= 0 ? 'Ships free' : `${$m(gap)} away from free shipping`;
  $$('[data-pick]').forEach(b => { const on = b.dataset.pick === st.p; b.setAttribute('aria-pressed', on); b.textContent = on ? 'In your stack' : 'Use this in my stack'; });
  $$('input[name=prot]').forEach(r => r.checked = r.value === st.p + '|' + st.f);
}
$$('input[name=prot]').forEach(r => r.addEventListener('change', () => { [st.p, st.f] = r.value.split('|'); paint(true); go(0); }));
$$('input[name=how]').forEach(r => r.addEventListener('change', () => { st.sub = r.value === 'sub'; paint(); }));
$('#freq').addEventListener('change', e => st.freq = +e.target.value);
$$('[data-pick]').forEach(b => b.addEventListener('click', () => { st.p = b.dataset.pick; paint(true); toast(`${PROTEIN[st.p].name}, ${st.f} is in your stack`); }));
$('#qm').onclick = () => { st.q = Math.max(1, st.q - 1); paint(); }; $('#qp').onclick = () => { st.q = Math.min(9, st.q + 1); paint(); };

/* gallery */
const track = $('.track'), th = $$('.thumbs button');
const go = i => track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
th.forEach((b, i) => b.addEventListener('click', () => go(i)));
track.addEventListener('scroll', () => { const i = Math.round(track.scrollLeft / track.clientWidth); th.forEach((b, j) => b.setAttribute('aria-current', i === j)); }, { passive: true });

/* bag, kept between the two stack pages */
let bag = []; const KEY = 'griffys-stacks-bag';
try { bag = (JSON.parse(localStorage.getItem(KEY)) || []).filter(l => l && l.q > 0 && (l.k ? STACKS[l.k] && PROTEIN[l.p] && PROTEIN[l.p].img[l.f] : ITEM[l.i])); } catch { }
const same = (a, b) => a.k === b.k && a.p === b.p && a.f === b.f && a.i === b.i && !!a.sub === !!b.sub && (!a.sub || a.freq === b.freq);
const put = l => { const h = bag.find(x => same(x, l)); h ? h.q = Math.min(9, h.q + l.q) : bag.push(l); draw(); };
const price = l => l.k ? unit(l.k, l.p, l.sub) : ITEM[l.i].price, full = l => l.k ? unit(l.k, l.p, false) : ITEM[l.i].price;
function draw() {
  try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch { }
  const n = bag.reduce((a, l) => a + l.q, 0), tot = bag.reduce((a, l) => a + price(l) * l.q, 0), save = bag.reduce((a, l) => a + (full(l) - price(l)) * l.q, 0);
  $('.bag b').textContent = n || ''; $('.bag').setAttribute('aria-label', `Open bag, ${n} item${n === 1 ? '' : 's'}`);
  const gap = FREE - tot;
  $('#ship').innerHTML = n ? `<span>${gap > 0 ? `You’re <b>${$m(gap)}</b> away from free shipping` : 'Your order ships free'}</span><div><i style="width:${Math.min(100, tot / FREE * 100)}%"></i></div>` : 'Free shipping over $99';
  const qty = (l, i) => `<div class="q"><div class="qty"><button data-a="-" data-n="${i}" aria-label="Remove one">−</button><output>${l.q}</output><button data-a="+" data-n="${i}" aria-label="Add one">+</button></div><button class="rm" data-a="x" data-n="${i}">Remove</button></div>`;
  const pr = l => `<div class="pr">${full(l) > price(l) ? `<s>${$m(full(l) * l.q)}</s>` : ''}${$m(price(l) * l.q)}</div>`;
  $('#lines').innerHTML = n ? bag.map((l, i) => {
    if (!l.k) { const t = ITEM[l.i]; return `<div class="ln"><div class="r"><div class="tilei one"><img src="${I + t.img}.webp" alt=""></div><div><h3>${t.name}</h3>${qty(l, i)}</div>${pr(l)}</div></div>`; }
    const K = STACKS[l.k], P = PROTEIN[l.p], d = (unit(l.k, l.p, false) - unit(l.k, l.p, true)) * l.q;
    return `<div class="ln"><div class="r"><div class="tilei" style="--it:${K.tile}"><img src="${I + P.img[l.f]}.webp" alt="">${K.items.map(x => `<img src="${I + ITEM[x].img}.webp" alt="">`).join('')}</div><div><h3>${K.name}</h3><ul><li>${P.name}, ${l.f}</li>${K.items.map(x => `<li>${ITEM[x].name}</li>`).join('')}</ul>${qty(l, i)}</div>${pr(l)}</div>
    <button class="nudge ${l.sub ? 'ok' : ''}" data-a="s" data-n="${i}">${l.sub ? `<span>Delivered ${FREQ[l.freq].toLowerCase()}, saving ${$m(d)}</span><u>Make one-time</u>` : `<span>Get this on repeat and save ${$m(d)} every delivery</span><u>Subscribe</u>`}</button></div>`;
  }).join('') : `<div class="empty"><h3>Your bag is empty.</h3><p>Your stack is one tap away.</p><button class="btn" data-a="stack">Add ${S.name.replace('HMFIT × GRIFFYS ', 'the ')}</button></div>`;
  const ups = S.ups.filter(u => !bag.some(l => l.i === u || (l.k && STACKS[l.k].items.includes(u))));
  $('#ups').innerHTML = n && ups.length ? `<div class="ups"><h3>${S.upTitle}</h3><ul>${ups.map(u => `<li><img src="${I + ITEM[u].img}.webp" alt=""><p>${ITEM[u].name}</p><b>${$m(ITEM[u].price)}</b><button class="btn" data-a="u" data-n="${u}" aria-label="Add ${ITEM[u].name}">Add</button></li>`).join('')}</ul></div>` : '';
  $('.pay').hidden = !n;
  $('.pay').innerHTML = `${save ? `<p><span>Subscribe &amp; Save</span><span>−${$m(save)}</span></p>` : ''}<p class="t"><span>Total</span><span>${$m(tot)}</span></p><button class="btn" data-a="pay">Check out</button><small>30 days to decide on eligible first purchases</small>`;
}
$('.cart').addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return; const { a, n } = b.dataset, l = bag[n];
  if (a === '+') l.q = Math.min(9, l.q + 1); if (a === '-') --l.q || bag.splice(n, 1); if (a === 'x') bag.splice(n, 1);
  if (a === 's') { l.sub = !l.sub; l.freq = l.freq || 0; const o = bag.find(x => x !== l && same(x, l)); if (o) { o.q = Math.min(9, o.q + l.q); bag.splice(n, 1); } }
  if (a === 'u') return put({ i: n, q: 1 }), $('.cart .x').focus();
  if (a === 'stack') return addStack(); if (a === 'pay') return toast('Design preview: Shopify checkout opens here on the live store.');
  draw(); const f = $(`.cart [data-a="${a}"][data-n="${n}"]`) || $('.cart .x'); f.focus();
});
const addStack = () => { put({ k: key, p: st.p, f: st.f, sub: st.sub, freq: st.freq, q: st.q }); open('.cart'); };
$$('[data-add]').forEach(b => b.addEventListener('click', addStack));
$$('[data-addi]').forEach(b => b.addEventListener('click', () => { put({ i: b.dataset.addi, q: 1 }); open('.cart'); }));

/* drawers */
let cur, back;
const others = () => [...document.body.children].filter(e => e !== cur && !e.matches('.veil,.toast,script'));
function open(s) { if (cur) shut(); back = document.activeElement; cur = $(s); cur.classList.add('on'); $('.veil').classList.add('on'); document.documentElement.classList.add('lockscroll'); others().forEach(e => e.inert = true); $('.x', cur).focus(); }
function shut() { if (!cur) return; others().forEach(e => e.inert = false); cur.classList.remove('on'); $('.veil').classList.remove('on'); document.documentElement.classList.remove('lockscroll'); cur = null; back && back.focus({ preventScroll: true }); }
$('.bag').onclick = () => open('.cart'); $('.pill').onclick = () => open('.menu'); $('.veil').onclick = shut;
$$('.cart .x,.menu .x').forEach(b => b.onclick = shut);
let tt; function toast(m) { const t = $('.toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3200); }

/* sticky bar appears once the main button has scrolled away */
const mainAdd = $('.add .btn'), foot = $('footer.site'); let past = false, atFoot = false;
const bar = () => $('.bar').classList.toggle('on', past && !atFoot);
new IntersectionObserver(([e]) => { past = !e.isIntersecting && e.boundingClientRect.top < 0; bar(); }).observe(mainAdd);
new IntersectionObserver(([e]) => { atFoot = e.isIntersecting; bar(); }).observe(foot);

/* glp-1: the stack on the left follows the text */
const stage = $('.stage'); if (stage) { const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (stage.dataset.on = e.target.dataset.r)), { rootMargin: '-50% 0px -50% 0px' }); $$('.role').forEach(r => o.observe(r)); }
$$('.mom').forEach((b, i, all) => b.addEventListener('click', () => { all.forEach(x => x.setAttribute('aria-expanded', x === b)); $$('.pic img').forEach((m, j) => m.classList.toggle('on', i === j)); }));
/* strength: training day or rest day */
const tabs = $$('.seg button'); const pickT = b => { tabs.forEach(x => { const on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; }); };
tabs.forEach((b, i) => { b.onclick = () => pickT(b); b.onkeydown = e => { if (/Arrow(Left|Right)/.test(e.key)) { const t = tabs[1 - i]; pickT(t); t.focus(); } }; });

/* layout notes */
const secs = $$('[data-note]'), nl = $('.notes ol'), N = $('.notes');
secs.forEach(s => { const li = document.createElement('li'), b = document.createElement('button'), h = document.createElement('b'); h.textContent = s.dataset.title; b.append(h, s.dataset.note); li.append(b); nl.append(li);
  b.onclick = () => { $$('.notes li button').forEach(x => x.setAttribute('aria-current', x === b)); secs.forEach(x => x.classList.toggle('lit', x === s)); if (innerWidth < 1000) notes(false); s.scrollIntoView({ block: 'start' }); setTimeout(() => s.classList.remove('lit'), 2600); }; });
const notes = on => { N.classList.toggle('on', on); $('.nt').setAttribute('aria-expanded', on); (on ? $('.x', N) : $('.nt')).focus({ preventScroll: true }); };
$('.nt').onclick = () => notes(true); $('.notes .x').onclick = () => notes(false);
addEventListener('keydown', e => { if (e.key === 'Escape') cur ? shut() : N.classList.contains('on') && notes(false); });
$('.ft form').onsubmit = e => { e.preventDefault(); e.target.reset(); toast('Design preview: this joins your email list on the live store.'); };
$$('a[href="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); toast('This link goes to the live store page.'); }));
paint(); draw();
})();
