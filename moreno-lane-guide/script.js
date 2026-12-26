{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
// Sample catalog. Swap names, prices and images for the real ones.
const P = {
  one: { n: 'One guide', p: 29 }, two: { n: 'Two guides', p: 49 }, three: { n: 'Three guides', p: 66 },
  pads: { n: 'Spare gel pads', p: 7, s: 'Move it to another car' }, prep: { n: 'Dash prep kit', p: 9, s: 'Helps the pad stick well' },
  magnet: { n: 'New driver magnets', p: 12, s: 'A pair, front and back' }, gift: { n: 'Gift box and tag', p: 6, s: 'Ready to hand over' }
};
const UPS = ['pads', 'prep', 'magnet', 'gift'], FREE = 45, SHIP = 4.95, KEY = 'moreno-cart';
const money = v => '$' + (v % 1 ? v.toFixed(2) : v);
let cart = {};
try { for (const [k, v] of Object.entries(JSON.parse(localStorage.getItem(KEY)) || {})) if (P[k] && v > 0) cart[k] = Math.min(99, v | 0); } catch (e) {}
const drawer = $('#drawer'), root = document.documentElement; let back = null;

function render() {
  const ids = Object.keys(cart), sub = ids.reduce((a, k) => a + P[k].p * cart[k], 0), n = ids.reduce((a, k) => a + cart[k], 0), free = sub >= FREE;
  $('#lines').innerHTML = ids.map(k => `<li><img src="assets/${k}.webp" width="84" height="84" alt=""><b>${UPS.includes(k) ? '' : 'Lane Guide: '}${P[k].n}</b><span class="amt">${money(P[k].p * cart[k])}</span>
    <div class="qty"><button data-q="${k}" data-d="-1" aria-label="One less: ${P[k].n}">&minus;</button><span>${cart[k]}</span><button data-q="${k}" data-d="1" aria-label="One more: ${P[k].n}">+</button></div><button class="rm" data-rm="${k}" aria-label="Remove ${P[k].n}">Remove</button></li>`).join('');
  $('#empty').hidden = n > 0; $('#total').hidden = !n; $('#upgrade').hidden = !cart.one || cart.one > 1 || !!cart.two || !!cart.three;
  const ups = UPS.filter(k => !cart[k]); $('#extras').hidden = !n || !ups.length;
  $('#ups').innerHTML = ups.map(k => `<li><img src="assets/${k}.webp" width="72" height="72" alt=""><span><b>${P[k].n}</b><small>${P[k].s}</small></span><button data-add="${k}" aria-label="Add ${P[k].n} for ${money(P[k].p)}">Add ${money(P[k].p)}</button></li>`).join('');
  $('#shipMsg').textContent = !n ? `Free shipping starts at ${money(FREE)}` : free ? 'You have free shipping' : `${money(FREE - sub)} away from free shipping`;
  $('#carDot').style.left = `calc(${Math.min(1, sub / FREE)} * (100% - 40px))`;
  $('#ship').textContent = free ? 'Free' : money(SHIP); $('#sum').textContent = money(+(sub + (free ? 0 : SHIP)).toFixed(2));
  const c = $('#count'); c.hidden = !n; c.textContent = n; $('#openCart').setAttribute('aria-label', `Open cart, ${n} item${n === 1 ? '' : 's'}`);
  $('#coMsg').textContent = 'Secure checkout. 30-day returns.';
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
}
const bg = ['.skip', '.bar', '.top', 'main', '.foot'].map(s => $(s));
function open() { if (root.classList.contains('cart-open')) return; back = document.activeElement; root.classList.add('cart-open'); drawer.inert = false; bg.forEach(b => b.inert = true); sticky(); $('#closeCart').focus(); }
function close() { if (!root.classList.contains('cart-open')) return; root.classList.remove('cart-open'); drawer.inert = true; bg.forEach(b => b.inert = false); sticky(); if (back && back.isConnected && !back.closest('[inert]')) back.focus({ preventScroll: true }); else $('#openCart').focus({ preventScroll: true }); }
const add = k => { cart[k] = (cart[k] || 0) + 1; render(); open(); };
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const { add: a, q, rm, d } = b.dataset;
  if (a) { const inside = drawer.contains(b); add(a); if (inside) $('#closeCart').focus(); }
  if (q) { cart[q] += +d; if (cart[q] < 1) delete cart[q]; render(); ($(`[data-q="${q}"][data-d="${d}"]`) || $('#closeCart')).focus(); }
  if (rm) { delete cart[rm]; render(); $('#closeCart').focus(); }
});
$('#upBtn').onclick = () => { delete cart.one; cart = { two: 1, ...cart }; render(); $('#closeCart').focus(); };
$('#openCart').onclick = open; $('#closeCart').onclick = close; $('#veil').onclick = close;
addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
$('#checkout').onclick = () => { $('#coMsg').textContent = 'This is a design preview. Checkout gets connected in the real store.'; };

