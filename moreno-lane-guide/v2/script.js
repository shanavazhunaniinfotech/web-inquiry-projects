{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
// Sample catalog. Swap names, prices and images for the real ones.
const P = {
  one: { n: 'One guide', p: 29 }, two: { n: 'Two guides', p: 49 }, three: { n: 'Three guides', p: 66 },
  pads: { n: 'Spare gel pads', p: 7, s: 'Move it to another car' }, prep: { n: 'Dash prep kit', p: 9, s: 'Helps the pad stick well' },
  magnet: { n: 'New driver magnets', p: 12, s: 'A pair, front and back' }, gift: { n: 'Gift box and tag', p: 6, s: 'Ready to hand over' }
};
const UPS = ['pads', 'prep', 'magnet', 'gift'], FREE = 45, SHIP = 4.95, KEY = 'moreno-cart-v2';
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
const bg = ['.skip', '.top', 'main', '.foot'].map(s => $(s));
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

// who it's for: pick a driver, the photo follows, the link pre-fills the fit check
const drivers = $$('.drivers li'), pics = $$('.pics img');
drivers.forEach((d, i) => {
  $('button', d).onclick = () => {
    if (d.classList.contains('on')) return;
    $('.pics').classList.add('moved');
    pics.forEach((p, k) => { p.classList.toggle('was', p.classList.contains('on')); p.classList.toggle('on', k === i); });
    drivers.forEach(x => { x.classList.toggle('on', x === d); $('button', x).setAttribute('aria-expanded', x === d); });
  };
  $('.link', d).addEventListener('click', e => $(`input[name=car][value="${e.currentTarget.dataset.car}"]`).click());
});
// light switch
const seg = $$('.seg button'); seg.forEach(b => b.onclick = () => { seg.forEach(x => x.setAttribute('aria-pressed', x === b)); $$('[data-sky]').forEach(i => i.classList.toggle('on', i.dataset.sky === b.textContent)); });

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
const bar = $('#sticky'), seen = new Set([$('.drive')]);
function sticky() { const on = !seen.size && !root.classList.contains('cart-open'); bar.classList.toggle('on', on); bar.inert = !on; }
const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); sticky(); }); ['.drive', '#buy', '.last', '.foot'].forEach(s => io.observe($(s)));
render();


