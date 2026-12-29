(() => {
const P = [{"id": "heritage", "name": "STG Heritage Tee", "color": "Rust", "hex": "#C45D3A", "lake": "all", "art": "Great Lakes Surf Club Badge"}, {"id": "michigan", "name": "Lake Michigan Tee", "color": "Blue Jean", "hex": "#0B2D42", "lake": "michigan", "art": "Lake Michigan Lighthouse Artwork"}, {"id": "state", "name": "Freshwater State Tee", "color": "Moss", "hex": "#4B4F3A", "lake": "all", "art": "Frozen Pier Illustration"}, {"id": "forecast", "name": "Lake Michigan Surf Tee", "color": "Ivory", "hex": "#D3C8BA", "lake": "michigan", "art": "Great Lakes Surf Forecast"}, {"id": "superior", "name": "Lake Superior Tee", "color": "Blue Jean", "hex": "#0B2D42", "lake": "superior", "art": "Lake Superior Depth Chart"}, {"id": "oval", "name": "Great Lakes Surf Tee", "color": "Ivory", "hex": "#D3C8BA", "lake": "all", "art": "STG Oval Badge"}, {"id": "coldwater", "name": "Cold Water Better Tee", "color": "Black", "hex": "#1B1D1F", "lake": "all", "art": "Cold Water Better People Type"}, {"id": "freighter", "name": "Superior Big Lakes Tee", "color": "Moss", "hex": "#4B4F3A", "lake": "superior", "art": "Superior Freighter Illustration"}, {"id": "wind", "name": "Lake Michigan Wind Tee", "color": "Blue Jean", "hex": "#0B2D42", "lake": "michigan", "art": "Lake Michigan Contour Map"}, {"id": "rider", "name": "Great Lakes Rider Tee", "color": "Black", "hex": "#1B1D1F", "lake": "all", "art": "Freshwater Wave Illustration"}, {"id": "freshwater", "name": "Freshwater Hits Tee", "color": "Ice Blue", "hex": "#8DB9DE", "lake": "all", "art": "Freshwater Arched Type"}, {"id": "five", "name": "Five Lakes Endless Tee", "color": "Plum", "hex": "#43264A", "lake": "all", "art": "Five Lakes Arched Badge"}];
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const R = document.body.dataset.root, PRICE = 32.99, FREE = 75, by = id => P.find(p => p.id === id);
const money = n => '$' + n.toFixed(2), params = new URLSearchParams(location.search);
const X = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>';

/* toast */
let tt; const toast = m => { const t = $('.toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2800); };

/* drawers */
let last, openD;
const close = () => { if (!openD) return; openD.classList.remove('on'); openD.inert = true; $('.veil').classList.remove('on'); document.documentElement.classList.remove('lock'); openD = null; last?.focus?.(); };
const open = id => { const from = openD ? last : document.activeElement; if (openD && openD.id !== id) close(); last = from; openD = $('#' + id); openD.inert = false; openD.classList.add('on'); $('.veil').classList.add('on'); document.documentElement.classList.add('lock'); (id === 'search' ? $('#q') : $('[data-close]', openD))?.focus({ preventScroll: true }); };
document.addEventListener('keydown', e => {
  if (!openD) return;
  if (e.key === 'Escape') return close();
  if (e.key === 'Tab') { const f = $$('button,a[href],input,select', openD).filter(x => !x.disabled && x.offsetParent); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
});

/* cart */
let cart = []; try { cart = JSON.parse(localStorage.getItem('stg-cart')) || []; } catch {}
cart = cart.filter(l => l && by(l.id) && l.qty > 0);
const LAKES = ['Superior', 'Michigan', 'Huron', 'Erie', 'Ontario'];
const picks = () => { const ids = cart.map(l => l.id), lk = cart.map(l => by(l.id).lake); return P.filter(p => !ids.includes(p.id)).sort((a, b) => (lk.includes(b.lake) - lk.includes(a.lake))).slice(0, 4); };
const add = (id, size, color) => { const l = cart.find(l => l.id === id && l.size === size && l.color === color); l ? l.qty++ : cart.unshift({ id, size, color, qty: 1 }); draw(); };
function draw() {
  try { localStorage.setItem('stg-cart', JSON.stringify(cart)); } catch {}
  const n = cart.reduce((a, l) => a + l.qty, 0), sub = n * PRICE, left = FREE - sub, c = $('#cart');
  const b = $('.ct'); b.textContent = n; b.hidden = !n; $('.bagb').setAttribute('aria-label', `Open cart, ${n} item${n === 1 ? '' : 's'}`);
  const sc = $('.cb1', c)?.scrollTop || 0;
  const pens = LAKES.map((k, i) => `<span class="pn" style="--f:${Math.max(0, Math.min(1, (sub - i * 15) / 15))}" title="Lake ${k}">${k[0]}</span>`).join('');
  const ups = picks().map(p => `<article class="up"><a href="${R}product/index.html?p=${p.id}"><img src="${R}images/m-${p.id}.webp" alt="" loading="lazy"></a><div><b>${p.name}</b><span>${money(PRICE)}</span></div><div class="ua"><select aria-label="Size for ${p.name}">${['S', 'M', 'L', 'XL', '2XL', '3XL'].map(s => `<option${s === 'L' ? ' selected' : ''}>${s}</option>`).join('')}</select><button type="button" data-up="${p.id}">Add</button></div></article>`).join('');
  c.innerHTML = `<div class="drh"><h2>Your Cart <small>${n}</small></h2><button type="button" data-close aria-label="Close cart">${X}</button></div>
  <div class="cb1"><div class="ship"><p>${!n ? 'Five lakes to free U.S. shipping. Fill the flags.' : left > 0 ? `<b>${money(left)}</b> away from free U.S. shipping` : 'All five lakes. <b>Your shipping is free.</b>'}</p><div class="pens" aria-hidden="true">${pens}</div></div>
  ${n ? `<ul class="li">${cart.map((l, i) => { const p = by(l.id); return `<li><a href="${R}product/index.html?p=${p.id}"><img src="${R}images/p-${p.id}.webp" alt=""></a><div><h3>${p.name}</h3><p>${l.color} / ${l.size}</p><div class="qt"><button type="button" data-q="${i},-1" aria-label="One less ${p.name}">−</button><span>${l.qty}</span><button type="button" data-q="${i},1" aria-label="One more ${p.name}">+</button></div></div><div class="lr"><b>${money(l.qty * PRICE)}</b><button type="button" data-rm="${i}" aria-label="Remove ${p.name}">Remove</button></div></li>`; }).join('')}</ul>` : `<div class="mt"><h3>Flat today.</h3><p>Your cart is empty. Good time to check the lineup.</p><a class="btn rust" href="${R}collection/index.html">Shop The Collection</a></div>`}
  <div class="ups"><h3>${n ? 'Pairs with your <em>session</em>' : 'Start with <em>these</em>'}</h3><div class="upt">${ups}</div></div></div>
  ${n ? `<div class="cft"><p><span>Subtotal</span><b>${money(sub)}</b></p><small>${left > 0 ? 'Shipping and taxes calculated at checkout.' : 'Free U.S. shipping unlocked. Taxes at checkout.'}</small><button type="button" class="btn rust full" data-checkout>Checkout · ${money(sub)}</button></div>` : ''}`;
  if ($('.cb1', c)) $('.cb1', c).scrollTop = sc;
}
draw();

/* clicks */
const hideSizes = except => $$('.qs').forEach(q => { if (q !== except) { q.hidden = true; q.previousElementSibling.hidden = false; } });
document.addEventListener('click', e => {
  const t = e.target, q = s => t.closest(s); let b;
  if (!q('.qa')) hideSizes();
  if (b = q('[data-open]')) return open(b.dataset.open);
  if (q('[data-close]')) return close();
  if (q('.menu nav a')) close();
  if (b = q('[data-soon]')) { e.preventDefault(); return toast('This part goes live with the full store.'); }
  if (q('[data-checkout]')) return toast('Checkout connects once the store is live.');
  const refocus = s => ($(s, $('#cart')) || $('#cart [data-close]')).focus({ preventScroll: true });
  if (b = q('[data-q]')) { const s = `[data-q="${b.dataset.q}"]`, [i, d] = b.dataset.q.split(',').map(Number); cart[i].qty += d; if (cart[i].qty < 1) cart.splice(i, 1); draw(); return refocus(s); }
  if (b = q('[data-rm]')) { cart.splice(+b.dataset.rm, 1); draw(); return refocus('[data-rm]'); }
  if (b = q('[data-up]')) { const p = by(b.dataset.up); add(p.id, $('select', b.parentNode).value, p.color); toast(p.name + ' added'); return refocus('[data-up]'); }
  if (b = q('.flip')) { const on = b.closest('.card').classList.toggle('worn'); return b.setAttribute('aria-pressed', on); }
  if (b = q('.qab')) { const s = b.nextElementSibling; hideSizes(s); b.hidden = true; s.hidden = false; return $('button', s).focus({ preventScroll: true }); }
  if (b = q('[data-size]')) { const id = b.closest('.card').dataset.id; add(id, b.dataset.size, by(id).color); hideSizes(); return open('cart'); }
  if (b = q('[data-prev],[data-next]')) { const tr = $('.track', b.closest('section')); return tr.scrollBy({ left: (b.matches('[data-next]') ? 1 : -1) * ($('.card', tr).offsetWidth + 20), behavior: 'smooth' }); }
});
$('.nl').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('You’re in. See you out there.'); });

/* search */
const sr = () => { const q = $('#q').value.trim().toLowerCase(), r = P.filter(p => !q || (p.name + p.color + p.art + p.lake).toLowerCase().includes(q)); $('#qr').innerHTML = r.length ? r.slice(0, q ? 12 : 5).map(p => `<a href="${R}product/index.html?p=${p.id}"><img src="${R}images/p-${p.id}.webp" alt="" loading="lazy"><span><b>${p.name}</b>${p.color} · ${money(PRICE)}</span></a>`).join('') : '<p>No match. Try a lake name or a color.</p>'; };
$('#q').addEventListener('input', sr); sr();

/* community dots */
$$('.mas').forEach(m => m.addEventListener('scroll', () => { const i = m.scrollLeft > (m.scrollWidth - m.clientWidth) / 2 ? 1 : 0; $$('i', m.nextElementSibling).forEach((d, k) => d.classList.toggle('on', k === i)); }, { passive: true }));

/* collection */
const grid = $('.coll .grid');
if (grid) {
  const cards = $$('.card', grid), st = { type: params.get('type') || 'all', l: params.get('lake'), c: null };
  if (!$(`[data-type="${st.type}"]`)) st.type = 'all'; if (!$(`[data-l="${st.l}"]`)) st.l = null;
  const run = () => {
    const s = $('#so').value;
    cards.slice().sort((a, b) => s === 'a' ? by(a.dataset.id).name.localeCompare(by(b.dataset.id).name) : s === 'n' ? b.dataset.new - a.dataset.new : 0).forEach(c => grid.append(c));
    let n = 0;
    cards.forEach(c => { const d = c.dataset, ok = (st.type === 'all' || st.type === 'tees' || (st.type === 'new' && d.new === '1')) && (!st.l || d.lake === st.l || d.lake === 'all') && (!st.c || d.color === st.c); c.hidden = !ok; n += ok; });
    $$('[data-type]').forEach(b => b.setAttribute('aria-pressed', b.dataset.type === st.type)); $$('[data-l]').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === st.l)); $$('[data-c]').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === st.c));
    $('#cn').textContent = `${n} style${n === 1 ? '' : 's'}${st.l ? ' for Lake ' + st.l[0].toUpperCase() + st.l.slice(1) : ''}`; $('#clr').hidden = st.type === 'all' && !st.l && !st.c; $('.none').hidden = n > 0;
  };
  const fp = s => { $('#fp').hidden = !s; $('#fb').setAttribute('aria-expanded', s); };
  $('#fb').onclick = () => fp($('#fp').hidden); $('#so').onchange = run;
  $$('[data-type]').forEach(b => b.onclick = () => { st.type = b.dataset.type; run(); });
  $$('[data-l]').forEach(b => b.onclick = () => { st.l = st.l === b.dataset.l ? null : b.dataset.l; run(); });
  $$('[data-c]').forEach(b => b.onclick = () => { st.c = st.c === b.dataset.c ? null : b.dataset.c; run(); });
  $('#clr').onclick = $('#clr2').onclick = () => { Object.assign(st, { type: 'all', l: null, c: null }); run(); };
  if (st.l) fp(true); run();
}