// packs and gallery
const shot = $('#mainShot'), show = (src, alt) => { shot.src = src; shot.alt = alt; $$('.thumbs button').forEach(b => b.setAttribute('aria-current', b.dataset.src === src)); };
$$('.thumbs button').forEach(b => b.onclick = () => show(b.dataset.src, b.dataset.alt)); show('assets/two.webp', shot.alt);
$('#buyForm').addEventListener('change', e => { $('#buyPrice').textContent = money(P[e.target.value].p); const w = { one: 'One Lane Guide', two: 'Two Lane Guides', three: 'Three Lane Guides' }[e.target.value];
  const t = $('.thumbs button'); t.dataset.src = `assets/${e.target.value}.webp`; t.dataset.alt = w + ' next to the box'; $('img', t).src = t.dataset.src; show(t.dataset.src, t.dataset.alt); });
$('#buyForm').addEventListener('submit', e => { e.preventDefault(); add(new FormData(e.target).get('pack')); });
const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); };
$('#eta').textContent = `${day(5)} to ${day(8)}`;

// tabs
const tabs = $$('[role=tab]'), pick = t => tabs.forEach(b => { const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; $('#' + b.getAttribute('aria-controls')).hidden = !on; });
tabs.forEach((t, i) => { t.onclick = () => pick(t); t.onkeydown = e => { const m = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (m) { const n = tabs[(i + m + tabs.length) % tabs.length]; pick(n); n.focus(); } }; });

// fit check
const CAR = { Sedan: 'Place it near the glass, a little right of center.', SUV: 'You sit higher, so it goes a little closer to you than in a small car.', Pickup: 'Your hood is wide, so expect it right of center and close to the glass.', Van: 'Deep dash? Set it halfway back so you can still reach it.', RV: 'The lane feels tight in an RV. Two guides, one for each side, work well.' };
const DASH = { Smooth: 'Smooth dash: wipe it, press for 30 seconds and you’re done.', Textured: 'Textured dash: press for a full minute so the gel settles into the grain.', Leather: 'Leather dash: test the pad on a hidden spot for a day first.', 'Fabric cover': 'Fabric cover: the pad needs a solid surface, so place it on bare dash or trim next to the cover.' };
const fit = () => { const f = new FormData($('#fitForm')), c = f.get('car'), d = f.get('dash'), art = /^(SUV)$/.test(c) ? 'an' : /^RV$/.test(c) ? 'an' : 'a';
  $('#fitTitle').textContent = d === 'Fabric cover' ? `Yes, with one bare spot` : `Yes, it fits ${art} ${c === 'SUV' || c === 'RV' ? c : c.toLowerCase()}`; $('#fitText').textContent = CAR[c]; $('#fitTip').textContent = DASH[d]; };
$('#fitForm').addEventListener('change', fit); $('#fitForm').addEventListener('submit', e => e.preventDefault()); fit();

// email
$('#mailForm').addEventListener('submit', e => { e.preventDefault(); const i = $('#email'), m = $('#mailMsg'), ok = i.value.trim() && i.checkValidity();
  m.classList.toggle('err', !ok); i.setAttribute('aria-invalid', !ok); m.textContent = ok ? 'Thanks. In the real store, your practice card would now be on its way.' : 'Please check your email address, for example name@email.com.'; if (ok) i.value = ''; else i.focus(); });

// layout notes, also at ?notes
const why = $('#why'), notes = on => { why.setAttribute('aria-pressed', on); why.textContent = on ? 'Hide layout notes' : 'Show layout notes'; $$('.note').forEach(n => n.hidden = !on); };
why.onclick = () => { const on = why.getAttribute('aria-pressed') !== 'true'; notes(on); if (on) scrollTo(0, 0); }; if (new URLSearchParams(location.search).has('notes')) notes(true);

// sticky buy bar: on after the hero, off while the buy box or footer is on screen
const bar = $('#sticky'), seen = new Set([$('.hero')]);
function sticky() { const on = !seen.size && !root.classList.contains('cart-open'); bar.classList.toggle('on', on); bar.inert = !on; }
const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); sticky(); }); ['.hero', '#buy', '.last', '.foot'].forEach(s => io.observe($(s)));
render();

// 3D road loads after first paint
const load = () => { const s = document.createElement('script'); s.src = 'hero.bundle.js'; s.onerror = () => $('.hero').classList.add('no-gl'); document.body.append(s); };
document.readyState === 'complete' ? load() : addEventListener('load', load);
}
