(function () {
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches, P = HM.P, IMG = '../img/';
  Object.assign(P.task, { up: ['ped', 'lamp', 'lift'] }); P.lounge.up = ['sofa', 'lamp', 'shelf']; P.meet.up = ['round', 'shelf', 'lamp']; P.sofa.up = ['lounge', 'lamp', 'shelf']; P.conf.up = ['meet', 'shelf', 'lamp']; P.recep.up = ['lounge', 'sofa', 'lamp']; P.ped.up = ['lamp', 'task', 'shelf']; P.lamp.up = ['ped', 'shelf', 'task'];
  P.desk = Object.assign({}, P.desk, { t: 'Executive desk, natural oak', i: 'c_desk', up: ['task', 'lamp', 'ped'] });
  HM.init({ key: 'hm-two', title: 'Cart', upTitle: 'Goes well with it', free: 5000, imgs: { task: 'c_task_y', lounge: 'c_lounge_k', meet: 'c_meet_y', sofa: 'c_sofa', ped: 'c_ped', lamp: 'c_lamp', conf: 'c_conf', recep: 'c_recep' } });

  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -6% 0px' });
  $$('[data-r]').forEach(function (e) { e.style.setProperty('--d', [].indexOf.call(e.parentNode.children, e) % 3 * .07 + 's'); io.observe(e); });

  // header panels
  var se = $('.srch'), mm = $('.mm'), mb = $('.mb'), sb = $('[data-search]');
  function pane(w, o) { [[se, sb], [mm, mb]].forEach(function (p) { var on = p[0] === w && o; p[0].classList.toggle('on', on); p[0].inert = !on; }); mb.setAttribute('aria-expanded', w === mm && o); if (w === se && o) setTimeout(function () { $('#q').focus(); }, 80); }
  sb.addEventListener('click', function () { pane(se, !se.classList.contains('on')); find(''); }); mb.addEventListener('click', function () { pane(mm, !mm.classList.contains('on')); });
  mm.addEventListener('click', function (e) { if (e.target.closest('a')) pane(mm, false); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.hd')) pane(null, false); }); document.addEventListener('keydown', function (e) { if (e.key === 'Escape') pane(null, false); });
  var imgOf = { task: 'c_task_y', lounge: 'c_lounge_k', meet: 'c_meet_y', sofa: 'c_sofa', ped: 'c_ped', lamp: 'c_lamp', conf: 'c_conf', recep: 'c_recep' }, sell = ['task', 'lift', 'booth', 'lounge', 'desk', 'conf', 'meet', 'bench', 'sofa', 'shelf', 'recep', 'ped', 'lamp', 'round'];
  function find(q) { q = q.trim().toLowerCase(); var r = sell.filter(function (k) { return (P[k].n + ' ' + P[k].t).toLowerCase().indexOf(q) > -1; }).slice(0, 5); $('ul', se).innerHTML = r.length ? r.map(function (k) { return '<li><button data-add="' + k + '"><img src="' + IMG + (imgOf[k] || P[k].i) + '.webp" alt=""><span><strong>' + P[k].n + '</strong><br>' + P[k].t + '</span><b>' + HM.money(P[k].p) + '</b></button></li>'; }).join('') : '<li>No match. Try “desk”, “sofa” or “lamp”.</li>'; }
  $('#q').addEventListener('input', function (e) { find(e.target.value); }); $('.srch form').addEventListener('submit', function (e) { e.preventDefault(); }); se.addEventListener('click', function (e) { if (e.target.closest('[data-add]')) pane(null, false); });

  // hero: 36 frames per colour, loaded only when needed
  var N = 36, sp = $('.spin'), cv = $('canvas', sp), cx = cv.getContext('2d'), sets = {}, cur = 'y', pos = 0, vel = 0, down = false, lx = 0, raf = 0, vis = true, names = { y: ['Sunshine', 'c_task_y'], k: ['Rose', 'c_task_k'], p: ['Petrol', 'c_task_p'] };
  function loadSet(c) { if (sets[c]) return sets[c].p; var a = [], s = sets[c] = { a: a }; s.p = Promise.all(Array.from({ length: N }, function (_, i) { return new Promise(function (ok) { var m = new Image(); m.onload = m.onerror = ok; m.src = IMG + 'spin/' + c + String(i).padStart(2, '0') + '.webp'; a[i] = m; }); })); return s.p; }
  function paint() { var s = sets[cur]; if (!s) return; var m = s.a[((Math.round(pos) % N) + N) % N]; if (m && m.complete && m.naturalWidth) { cx.clearRect(0, 0, 600, 600); cx.drawImage(m, 0, 0, 600, 600); sp.classList.add('rdy'); } }
  function tick() { raf = 0; if (!down) { pos += vel; vel *= .95; } paint(); if (down || Math.abs(vel) > .02) go(); }
  function go() { if (!raf && vis) raf = requestAnimationFrame(tick); }
  sp.addEventListener('pointerdown', function (e) { down = true; lx = e.clientX; vel = 0; sp.setPointerCapture(e.pointerId); $('.drag').style.display = 'none'; loadSet(cur).then(go); });
  sp.addEventListener('pointermove', function (e) { if (!down) return; var d = (e.clientX - lx) / 13; lx = e.clientX; pos += d; vel = d; go(); });
  ['pointerup', 'pointercancel'].forEach(function (n) { sp.addEventListener(n, function () { down = false; go(); }); });
  new IntersectionObserver(function (e) { vis = e[0].isIntersecting; if (vis) go(); }).observe(sp);
  addEventListener('load', function () { loadSet('y').then(function () { paint(); if (!calm) { vel = 1.75; go(); } }); });
  $$('.hero .sw button').forEach(function (b) { b.addEventListener('click', function () { var c = b.dataset.t; $$('.hero .sw button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); document.body.dataset.theme = c; $('.hc-n').textContent = names[c][0] + ' wool'; var a = $('.hero-c .btn'); a.dataset.v = names[c][1]; a.dataset.vn = names[c][0]; loadSet(c).then(function () { cur = c; paint(); if (!calm) { vel = 1.75; go(); } }); }); });

  // best sellers
  var Y = 'var(--yl)', K = 'var(--pk)', T = '#8fc0b8', M = '#dbe8e4', B = [
    { id: 'task', f: 'Seating', b: 'Most ordered', s: [['c_task_k', 'Rose', '#f295a9', Y], ['c_task_y', 'Sunshine', '#f7c325', K], ['c_task_p', 'Petrol', '#0f5450', K], ['c_task_i', 'Ink', '#23272b', Y]] },
    { id: 'lift', f: 'Desks', i: 'c_lift', c: K }, { id: 'booth', f: 'Meeting', i: 'c_booth', c: Y, b: 'Ready to ship' },
    { id: 'lounge', f: 'Seating', s: [['c_lounge_y', 'Sunshine', '#f7c325', T], ['c_lounge_k', 'Rose', '#f295a9', Y], ['c_lounge_p', 'Petrol', '#0f5450', K]] },
    { id: 'desk', f: 'Desks', i: 'c_desk', c: T }, { id: 'conf', f: 'Meeting', i: 'c_conf', c: K },
    { id: 'meet', f: 'Seating', s: [['c_meet_y', 'Sunshine', '#f7c325', T], ['c_meet_k', 'Rose', '#f295a9', Y]] }, { id: 'bench', f: 'Desks', i: 'c_bench', c: Y },
    { id: 'sofa', f: 'Seating', i: 'c_sofa', c: K }, { id: 'shelf', f: 'Storage', i: 'c_shelf', c: T }, { id: 'ped', f: 'Storage', i: 'c_ped', c: Y }], rail = $('.rail'), fil = $('.fil');
  rail.innerHTML = B.map(function (x) { var p = P[x.id], s = x.s && x.s[0]; return '<article class="pc" data-f="' + x.f + '"><div class="pc-i" style="--t:' + (s ? s[3] : x.c) + '">' + (x.b ? '<span>' + x.b + '</span>' : '') + '<img src="' + IMG + (s ? s[0] : x.i) + '.webp" alt="' + p.n + ' ' + p.t + '" loading="lazy" width="860" height="860"></div><div class="pc-b"><div><h3>' + p.n + '</h3><strong>' + HM.money(p.p) + '</strong></div><p>' + p.t + '</p><div class="sw"' + (s ? ' role="group" aria-label="' + p.n + ' colour"' : '') + '>' + (x.s || []).map(function (c, i) { return '<button aria-pressed="' + !i + '" aria-label="' + c[1] + '" style="--c:' + c[2] + '" data-v="' + c[0] + '" data-n="' + c[1] + '" data-bg="' + c[3] + '"></button>'; }).join('') + '</div><button class="btn" data-add="' + x.id + '"' + (s ? ' data-v="' + s[0] + '" data-vn="' + s[1] + '"' : '') + '><span>Add to cart</span></button></div></article>'; }).join('');
  rail.addEventListener('click', function (e) { var b = e.target.closest('.sw button'); if (!b) return; var c = b.closest('.pc'), a = $('.btn', c); $$('.sw button', c).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); $('img', c).src = IMG + b.dataset.v + '.webp'; $('.pc-i', c).style.setProperty('--t', b.dataset.bg); a.dataset.v = b.dataset.v; a.dataset.vn = b.dataset.n; });
  fil.innerHTML = ['All', 'Seating', 'Desks', 'Meeting', 'Storage'].map(function (f, i) { return '<button aria-pressed="' + !i + '">' + f + '</button>'; }).join('');
  function filter(f) { $$('button', fil).forEach(function (b) { b.setAttribute('aria-pressed', b.textContent === f); }); var n = 0; $$('.pc', rail).forEach(function (c) { var on = f === 'All' || c.dataset.f === f; c.classList.toggle('hid', !on); c.classList.remove('pop'); if (on) { void c.offsetWidth; c.style.animationDelay = Math.min(n++, 5) * .05 + 's'; c.classList.add('pop'); } }); rail.scrollTo({ left: 0 }); }
  fil.addEventListener('click', function (e) { if (e.target.closest('button')) filter(e.target.textContent); }); $$('.bt[data-f]').forEach(function (a) { a.addEventListener('click', function () { filter(a.dataset.f); }); });
  $$('.arr button').forEach(function (b) { b.addEventListener('click', function () { rail.scrollBy({ left: b.dataset.d * ($('.pc:not(.hid)', rail).offsetWidth + 14) * 2, behavior: calm ? 'auto' : 'smooth' }); }); });

  // office builder
  var O = [{ n: 6, m: 40, s: 'seat:6,task:6,sofa:1,lounge:1,round:1,meet:2,shelf:1' }, { n: 12, m: 83, s: 'seat:10,lift:2,task:12,booth:2,round:1,meet:4,sofa:1,lounge:1,shelf:1' }, { n: 24, m: 155, s: 'seat:22,lift:2,task:24,booth:2,recep:1,round:1,meet:6,sofa:1,lounge:1' }], W = { seat: 'bench seats', task: 'Arc task chairs', lift: 'Lift desks', booth: 'Hush booths', round: 'Huddle table', meet: 'Poise chairs', sofa: 'Harbour sofa', lounge: 'Cove chair', shelf: 'Grid shelving', recep: 'Foyer desk' }, shown = 0, sr = $('#size');
  function build(i) { var o = O[i], t = HM.sum(o.s); sr.value = i; sr.setAttribute('aria-valuetext', o.n + ' people'); $('.size output').textContent = o.n; $$('.iso img').forEach(function (m, k) { m.classList.toggle('on', k === i); m.setAttribute('aria-hidden', k !== i); }); $('.kit').innerHTML = o.s.split(',').map(function (x) { x = x.split(':'); return '<li><b>' + x[1] + '</b>' + W[x[0]] + '</li>'; }).join(''); $('.kit-t .btn').dataset.set = o.s; $('.c1').textContent = o.m + ' m² floor'; $('.c2').textContent = HM.money(Math.round(t / o.n)) + ' a person'; $('.kit-t span').textContent = 'delivered and installed'; var el = $('.kit-t strong'); if (window.gsap && !calm) { var q = { v: shown }; gsap.to(q, { v: t, duration: .7, ease: 'power3.out', overwrite: true, onUpdate: function () { if (+sr.value === i) el.textContent = HM.money(Math.round(q.v)); } }); } else el.textContent = HM.money(t); shown = t; }
  sr.addEventListener('input', function () { build(+sr.value); }); $$('.ticks button').forEach(function (b) { b.addEventListener('click', function () { build(+b.dataset.s); }); }); build(1);

  // rooms
  var rms = $$('.rm'); rms.forEach(function (r) { var b = $('.btn', r); $('span', b).textContent = 'Add the room, ' + HM.money(HM.sum(b.dataset.set)); $('.rm-b', r).addEventListener('click', function () { rms.forEach(function (x) { var on = x === r; x.classList.toggle('on', on); $('.rm-b', x).setAttribute('aria-expanded', on); }); }); });
  $$('.stack article').forEach(function (a, i) { a.style.setProperty('--i', i); });

  // forms
  [['.bf', 'Thanks. We\'ll email you a link to send the floor plan.'], ['.nl', 'You\'re in. See you in your inbox.']].forEach(function (f) { $(f[0]).addEventListener('submit', function (e) { e.preventDefault(); var i = $('input', e.target), ok = i.checkValidity(); $('p', e.target).textContent = ok ? f[1] : 'Enter an email address like name@company.com.'; if (ok) i.value = ''; else i.focus(); }); });

  // product flies into the cart
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add],[data-set]'); if (!b) return; var bag = $('.bag'); setTimeout(function () { bag.classList.remove('bump'); void bag.offsetWidth; bag.classList.add('bump'); }, 380);
    var c = b.closest('.pc'); if (!c || calm || !window.gsap) return; var im = $('.pc-i img', c), a = im.getBoundingClientRect(), z = bag.getBoundingClientRect(), k = im.cloneNode(); k.className = 'fly'; k.style.cssText = 'left:' + a.left + 'px;top:' + a.top + 'px;width:' + a.width + 'px;height:' + a.height + 'px'; document.body.appendChild(k);
    gsap.to(k, { x: z.left + 23 - a.left - a.width / 2, y: z.top + 23 - a.top - a.height / 2, scale: .06, rotation: 20, duration: .55, ease: 'power2.in', onComplete: function () { k.remove(); } });
  });

  if (window.gsap && !calm) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.hero h1 span', { yPercent: 60, opacity: 0, duration: .9, ease: 'expo.out', stagger: .08 }); gsap.from('.hero-l,.hero-c', { y: 40, opacity: 0, duration: .9, ease: 'expo.out', stagger: .1, delay: .35, clearProps: 'all' });
    gsap.from('.spin', { y: 90, scale: .9, opacity: 0, duration: 1.1, ease: 'expo.out', delay: .15 });
    gsap.fromTo('.why-i img', { y: 40 }, { y: -30, ease: 'none', scrollTrigger: { trigger: '.why-i', scrub: true } });
    gsap.from('.ft-w', { yPercent: 55, ease: 'none', scrollTrigger: { trigger: '.ft-w', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  }
})();
