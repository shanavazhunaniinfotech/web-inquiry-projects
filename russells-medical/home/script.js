/* Russell's Medical — home page concept */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const gbp = n => '£' + n.toFixed(2);

/* toast */
let tt;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2600); }

/* header + mobile bar on scroll */
const hdr = $('#hdr'), mbar = $('#mbar'), hero = $('.hero');
function onScroll() {
  hdr.classList.toggle('is-scrolled', scrollY > 10);
  const past = hero.getBoundingClientRect().bottom < 0;
  const nearEnd = innerHeight + scrollY > document.body.scrollHeight - 500;
  mbar.classList.toggle('is-on', past && !nearEnd);
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* mobile menu */
const burger = $('#burger'), nav = $('#nav');
function setMenu(open) {
  burger.setAttribute('aria-expanded', open); nav.classList.toggle('is-open', open); hdr.classList.toggle('menu-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
$$('#nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

/* BMI */
const bh = $('#bh'), bw = $('#bw');
function bmi() {
  const h = +bh.value, w = +bw.value, v = $('#bmiV'), l = $('#bmiL'), m = $('#bmiMsg'), pin = $('#bmiPin');
  if (!(h >= 120 && h <= 230 && w >= 30 && w <= 300)) { v.textContent = '–'; l.textContent = 'Enter height and weight'; m.className = 'bmi__msg is-grey'; m.textContent = 'Your BMI will appear here.'; return; }
  const b = w / Math.pow(h / 100, 2);
  v.textContent = b.toFixed(1);
  l.textContent = b < 18.5 ? 'Underweight range' : b < 25 ? 'Healthy range' : b < 30 ? 'Overweight range' : b < 40 ? 'Obese range' : 'Severely obese range';
  pin.style.left = Math.max(2, Math.min(98, (b - 10) / 40 * 100)) + '%';
  if (b >= 30) { m.className = 'bmi__msg'; m.textContent = 'You may be eligible. Start the free assessment for a clinician to review.'; }
  else if (b >= 27) { m.className = 'bmi__msg is-amber'; m.textContent = 'You may be eligible if you have a weight-related condition, such as type 2 diabetes or high blood pressure.'; }
  else { m.className = 'bmi__msg is-grey'; m.textContent = 'Our programme is unlikely to be suitable at this BMI. Speak to your GP for advice.'; }
}
[bh, bw].forEach(i => i.addEventListener('input', bmi)); bmi();

/* how-it-works step highlight */
const sio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const lis = $$('#steps li'); lis.forEach((li, i) => setTimeout(() => li.classList.add('is-in'), 250 + i * 350)); sio.disconnect(); } }), { threshold: .5 });
sio.observe($('#steps'));

/* products */
const ICONS = {
  scale: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9a4 4 0 0 1 6 0"/><path d="M12 9.5l1.2-1.6"/>',
  bpm: '<rect x="3" y="7" width="12" height="11" rx="2"/><path d="M6 11h6M6 14h3"/><path d="M15 12h2a3 3 0 0 1 3 3v2"/><circle cx="20" cy="18.5" r="1.5"/>',
  tape: '<circle cx="10" cy="11" r="6"/><circle cx="10" cy="11" r="2"/><path d="M16 11h5v4h-5"/><path d="M18 11v2M20 11v2"/>',
  sharps: '<path d="M6 8h12l-1.2 12H7.2z"/><path d="M5 8h14M9 5h6v3H9z"/><path d="M10 12v5M14 12v5"/>',
  case: '<rect x="3" y="8" width="18" height="11" rx="3"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
  tub: '<path d="M6 7h12v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><path d="M5 4h14v3H5z"/><path d="M9 12h6"/>',
  bottle: '<path d="M8 8h8v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z"/><path d="M9 4h6v4H9z"/><path d="M8 13h8"/>',
  sachet: '<path d="M6 3h12v18H6z"/><path d="M6 6h12M9 11h6M9 14h4"/>',
};
const ic = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;
const P = [
  { id: 'scale', n: 'Smart body-composition scale', d: 'Syncs to your progress dashboard', p: 39, bg: '#DCEDE6', ic: 'scale', badge: 'Best seller' },
  { id: 'bpm', n: 'Digital blood pressure monitor', d: 'Validated upper-arm cuff', p: 32, bg: '#E6EEF9', ic: 'bpm', badge: 'Pairs with tracking' },
  { id: 'case', n: 'Insulated pen travel case', d: 'Keeps pens cool for up to 36h', p: 14, bg: '#EDE3FA', ic: 'case' },
  { id: 'protein', n: 'High-protein shake · 14 servings', d: 'Supports muscle while losing weight', p: 24, bg: '#F3E6DA', ic: 'tub', badge: 'New' },
];
const EXTRA = [
  { id: 'tape', n: 'Soft body tape measure', d: 'Waist & hip tracking', p: 4, bg: '#F6E7C6', ic: 'tape' },
  { id: 'sharps', n: 'Sharps bin · 1 litre', d: 'Safe needle disposal', p: 6, bg: '#FBE3E1', ic: 'sharps' },
  { id: 'multi', n: 'Daily multivitamin · 90 tablets', d: 'Covers gaps on a smaller appetite', p: 12, bg: '#E2F3E8', ic: 'bottle' },
  { id: 'fibre', n: 'Gentle fibre supplement', d: '30-day supply', p: 11, bg: '#EAE6F5', ic: 'sachet' },
];
const ALL = [...P, ...EXTRA];
const UP = { scale: ['tape', 'bpm'], bpm: ['scale', 'tape'], case: ['sharps'], protein: ['multi', 'fibre'], tape: ['scale'], sharps: ['case'], multi: ['fibre', 'protein'], fibre: ['multi'] };
$('#prods').innerHTML = P.map(p => `<article class="prod reveal"><div class="prod__img" style="background:${p.bg}">${p.badge ? `<span class="prod__badge">${p.badge}</span>` : ''}${ic(p.ic)}<button class="btn btn--ink btn--sm prod__quick" data-add="${p.id}">Add to basket</button></div>
  <div class="prod__b"><b>${p.n}</b><small>${p.d}</small><div class="prod__f"><span class="price">${gbp(p.p)}</span><button class="add" data-add="${p.id}" aria-label="Add ${p.n}">+</button></div></div></article>`).join('');
