{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
// Sample catalog. Swap names, prices and images for the real ones.
const P = {
  one: { n: 'One guide', p: 29 }, two: { n: 'Two guides', p: 49 }, three: { n: 'Three guides', p: 66 },
  pads: { n: 'Spare gel pads', p: 7, s: 'Move it to another car' }, prep: { n: 'Dash prep kit', p: 9, s: 'Helps the pad stick well' },
  magnet: { n: 'New driver magnets', p: 12, s: 'A pair, front and back' }, gift: { n: 'Gift box and tag', p: 6, s: 'Ready to hand over' }
};
const UPS = ['pads', 'prep', 'magnet', 'gift'], FREE = 45, SHIP = 4.95, KEY = 'moreno-cart-v3';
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
  const go = Math.min(1, sub / FREE); $('#carDot').style.left = `calc(${go} * (100% - 70px))`; $('#fill').style.width = `calc(${go} * (100% - 70px) + 8px)`;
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

// packs
$('#buyForm').addEventListener('change', e => { $('#buyPrice').textContent = money(P[e.target.value].p); });
$('#buyForm').addEventListener('submit', e => { e.preventDefault(); add(new FormData(e.target).get('pack')); });
const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); };
$('#eta').textContent = `${day(5)} to ${day(8)}`;

// one road, three kinds of light
const bands = $('#bands'), bb = $$('button', bands), split = () => innerWidth < 700 ? [['70%', '85%'], ['15%', '85%'], ['15%', '30%']] : [['82%', '91%'], ['9%', '91%'], ['9%', '18%']];
bb.forEach((b, i) => { b.onclick = () => { bb.forEach(x => x.setAttribute('aria-pressed', x === b)); bands.style.setProperty('--a', split()[i][0]); bands.style.setProperty('--b', split()[i][1]); }; });

// who it's for: the link pre-fills the fit check
$$('.people .link').forEach(a => a.addEventListener('click', () => { const s = $('select[name=car]'); s.value = a.dataset.car; s.dispatchEvent(new Event('change', { bubbles: true })); }));

// fit check, written as one sentence; each select is as wide as its answer
const ruler = document.createElement('span'); ruler.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap'; ruler.setAttribute('aria-hidden', 'true'); $('#fitForm p').append(ruler);
const fitSize = () => $$('.sel select').forEach(s => { ruler.textContent = s.selectedOptions[0].text; s.style.width = `calc(${Math.ceil(ruler.getBoundingClientRect().width)}px + .66em)`; });
const CAR = { Sedan: 'Place it near the glass, a little right of center.', SUV: 'You sit higher, so it goes a little closer to you than in a small car.', Pickup: 'Your hood is wide, so expect it right of center and close to the glass.', Van: 'Deep dash? Set it halfway back so you can still reach it.', RV: 'The lane feels tight in an RV. Two guides, one for each side, work well.' };
const DASH = { Smooth: 'Smooth dash: wipe it, press for 30 seconds and you’re done.', Textured: 'Textured dash: press for a full minute so the gel settles into the grain.', Leather: 'Leather dash: test the pad on a hidden spot for a day first.', 'Fabric cover': 'Fabric cover: the pad needs a solid surface, so place it on bare dash or trim next to the cover.' };
const fit = () => { const f = new FormData($('#fitForm')), c = f.get('car'), d = f.get('dash'), art = /^(SUV)$/.test(c) ? 'an' : /^RV$/.test(c) ? 'an' : 'a';
  $('#fitTitle').textContent = d === 'Fabric cover' ? `Yes, with one bare spot` : `Yes, it fits ${art} ${c === 'SUV' || c === 'RV' ? c : c.toLowerCase()}`; $('#fitText').textContent = CAR[c]; $('#fitTip').textContent = DASH[d]; };
$('#fitForm').addEventListener('change', () => { fit(); fitSize(); }); $('#fitForm').addEventListener('submit', e => e.preventDefault()); fit();

fitSize(); addEventListener('resize', fitSize); document.fonts.ready.then(fitSize);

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
function view() { const m = S.W < 700, W = S.W, H = S.H; return m ? { x: W * 0.24, y: H * 0.5, f: Math.max(H * 0.72, W * 0.95) } : { x: W * 0.5, y: H * 0.5, f: Math.max(H * 0.92, W * 0.36) }; }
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


// ---------- exploded drawing ----------
const ex = $('#explode'), ec = ex.getContext('2d'), XF = 24, xi = []; let xn = calm ? XF - 1 : 0;
const xdraw = i => { xn = i; const im = xi[i] || xi.filter(Boolean).pop(); if (!im) return; ec.clearRect(0, 0, 1200, 640); ec.drawImage(im, 0, im.naturalHeight * 0.13, im.naturalWidth, im.naturalWidth * 640 / 1200, 0, 0, 1200, 640); };
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); [...Array(XF)].forEach((_, i) => img(`assets/explode/x${String(i).padStart(2, '0')}.webp`).then(m => { xi[i] = m; if (i === xn || !xi[xn]) xdraw(xn); }, () => {})); } }, { rootMargin: '150% 0px' }).observe(ex);