// ---------- the drive: photoreal layers, steered live ----------
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, small = matchMedia('(max-width:699px)').matches;
const top_ = $('#top'), stage = $('#stage'), cv = $('#road'), cx = cv.getContext('2d'), pill = $('#status'), ptxt = $('#statusText'), range = $('#steer'), pause = $('#pause');
const EYE_H = 1.22, PX = 1000, GUIDE = [0.4956, 0.2773]; // renders are 1000 px per unit of view angle; guide position from the 3D scene
const img = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => ok(i)); i.onerror = no; i.src = src; });
const S = { d: 0, target: 0, vel: 0, t: 0, dist: 0, zoom: 0, auto: !calm, run: !calm, vis: true, last: 0, raf: 0, W: 0, H: 0, dpr: 1 };
let sky, cab, ground = [], M, said = '';
function size() { S.W = stage.clientWidth; S.H = stage.clientHeight; S.dpr = Math.min(devicePixelRatio || 1, S.W < 700 ? 2 : 1.6); cv.width = S.W * S.dpr; cv.height = S.H * S.dpr; draw(); }
function view() { const m = S.W < 700, W = S.W, H = S.H; return m ? { x: W * 0.2, y: H * 0.6, f: Math.min(H * 0.55, W * 1.32) } : { x: W * (W < 1100 ? 0.42 : 0.5), y: H * 0.6, f: Math.max(H * 0.8, W * 0.36) }; }
function draw() {
  if (!cab) return; const v = view(), z = 1 + S.zoom * 1.9, gx = v.x + GUIDE[0] * v.f, gy = v.y + GUIDE[1] * v.f;
  // zoom about the guide while drifting it toward the middle
  const tx = gx + (S.W * 0.5 - gx) * S.zoom, ty = gy + (S.H * 0.55 - gy) * S.zoom, f = v.f * z, ox = tx - GUIDE[0] * f, oy = ty - GUIDE[1] * f, k = f / PX * S.dpr;
  const put = (im, meta, shear) => { cx.setTransform(k, 0, shear * k, k, ox * S.dpr, oy * S.dpr); cx.drawImage(im, meta.x, meta.y, meta.w, meta.h); };
  const st = Math.max(1, oy / (f * 0.8) * 1.01), hh = sky.naturalHeight / 2; // tall screens stretch the sky upward
  cx.setTransform(k, 0, 0, k, ox * S.dpr, oy * S.dpr); cx.drawImage(sky, 0, 0, sky.naturalWidth, hh, M.sky.x, -800 * st, M.sky.w, 800 * st + 1); cx.drawImage(sky, 0, hh, sky.naturalWidth, hh, M.sky.x, 0, M.sky.w, 800);
  const g = ground[Math.floor(S.dist / 0.75) % 16]; if (g) put(g, M.ground, -S.d / EYE_H);   // a sideways move of the car is an exact shear of the ground plane
  put(cab, M.cab, 0);
  pill.style.transform = `translate(${tx}px,${ty}px)`; pill.style.setProperty('--shift', `${Math.min(0, S.W - 14 - tx - pill.firstElementChild.offsetWidth / 2)}px`);
  const inch = Math.round(Math.abs(S.d) * 39.37), on = inch <= 4, s = on ? "Lined up. You're centered." : `Drifting ${S.d > 0 ? 'right' : 'left'}, ${inch} in`;
  if (s !== said) { ptxt.textContent = said = s; pill.classList.toggle('off', !on); range.setAttribute('aria-valuetext', s); } if (S.auto) range.value = Math.round(S.d * 100);
}
const ez = x => x * x * (3 - 2 * x), demo = t => { const c = t % 13; if (c < 2.8) return 0; if (c < 4.8) return 0.5 * ez((c - 2.8) / 2); if (c < 5.6) return 0.5; if (c < 7) return 0.5 * (1 - ez((c - 5.6) / 1.4)); if (c < 9.2) return 0; if (c < 11) return -0.45 * ez((c - 9.2) / 1.8); if (c < 11.6) return -0.45; return -0.45 * (1 - ez((c - 11.6) / 1.4)); };
function loop(now) { S.raf = 0; const dt = Math.min(0.05, (now - S.last) / 1000 || 0); S.last = now; if (S.run) { S.t += dt; S.dist += dt * 18; } if (S.auto && S.run) S.target = demo(S.t) * (1 - S.zoom);
  const p = S.d; S.d += (S.target - S.d) * Math.min(1, dt * 7); if (dt) S.vel += ((S.d - p) / dt - S.vel) * Math.min(1, dt * 8); draw(); if (S.vis && (S.run || Math.abs(S.target - S.d) > 0.002)) go(); }
function go() { if (!S.raf && cab) { S.raf = requestAnimationFrame(loop); } }
const nudge = v => { S.auto = false; S.target = Math.max(-0.9, Math.min(0.9, v)); if (Math.abs(S.target) < 0.06) S.target = 0; S.last = performance.now(); go(); };
range.addEventListener('input', () => nudge(range.value / 100));
let sx = null, sd = 0; cv.addEventListener('pointerdown', e => { sx = e.clientX; sd = S.target; }); addEventListener('pointermove', e => { if (sx === null || Math.abs(e.clientX - sx) < 5) return; nudge(sd + (e.clientX - sx) / Math.min(S.W, 900) * 1.8); range.value = Math.round(S.target * 100); }); ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, () => sx = null));
const plabel = () => { pause.setAttribute('aria-label', S.run ? 'Pause the road' : 'Play the road'); pause.classList.toggle('paused', !S.run); }; pause.onclick = () => { S.run = !S.run; plabel(); S.last = performance.now(); go(); }; plabel();
new IntersectionObserver(([e]) => { S.vis = e.isIntersecting; S.last = performance.now(); if (S.vis) go(); }).observe(stage);
(async () => { try { const dir = `assets/drive/${small ? 'm' : 'd'}/`; M = await (await fetch(dir + 'meta.json')).json(); const [a, b, g0] = await Promise.all([img(dir + 'sky.webp'), img(dir + 'cabin.webp'), img(dir + 'g00.webp')]); sky = a; ground[0] = g0; cab = b; const go2 = S.run; S.run = false; size(); new ResizeObserver(size).observe(stage); stage.classList.add('ready');
  const rest = await Promise.all([...Array(15)].map((_, i) => img(`${dir}g${String(i + 1).padStart(2, '0')}.webp`))); ground = [g0, ...rest]; S.run = go2 && !pause.classList.contains('paused'); S.last = performance.now(); go(); } catch (e) { stage.classList.add('still'); } })();