/* product */
if ($('.pdp')) {
  const p = by(params.get('p')) || by('michigan'), pick = (bs, b) => bs.forEach(x => x.setAttribute('aria-pressed', x === b));
  let color = p.color, size = 'S';
  if (p.id !== 'michigan') {
    const w = p.name.split(' '); $('#pn').innerHTML = w.slice(0, -1).join(' ') + ' <em>' + w.at(-1) + '</em>';
    $('#bn').textContent = $('#sn').textContent = p.name; document.title = p.name + ' | Surf the Greats'; $('#art').textContent = p.art; $('#dc').textContent = p.color;
    $('#blurb').textContent = `A Great Lakes staple inspired by ${p.lake === 'all' ? 'all five lakes' : 'Lake ' + p.lake[0].toUpperCase() + p.lake.slice(1)}, the weather, and the surf culture around the water. Made for the people who know that cold water never stopped a good session.`;
    const th = $$('.th button'); [`p-${p.id}`, `m-${p.id}`].forEach((s, i) => $('img', th[i]).src = `${R}images/${s}.webp`); th.slice(2).forEach(x => x.remove());
    $('.main img').src = `${R}images/p-${p.id}.webp`; $('.main img').alt = p.name;
    $('.cs').innerHTML = `<button type="button" style="--c:${p.hex}" data-n="${p.color}" aria-label="${p.color}" aria-pressed="true"></button>`; $('#cl').textContent = p.color;
    const d = $('.di'); d.classList.add('one'); const di = $('.d1', d); di.src = `${R}images/m-${p.id}.webp`; di.alt = p.name + ' worn'; $$('.d2', d).forEach(x => x.remove());
    $$(`.track .card[data-id="${p.id}"]`).forEach(x => x.remove());
  }
  const th = $$('.th button'); th.forEach(b => b.onclick = () => { pick(th, b); $('.main img').src = $('img', b).src; });
  const cs = $$('.cs button'); cs.forEach(b => b.onclick = () => { pick(cs, b); $('#cl').textContent = color = b.dataset.n; });
  const ss = $$('.ss button'); ss.forEach(b => b.onclick = () => { pick(ss, b); $('#sz').textContent = size = b.textContent; });
  $('#atc').onclick = $('#atc2').onclick = () => { add(p.id, size, color); open('cart'); };
  new IntersectionObserver(([e]) => { const on = !e.isIntersecting && e.boundingClientRect.top < 0; $('.stk').classList.toggle('on', on); $('.stk').inert = !on; }).observe($('#atc'));
  const dg = $('#sgd'); $('#sgb').onclick = () => dg.showModal(); dg.onclick = e => { if (e.target === dg || e.target.closest('.dx')) dg.close(); };
  $('#rs').onchange = () => { const l = $('#rl'); $$('article', l).reverse().forEach(a => l.append(a)); };
  const h = $(location.hash || '#x'); if (h?.matches('details')) { h.open = true; h.scrollIntoView({ block: 'center' }); }
}
})();