// ---------- the line: one orange stroke from the windshield to the buy button ----------
const main = $('#main'), path = $('#line path'), buyBtn = $('#buyBtn'); let len = 0, map = [], cur = 0, want = 0, lr = 0, ended = false;
function route() {
  const o = main.getBoundingClientRect(), W = main.clientWidth, narrow = W < 821, at = q => { const r = $(q).getBoundingClientRect(); return { l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top }; };
  const L = narrow ? 13 : Math.max(18, $('.wrap').getBoundingClientRect().left + parseFloat(getComputedStyle($('.wrap')).paddingLeft) - 40 > 30 ? parseFloat(getComputedStyle($('.wrap')).paddingLeft) - 42 : 18), R = W - L;
  const st = at('#stage'), fa = at('#facts'), a = $('#mA'), b = $('#mB'), ma = a.getBoundingClientRect(), mb = b.getBoundingClientRect(), stp = at('#steps'), rd = at('.read'), bt = at('#buyBtn');
  const seam1 = (st.b + fa.t) / 2, mid = (ma.bottom + mb.top) / 2 - o.top + (narrow ? 1 : 4), x0 = narrow ? W * 0.72 : W * 0.68;
  const p = [[x0, st.b + 2], [x0, seam1], [R, seam1], [R, mid], [L, mid]];
  if (narrow) p.push([L, bt.t - 26 > 0 ? at('#fit').b : 0], [R, at('#fit').b]); else p.push([L, stp.t], [R, stp.t]);
  p.push([R, (bt.t + bt.b) / 2], [bt.r + (narrow ? -4 : -10), (bt.t + bt.b) / 2]);
  let d = `M${p[0]}`; const rad = narrow ? 20 : 56;
  for (let i = 1; i < p.length - 1; i++) { const [px, py] = p[i - 1], [x, y] = p[i], [nx, ny] = p[i + 1], l1 = Math.hypot(x - px, y - py), l2 = Math.hypot(nx - x, ny - y), r = Math.min(rad, l1 / 2, l2 / 2); d += `L${x - (x - px) / l1 * r},${y - (y - py) / l1 * r}Q${x},${y} ${x + (nx - x) / l2 * r},${y + (ny - y) / l2 * r}`; }
  d += `L${p[p.length - 1]}`; path.setAttribute('d', d); len = path.getTotalLength(); path.style.strokeDasharray = `${len} ${len}`;
  map = [...Array(241)].map((_, i) => path.getPointAtLength(len * i / 240).y); aim(); if (calm) cur = len; paint();
}
const paint = () => { path.style.strokeDashoffset = len - cur; path.style.opacity = cur < 2 ? 0 : 1; };
function aim() { if (calm) { want = len; return; } const y = -main.getBoundingClientRect().top + innerHeight * 0.66; let i = 0; while (i < 240 && map[i + 1] <= y) i++; const n = map[i + 1], f = n > map[i] ? Math.max(0, Math.min(1, (y - map[i]) / (n - map[i]))) : 0; want = i >= 240 ? len : len * (i + f) / 240; if (!lr) lr = requestAnimationFrame(step); }
function step() { lr = 0; const gap = want - cur; cur = Math.abs(gap) < 1 ? want : cur + gap * 0.11; paint(); const done = cur > len - 4; if (done && !ended) { buyBtn.classList.remove('hit'); void buyBtn.offsetWidth; buyBtn.classList.add('hit'); } ended = done; if (cur !== want) lr = requestAnimationFrame(step); }
addEventListener('scroll', aim, { passive: true });

// ---------- scroll scenes ----------
if (window.gsap && !calm) {
  gsap.registerPlugin(ScrollTrigger); root.classList.add('scenes');
  gsap.from('h1 span', { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: 'expo.out' });
  const shift = () => Math.max(0, $('.meet h2').clientWidth - Math.max($('#mA').offsetWidth, $('#mB').offsetWidth));
  gsap.fromTo('#mA', { x: shift }, { x: () => shift() / 2, ease: 'none', scrollTrigger: { trigger: '.meet h2', start: 'top 95%', end: 'center 45%', scrub: 0.5, invalidateOnRefresh: true } });
  gsap.fromTo('#mB', { x: 0 }, { x: () => shift() / 2, ease: 'none', scrollTrigger: { trigger: '.meet h2', start: 'top 95%', end: 'center 45%', scrub: 0.5, invalidateOnRefresh: true } });
  gsap.fromTo('.macro img', { scale: 1.16 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.macro', start: 'top bottom', end: 'bottom 60%', scrub: true } });
  const li = $$('.draw li');
  ScrollTrigger.create({ trigger: '.draw', start: 'top 80%', end: 'center 52%', scrub: true, onUpdate: s => { const i = Math.round(s.progress * (XF - 1)); if (i !== xn) xdraw(i); li.forEach((l, k) => l.classList.toggle('on', s.progress > 0.55 + k * 0.17)); } });
  ScrollTrigger.create({ trigger: '.lanes', start: 'top 60%', onEnter: () => $('.lanes').classList.add('in') });
  gsap.fromTo('.away img', { x: () => -innerWidth * 0.3 }, { x: () => innerWidth * 0.62, ease: 'none', scrollTrigger: { trigger: '.away', start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true } });
  addEventListener('load', () => { ScrollTrigger.refresh(); route(); });
}
route(); document.fonts.ready.then(route); new ResizeObserver(route).observe(main);
}