// header turns solid after the opening scene
const hs = () => top_.classList.toggle('solid', scrollY > innerHeight * 0.75 ); addEventListener('scroll', hs, { passive: true }); hs();

// ---------- scroll scenes ----------
const ex = $('#explode'), ec = ex.getContext('2d'), XF = 30, xi = []; let xn = -1;
const xdraw = i => { const im = xi[i] || xi.filter(Boolean).pop(); if (!im) return; xn = i; ec.clearRect(0, 0, 960, 960); ec.drawImage(im, 0, 0, 960, 960); };
const xload = () => { [...Array(XF)].forEach((_, i) => img(`assets/explode/x${String(i).padStart(2, '0')}.webp`).then(m => { xi[i] = m; if (i === xn || xn < 0 || calm) xdraw(calm ? XF - 1 : Math.max(0, xn)); }, () => {})); };
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); xload(); } }, { rootMargin: '150% 0px' }).observe($('#how'));
if (window.gsap && !calm) {
  gsap.registerPlugin(ScrollTrigger); document.documentElement.classList.add('scenes');
  gsap.from('h1 span', { yPercent: 40, opacity: 0, duration: 1.1, stagger: 0.12, ease: 'expo.out' });
  gsap.timeline({ scrollTrigger: { trigger: '.drive', start: 'top top', end: 'bottom bottom', scrub: 0.5 } })
    .to('.copy,.wheel', { autoAlpha: 0, y: -60, duration: 0.22, ease: 'none' }, 0).to('.shade', { opacity: 0.55, duration: 0.25 }, 0)
    .to(S, { zoom: 1, duration: 0.55, ease: 'power1.inOut', onUpdate: () => { if (!S.run) draw(); } }, 0.02).to('.pill', { opacity: 0, duration: 0.1 }, 0.36)
    .fromTo('.macro', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.18, ease: 'none' }, 0.42).fromTo('.macro img', { scale: 1.18 }, { scale: 1, duration: 0.55, ease: 'power1.out' }, 0.42)
    .fromTo('.macro h2,.macro p', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.18, stagger: 0.05 }, 0.56).to({}, { duration: 0.12 });
  const li = $$('.parts li');
  gsap.timeline({ scrollTrigger: { trigger: '.parts', start: 'top top', end: () => '+=' + ($('.parts').offsetHeight - innerHeight), scrub: 0.4, onUpdate: s => { const p = Math.min(1, s.progress / 0.72), i = Math.round(p * (XF - 1)); if (i !== xn) xdraw(i); li.forEach((l, k) => l.classList.toggle('on', p > 0.35 + k * 0.2)); } } });
  gsap.utils.toArray('.trip figure,.pics,.gallery,.quotes blockquote,.answer,table').forEach(el => gsap.from(el, { y: 70, opacity: 0, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } }));
  gsap.fromTo('.last img', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.last', scrub: true } });
  addEventListener('load', () => ScrollTrigger.refresh());
} else $$('.parts li').forEach(l => l.classList.add('on'));
}