$$('#prods .reveal').forEach((el, i) => { el.style.transitionDelay = i * 80 + 'ms'; io.observe(el); });

/* cart */
const FREE = 40, DEL = 3.95;
let cart = [];
const count = () => cart.reduce((a, c) => a + c.q, 0);
function openCart() { render(); const s = $('#scrim'); s.hidden = false; requestAnimationFrame(() => s.classList.add('is-on')); $('#cart').classList.add('is-on'); $('#cart').setAttribute('aria-hidden', 'false'); setTimeout(() => $('#cart .x').focus(), 60); }
function closeCart() { $('#scrim').classList.remove('is-on'); $('#cart').classList.remove('is-on'); $('#cart').setAttribute('aria-hidden', 'true'); setTimeout(() => { $('#scrim').hidden = true; }, 350); }
function add(id, open = true) {
  const l = cart.find(c => c.id === id); l ? l.q++ : cart.push({ id, q: 1 });
  const b = $('#bagCount'); b.textContent = count(); b.classList.add('pop'); setTimeout(() => b.classList.remove('pop'), 300);
  render(); if (open) openCart(); else toast('Added to basket');
}
function render() {
  const items = cart.map(c => ({ ...ALL.find(p => p.id === c.id), q: c.q }));
  const sub = items.reduce((a, i) => a + i.p * i.q, 0), n = count();
  $('#bagCount').textContent = n;
  $('#cartTitle').textContent = n ? `${n} item${n > 1 ? 's' : ''}` : 'Empty';
  const left = Math.max(0, FREE - sub);
  $('#cartMeter').innerHTML = (n ? (left > 0 ? `Add <b>${gbp(left)}</b> more for <b>free tracked delivery</b>` : '🎉 You\'ve unlocked <b>free tracked delivery</b>') : 'Free tracked delivery on orders over <b>£40</b>') + `<div class="meter"><i style="width:${Math.min(100, sub / FREE * 100)}%"></i></div>`;
  $('#cartBody').innerHTML = items.length ? items.map(i => `<div class="ci"><div class="ci__img" style="background:${i.bg}">${ic(i.ic)}</div><div><b>${i.n}</b><div class="qty"><button data-q="${i.id}" data-d="-1" aria-label="Decrease quantity">−</button><span>${i.q}</span><button data-q="${i.id}" data-d="1" aria-label="Increase quantity">+</button></div></div><div class="ci__r"><span class="price">${gbp(i.p * i.q)}</span><button class="ci__rm" data-q="${i.id}" data-d="-99">Remove</button></div></div>`).join('')
    : '<div class="cart-empty"><p>Your basket is empty.</p><a class="btn btn--ink btn--sm" style="margin-top:14px" href="#shop" data-close>Browse the health shop</a></div>';
  const inC = new Set(cart.map(c => c.id));
  let ups = [...new Set(cart.flatMap(c => UP[c.id] || []))].filter(id => !inC.has(id));
  ['scale', 'bpm', 'multi', 'protein', 'case', 'tape'].forEach(id => { if (ups.length < 4 && !inC.has(id) && !ups.includes(id)) ups.push(id); });
  $('#cartUps').innerHTML = `<p class="mini-lbl"><span>${items.length ? 'Complete your routine' : 'Popular with patients'}</span><span>${ups.length} picks</span></p><div class="ups">${ups.map(id => { const p = ALL.find(x => x.id === id); return `<div class="up"><div class="ci__img" style="background:${p.bg}">${ic(p.ic)}</div><div><b>${p.n}</b><small>${gbp(p.p)}</small><button data-up="${p.id}">+ Add</button></div></div>`; }).join('')}</div>`;
  const del = !items.length || sub >= FREE ? 0 : DEL;
  $('#cartFoot').innerHTML = items.length ? `<div class="row"><span>Subtotal</span><span>${gbp(sub)}</span></div><div class="row"><span>Tracked delivery</span><span>${del ? gbp(del) : 'Free'}</span></div><div class="row row--t"><span>Total</span><span>${gbp(sub + del)}</span></div>
    <button class="btn btn--ink" data-checkout>Secure checkout →</button><p class="secure">Discreet packaging · 30-day returns on unopened items</p>` : '';
}
render();

/* delegated clicks */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-add],[data-up],[data-q],[data-action],[data-toast],[data-checkout],[data-close]');
  if (!t) return;
  if (t.dataset.add) add(t.dataset.add);
  else if (t.dataset.up) add(t.dataset.up, false);
  else if (t.dataset.q) { const l = cart.find(c => c.id === t.dataset.q); if (l) { l.q += +t.dataset.d; if (l.q <= 0) cart = cart.filter(c => c !== l); } render(); }
  else if (t.dataset.action === 'cart-open') openCart();
  else if (t.dataset.action === 'cart-close') closeCart();
  else if (t.dataset.checkout !== undefined) toast('Demo checkout: secure payment page opens here');
  else if (t.dataset.close !== undefined) closeCart();
  else if (t.dataset.toast) { e.preventDefault(); toast(t.dataset.toast); }
});
$('#scrim').addEventListener('click', closeCart);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); setMenu(false); } });
})();
